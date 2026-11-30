import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

/**
 * API Route: Get iOS Website URL
 *
 * Returns the website URL that should be opened in a new tab
 * URL is synced hourly from external API
 */

export async function GET() {
  try {
    const configPath = path.join(process.cwd(), "public", "app-config.json");

    // Check if config exists
    if (!fs.existsSync(configPath)) {
      // Fallback: use environment variable
      return NextResponse.json({
        success: true,
        url: process.env.IOS_WEBSITE_URL || "http://app.example.com",
      });
    }

    // Read config file
    const configData = fs.readFileSync(configPath, "utf-8");
    const config = JSON.parse(configData);

    return NextResponse.json({
      success: true,
      url: config.ios.url,
      lastUpdated: config.ios.lastUpdated,
    });
  } catch (error) {
    console.error("[iOS API] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get iOS URL",
      },
      { status: 500 }
    );
  }
}
