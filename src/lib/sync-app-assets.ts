/**
 * Background Job: Sync APK and Website URL from External API
 *
 * This script runs periodically (via cron/scheduled task) to:
 * 1. Fetch latest Android APK from external API
 * 2. Save it to public/downloads/android/
 * 3. Fetch latest iOS website URL
 * 4. Update config file
 *
 * Run every hour via cron or Vercel Cron Jobs
 */

import fs from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { Readable } from "stream";

const API_BASE_URL = process.env.APP_DOWNLOAD_API_URL || "";
const PUBLIC_DIR = path.join(process.cwd(), "public");
const DOWNLOADS_DIR = path.join(PUBLIC_DIR, "downloads", "android");
const CONFIG_FILE = path.join(PUBLIC_DIR, "app-config.json");

interface AppConfig {
  android: {
    version: string;
    filename: string;
    path: string;
    size: string;
    lastUpdated: string;
  };
  ios: {
    url: string;
    lastUpdated: string;
  };
}

/**
 * Download APK from external API and save locally
 */
async function syncAndroidAPK(): Promise<{
  success: boolean;
  version?: string;
  error?: string;
}> {
  try {
    console.warn("[APK Sync] Starting Android APK download...");

    // Step 1: Fetch APK metadata
    const metadataResponse = await fetch(`${API_BASE_URL}/android/latest/metadata`, {
      headers: {
        Authorization: `Bearer ${process.env.API_SECRET_KEY}`,
      },
    });

    if (!metadataResponse.ok) {
      throw new Error(`Metadata fetch failed: ${metadataResponse.statusText}`);
    }

    const metadata = await metadataResponse.json();
    const { version, downloadUrl } = metadata;

    console.warn(`[APK Sync] Found version ${version}, downloading...`);

    // Step 2: Download APK file
    const apkResponse = await fetch(downloadUrl);

    if (!apkResponse.ok) {
      throw new Error(`APK download failed: ${apkResponse.statusText}`);
    }

    // Step 3: Ensure downloads directory exists
    if (!fs.existsSync(DOWNLOADS_DIR)) {
      fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
    }

    // Step 4: Save APK to public/downloads/android/
    const apkFilename = `daneshjouyar-v${version}.apk`;
    const apkPath = path.join(DOWNLOADS_DIR, apkFilename);

    // Stream the APK to disk (memory efficient for large files)
    if (apkResponse.body) {
      const fileStream = fs.createWriteStream(apkPath);
      await pipeline(Readable.fromWeb(apkResponse.body as any), fileStream);
    }

    console.warn(`[APK Sync] APK saved to: ${apkPath}`);

    // Step 5: Clean up old APK versions (keep only latest)
    const files = fs.readdirSync(DOWNLOADS_DIR);
    files.forEach((file) => {
      if (file !== apkFilename && file.endsWith(".apk")) {
        fs.unlinkSync(path.join(DOWNLOADS_DIR, file));
        console.warn(`[APK Sync] Deleted old version: ${file}`);
      }
    });

    return {
      success: true,
      version,
    };
  } catch (error) {
    console.error("[APK Sync] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Fetch iOS website URL from external API
 */
async function syncIOSWebsiteURL(): Promise<{
  success: boolean;
  url?: string;
  error?: string;
}> {
  try {
    console.warn("[iOS Sync] Fetching iOS website URL...");

    const response = await fetch(`${API_BASE_URL}/ios/website-url`, {
      headers: {
        Authorization: `Bearer ${process.env.API_SECRET_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(`iOS URL fetch failed: ${response.statusText}`);
    }

    const data = await response.json();
    const { url } = data;

    console.warn(`[iOS Sync] Fetched URL: ${url}`);

    return {
      success: true,
      url,
    };
  } catch (error) {
    console.error("[iOS Sync] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Update app configuration file
 */
async function updateConfig(
  androidData?: { version: string; filename: string; size: string },
  iosData?: { url: string }
): Promise<void> {
  let config: AppConfig;

  // Read existing config or create new
  if (fs.existsSync(CONFIG_FILE)) {
    const existingConfig = fs.readFileSync(CONFIG_FILE, "utf-8");
    config = JSON.parse(existingConfig);
  } else {
    config = {
      android: {
        version: "",
        filename: "",
        path: "",
        size: "",
        lastUpdated: "",
      },
      ios: {
        url: "",
        lastUpdated: "",
      },
    };
  }

  // Update Android config
  if (androidData) {
    config.android = {
      version: androidData.version,
      filename: androidData.filename,
      path: `/downloads/android/${androidData.filename}`,
      size: androidData.size,
      lastUpdated: new Date().toISOString(),
    };
  }

  // Update iOS config
  if (iosData) {
    config.ios = {
      url: iosData.url,
      lastUpdated: new Date().toISOString(),
    };
  }

  // Write config to disk
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
  console.warn("[Config] Updated app-config.json");
}

/**
 * Main sync function
 */
export async function syncAppAssets(): Promise<{
  success: boolean;
  android?: { version: string };
  ios?: { url: string };
  errors?: string[];
}> {
  console.warn("[Sync] Starting app assets sync...");

  const errors: string[] = [];

  // Sync Android APK
  const androidResult = await syncAndroidAPK();
  if (!androidResult.success) {
    errors.push(`Android: ${androidResult.error}`);
  }

  // Sync iOS URL
  const iosResult = await syncIOSWebsiteURL();
  if (!iosResult.success) {
    errors.push(`iOS: ${iosResult.error}`);
  }

  // Update config file
  if (androidResult.success || iosResult.success) {
    await updateConfig(
      androidResult.success
        ? {
            version: androidResult.version!,
            filename: `daneshjouyar-v${androidResult.version}.apk`,
            size: "50MB", // You can get this from metadata
          }
        : undefined,
      iosResult.success ? { url: iosResult.url! } : undefined
    );
  }

  console.warn("[Sync] Sync completed!");

  return {
    success: errors.length === 0,
    android: androidResult.success ? { version: androidResult.version! } : undefined,
    ios: iosResult.success ? { url: iosResult.url! } : undefined,
    errors: errors.length > 0 ? errors : undefined,
  };
}

// Run if executed directly (for manual testing)
if (require.main === module) {
  syncAppAssets()
    .then((result) => {
      console.warn("Sync result:", result);
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error("Sync failed:", error);
      process.exit(1);
    });
}
