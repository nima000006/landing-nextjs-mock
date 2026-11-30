import { NextRequest, NextResponse } from "next/server";
import { syncAppAssets } from "@/lib/sync-app-assets";

/**
 * API Route: Trigger App Assets Sync
 *
 * This endpoint is called by:
 * 1. Vercel Cron Jobs (every hour)
 * 2. Manual trigger (for testing)
 * 3. GitHub Actions (on deployment)
 *
 * Secured with API key to prevent abuse
 */
export async function POST(request: NextRequest) {
  try {
    // Verify authorization
    const authHeader = request.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET || process.env.API_SECRET_KEY;

    if (!cronSecret) {
      console.error("[Sync API] CRON_SECRET not configured");
      return NextResponse.json({ error: "Service misconfigured" }, { status: 500 });
    }

    // Check authorization (Vercel Cron sends this header)
    const isVercelCron = request.headers.get("x-vercel-cron") === "true";
    const hasValidAuth = authHeader === `Bearer ${cronSecret}`;

    if (!isVercelCron && !hasValidAuth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.warn("[Sync API] Starting sync...");

    // Run sync
    const result = await syncAppAssets();

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "App assets synced successfully",
        data: {
          android: result.android,
          ios: result.ios,
        },
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Sync completed with errors",
          errors: result.errors,
        },
        { status: 207 } // 207 Multi-Status
      );
    }
  } catch (error) {
    console.error("[Sync API] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * GET: Check last sync status
 */
export async function GET() {
  try {
    const fs = await import("fs");
    const path = await import("path");

    const configPath = path.join(process.cwd(), "public", "app-config.json");

    if (!fs.existsSync(configPath)) {
      return NextResponse.json({
        synced: false,
        message: "No sync performed yet",
      });
    }

    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));

    return NextResponse.json({
      synced: true,
      android: {
        version: config.android.version,
        lastUpdated: config.android.lastUpdated,
      },
      ios: {
        url: config.ios.url,
        lastUpdated: config.ios.lastUpdated,
      },
    });
  } catch (error) {
    console.error("[Sync API] Error reading config:", error);
    return NextResponse.json({ error: "Failed to read sync status" }, { status: 500 });
  }
}
