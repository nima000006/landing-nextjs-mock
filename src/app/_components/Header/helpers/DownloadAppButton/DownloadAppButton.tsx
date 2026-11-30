"use client";

import { useFileDownload } from "@/hooks/useFileDownload";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";
import { useTranslations, useLocale } from "next-intl";
import { useQuery } from "@tanstack/react-query";

const DownloadAppButton = () => {
  const t = useTranslations("");
  const locale = useLocale();
  const { downloadFile, openUrl, isDownloading } = useFileDownload();

  const { data: versionInfo } = useQuery({
    queryKey: ["mobile-version-info", locale],
    queryFn: () => getMobileVersionInfo(locale),
    staleTime: 60 * 60 * 1000, // 1 hour - this data barely changes
    retry: 1,
  });

  const downloadUrl = selectAndroidAppDownloadUrl(versionInfo);
  const pwaUrl = selectPWAAppDownloadUrl(versionInfo);

  const handleDownload = () =>
    downloadFile({
      fileUrl: downloadUrl || "/apk/app.apk",
      fileName: "app.apk",
      successMessage: t("download_success") || "Download Started",
      successDescription:
        t("android_download_success") || "Your Android app is downloading",
      errorMessage: t("download_error") || "Download Failed",
      errorDescription:
        t("android_download_error") ||
        "Failed to download Android app. Please try again.",
    });

  const handlePwa = () =>
    openUrl({
      apiUrl: pwaUrl || "http://app.example.com",
      fallbackUrl: pwaUrl || "http://app.example.com",
      successMessage: t("opening_website") || "Opening Website",
      successDescription: t("ios_website_opened") || "Opening in a new tab...",
      errorMessage: t("url_error") || "Failed to Open",
      errorDescription: t("url_error") || "Failed to open PWA link.",
    });

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={handleDownload}
        disabled={isDownloading}
        className="text-primary-800 font-extrabold transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
      >
        {t("download_app")}
      </button>
      <button
        type="button"
        onClick={handlePwa}
        disabled={isDownloading}
        className="text-primary-800 font-extrabold transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
      >
        {t("ENTER_TO_PWA")}
      </button>
    </div>
  );
};

export default DownloadAppButton;
