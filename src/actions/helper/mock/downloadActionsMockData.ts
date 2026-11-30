/** Mock download server-action result shapes. */
import type { ActionResult } from "@/types/http";

export type AndroidDownloadData = {
  downloadUrl: string;
  filename: string;
  version?: string;
  size?: string;
};

export type IosDownloadData = {
  downloadUrl: string;
  type: "appstore" | "testflight";
};

export const ANDROID_DOWNLOAD_SUCCESS_MOCK: ActionResult<AndroidDownloadData> = {
  isSuccess: true,
  data: {
    downloadUrl: "https://example.com/app.apk",
    filename: "app.apk",
    version: "2.0.0",
    size: "42MB",
  },
};

export const IOS_DOWNLOAD_SUCCESS_MOCK: ActionResult<IosDownloadData> = {
  isSuccess: true,
  data: {
    downloadUrl: "https://apps.example.com/app",
    type: "appstore",
  },
};
