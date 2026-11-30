"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { PiAndroidLogo, PiAppleLogo } from "react-icons/pi";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useFileDownload } from "@/hooks/useFileDownload";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";

const InsuranceDownloadApp = () => {
  const t = useTranslations();
  const { openUrl, downloadFile } = useFileDownload();
  const [androidDownloadUrl, setAndroidDownloadUrl] = useState("");
  const [pwaUrl, setPwaUrl] = useState("");

  useEffect(() => {
    const loadDownloadData = async () => {
      const response = await getMobileVersionInfo();
      setAndroidDownloadUrl(selectAndroidAppDownloadUrl(response) || "");
      setPwaUrl(selectPWAAppDownloadUrl(response) || "");
    };

    void loadDownloadData();
  }, []);

  const handleAndroidOpen = async () => {
    await downloadFile({
      fileUrl: androidDownloadUrl || "http://app.example.com",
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
      fallbackUrl: "http://app.example.com",
      openInNewTab: true,
      successMessage: t("opening_website") || "Opening Website",
      successDescription: t("ios_website_opened") || "Opening in a new tab...",
      errorMessage: t("url_error") || "Failed to Open",
      errorDescription: t("url_error") || "Failed to open PWA link.",
    });
  };

  return (
    <div className="download-app-section-container mb-16 w-full max-w-[80%] items-center gap-4 px-4 pb-10 sm:mb-8">
      <h1 className="lalezar mb-5 hidden text-center md:block">
        <span className="text-polar-green-200 text-3xl font-black">
          {t("medical_expenses")}{" "}
        </span>
        <span className="text-neutral-11 text-3xl font-black dark:text-neutral-50">
          {t("worrying")}
        </span>
      </h1>

      <div className="relative grid grid-cols-12">
        <div className="relative z-0 order-2 col-span-12 h-[277px] rounded-b-xl bg-[url('/images/insurance/mAppInsurance.png')] bg-cover bg-center md:order-2 md:col-span-4 md:h-[300px] md:rounded-lg md:bg-[url('/images/insurance/dAppInsurance.png')]"></div>

        <div className="relative z-10 order-1 col-span-12 flex h-[300px] flex-col items-center justify-center rounded-xl rounded-t-[50px] bg-[linear-gradient(90deg,_#18512F_0%,_#009E41_100%)] shadow-xl md:order-1 md:col-span-8 md:-me-20 md:rounded-l-[50px] md:rounded-r-xl">
          <p className="max-w-[90%] text-start text-xl text-white md:max-w-[60%] md:text-center">
            {t(
              "study_stress_free_with_student_insurance_activate_your_insurance_now_and_benefit_from_full_coverage"
            )}
          </p>

          <div className="md mt-4 flex w-full max-w-[90%] flex-col gap-4 md:w-fit md:flex-row">
            <CustomButton
              className="w-full font-black md:w-fit"
              onClick={handleAndroidOpen}
            >
              <PiAndroidLogo /> {t("download_app_android")}
            </CustomButton>

            <CustomButton className="w-full font-black md:w-fit" onClick={handlePwaOpen}>
              <PiAppleLogo /> {t("download_app_web_app")}
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsuranceDownloadApp;
