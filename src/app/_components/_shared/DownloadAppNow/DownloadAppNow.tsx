"use client";
import { useTranslations } from "next-intl";
import { IconAndroid, IconIos } from "../../core/icons/icons";
import { useFileDownload } from "@/hooks/useFileDownload";
import AppDownloadButton from "../AppDownloadButton/AppDownloadButton";
import { PiGlobe } from "react-icons/pi";

const DownloadAppNow = ({
  androidUrl,
  pwaUrl,
}: {
  androidUrl: string | null;
  pwaUrl: string | null;
}) => {
  const t = useTranslations();
  const { downloadFile, openUrl, isDownloading } = useFileDownload();

  const handleAndroidDownload = async () => {
    await downloadFile({
      fileUrl: androidUrl || "/apk/app.apk",
      fileName: "app.apk",
      successMessage: t("download_success") || "Download Started",
      successDescription:
        t("android_download_success") || "Your Android app is downloading",
      errorMessage: t("download_error") || "Download Failed",
      errorDescription:
        t("android_download_error") ||
        "Failed to download Android app. Please try again.",
    });
  };

  const handleIosDownload = async () => {
    await openUrl({
      fallbackUrl: pwaUrl || "http://app.example.com",
      openInNewTab: true,
      successMessage: t("opening_website") || "Opening Website",
      successDescription: t("ios_website_opened") || "Opening in a new tab...",
      errorMessage: t("url_error") || "Failed to Open",
      errorDescription: t("url_error") || "Failed to open iOS app. Please try again.",
    });
  };

  const iconClass =
    "h-[18px] w-[18px] sm:h-5 sm:w-5 md:h-[22px] md:w-[22px] lg:h-6 lg:w-6";

  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 [&_.ant-btn-variant-solid]:bg-black! [&_.ant-btn:hover_.ant-btn-icon_svg]:fill-white!">
      <AppDownloadButton
        onClick={handleAndroidDownload}
        loading={isDownloading}
        label={t("android_version")}
        loadingLabel={t("downloading") || "Downloading..."}
        icon={
          <IconAndroid
            fill="var(--neutral-50)"
            viewBox="0 0 42 42"
            stroke="#000"
            className={iconClass}
          />
        }
      />
      <AppDownloadButton
        onClick={handleIosDownload}
        loading={isDownloading}
        label={t("ios_version")}
        loadingLabel={t("opening") || "Opening..."}
        icon={<PiGlobe />}
      />
    </div>
  );
};

export default DownloadAppNow;
