"use server";

import { ActionResult } from "@/types/http";

const APP_DOWNLOAD_API = process.env.APP_DOWNLOAD_API_URL || "";

/**
 * Server Action: Get Android APK Direct Download URL
 *
 * PRODUCTION-READY APPROACH:
 * Returns a direct CDN/S3 URL instead of proxying the file.
 * This allows unlimited concurrent downloads without loading your server.
 */
export async function getAndroidApkAction(): Promise<
  ActionResult<{
    downloadUrl: string;
    filename: string;
    version?: string;
    size?: string;
  }>
> {
  try {
    // Get direct download URL from your backend
    const response = await fetch(`${APP_DOWNLOAD_API}/android/download-url`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // Add authentication if needed
        // "Authorization": `Bearer ${process.env.API_SECRET_KEY}`
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to get download URL: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      isSuccess: true,
      data: {
        downloadUrl: data.downloadUrl,
        filename: data.filename || "app.apk",
        version: data.version,
        size: data.size,
      },
    };
  } catch (error: any) {
    return {
      isSuccess: false,
      error: {
        message: error.message || "Failed to get download URL",
        status: 500,
        code: "DOWNLOAD_ERROR",
      },
    };
  }
}

/**
 * Server Action: Get iOS app download URL
 * Returns the App Store URL or TestFlight URL
 */
export async function getIosAppAction(): Promise<
  ActionResult<{ downloadUrl: string; type: "appstore" | "testflight" }>
> {
  try {
    // For iOS, you typically redirect to App Store or TestFlight
    const iosAppUrl = process.env.IOS_APP_STORE_URL || "";

    if (!iosAppUrl) {
      throw new Error("iOS App Store URL not configured");
    }

    return {
      isSuccess: true,
      data: {
        downloadUrl: iosAppUrl,
        type: iosAppUrl.includes("testflight") ? "testflight" : "appstore",
      },
    };
  } catch (error: any) {
    return {
      isSuccess: false,
      error: {
        message: error.message || "Failed to get iOS app URL",
        status: 500,
        code: "IOS_APP_ERROR",
      },
    };
  }
}
