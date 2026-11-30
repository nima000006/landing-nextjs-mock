import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

/**
 * API Route: Get Android APK Download URL
 *
 * HYBRID APPROACH:
 * 1. APK is synced hourly from external API to /public/downloads/android/
 * 2. This endpoint reads from app-config.json (updated by sync job)
 * 3. Returns local static file path
 *
 * Benefits:
 * - Always serves latest version (synced hourly)
 * - Zero load on server (static file serving)
 * - No external API dependency during download
 * - Handles 40k+ concurrent users easily
 */

export async function GET() {
  try {
    const configPath = path.join(process.cwd(), "public", "app-config.json");

    // Check if config exists
    if (!fs.existsSync(configPath)) {
      // Fallback: use environment variable
      return NextResponse.json({
        success: true,
        downloadUrl: process.env.STATIC_APK_PATH || "/downloads/android/daneshjouyar.apk",
        filename: "daneshjouyar.apk",
        version: process.env.APP_VERSION || "1.0.0",
        size: process.env.APK_SIZE || "50MB",
      });
    }

    // Read config file
    const configData = fs.readFileSync(configPath, "utf-8");
    const config = JSON.parse(configData);

    return NextResponse.json({
      success: true,
      downloadUrl: config.android.path, // e.g., "/downloads/android/daneshjouyar-v1.2.3.apk"
      filename: config.android.filename,
      version: config.android.version,
      size: config.android.size,
      lastUpdated: config.android.lastUpdated,
    });
  } catch (error) {
    console.error("[Android API] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get download URL",
      },
      { status: 500 }
    );
  }
}
