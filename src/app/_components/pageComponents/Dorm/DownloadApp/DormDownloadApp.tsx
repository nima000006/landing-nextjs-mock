"use client";

import { useTranslations } from "next-intl";
import { PiAndroidLogo, PiGlobe } from "react-icons/pi";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useFileDownload } from "@/hooks/useFileDownload";

import { useAppDownloadInfo } from "@/hooks/useAppDownloadInfo";

const DormDownloadApp = () => {
  const t = useTranslations();
  const { openUrl, downloadFile } = useFileDownload();

  const { androidUrl, pwaUrl } = useAppDownloadInfo();

  const handleAndroidOpen = async () => {
    await downloadFile({
      fileUrl: androidUrl || "/apk/app.apk",
      fileName: "app.apk",
      successMessage: t("download_success") || "Download Started",
      successDescription:
        t("android_download_success") || "Your Android app is downloading",
      errorMessage: t("download_error") || "Download Failed",
      errorDescription: t("android_download_error") || "Failed to download Android app.",
    });
  };

  const handlePwaOpen = async () => {
    await openUrl({
      apiUrl: pwaUrl || "http://app.example.com",
      fallbackUrl: pwaUrl || "http://app.example.com",
      openInNewTab: true,
      successMessage: t("opening_website") || "Opening Website",
      successDescription: t("ios_website_opened") || "Opening in a new tab...",
      errorMessage: t("url_error") || "Failed to Open",
      errorDescription: t("url_error") || "Failed to open PWA link.",
    });
  };

  return (
    <div className="download-app-section-container mb-16 w-full max-w-[80%] items-center gap-4 px-4 py-10 sm:mb-8">
      <h1 className="lalezar mb-12 text-center text-3xl font-black">
        {t("dorm_download_app_title_part1")}{" "}
        <span className="text-golden-purple-7 text-3xl font-black">
          {t("dorm_download_app_title_part2")}
        </span>
      </h1>

      <div className="relative grid grid-cols-12">
        <div className="relative z-0 order-2 col-span-12 h-[300px] rounded-b-xl bg-[url('/images/dorm-download-app-mobile.png')] bg-cover bg-center md:order-2 md:col-span-3 md:rounded-lg md:bg-[url('/images/dorm_download_app_desktop.png')]"></div>

        <div className="relative z-10 order-1 col-span-12 flex h-[300px] flex-col items-center justify-center rounded-xl rounded-t-[50px] bg-[linear-gradient(90deg,_#45227A_10%,_#5E2DA1_50%,_#813CEB_90%)] shadow-xl md:order-1 md:col-span-9 md:-me-20 ltr:bg-[linear-gradient(270deg,_#45227A_10%,_#5E2DA1_50%,_#813CEB_90%)] ltr:md:rounded-l-xl ltr:md:rounded-r-[50px] rtl:bg-[linear-gradient(90deg,_#45227A_10%,_#5E2DA1_50%,_#813CEB_90%)] rtl:md:rounded-l-[50px] rtl:md:rounded-r-xl">
          <p className="max-w-[90%] text-start text-base text-white md:max-w-[60%] md:text-center md:text-xl">
            {t("dorm_download_app_description")}
          </p>

          <div className="md mt-4 flex w-full max-w-[90%] flex-col gap-4 md:w-fit md:flex-row">
            <CustomButton className="w-full font-black md:w-fit" onClick={handlePwaOpen}>
              <PiGlobe /> {t("download_app_web_app")}
            </CustomButton>
            <CustomButton
              className="w-full font-black md:w-fit"
              onClick={handleAndroidOpen}
            >
              <PiAndroidLogo /> {t("download_app_android")}
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DormDownloadApp;
