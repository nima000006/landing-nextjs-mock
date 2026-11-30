"use client";

import { useFileDownload } from "@/hooks/useFileDownload";
import { useTranslations } from "next-intl";
import Image from "next/image";

const LandingDigitalIdentityCard = ({ androidUrl }: { androidUrl: string | null }) => {
  const t = useTranslations();
  const { downloadFile, isDownloading } = useFileDownload();

  const handleDownload = async () => {
    if (isDownloading) return;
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

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isDownloading}
      className="container mb-24 flex cursor-pointer justify-center md:mb-36"
      aria-label={t("download_android_app") || "Download Android app"}
    >
      <Image
        unoptimized
        src="/images/home/mDigitalIdentityCard.png"
        width={616}
        height={443}
        alt="students"
        className="block md:hidden"
      />
      <Image
        unoptimized
        src="/images/home/dDigitalIdentityCard.webp"
        width={818}
        height={319}
        alt="students"
        className="hidden md:block"
      />
    </button>
  );
};
export default LandingDigitalIdentityCard;
