"use client";

import { useTranslations } from "next-intl";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useFileDownload } from "@/hooks/useFileDownload";
import "./_dormNeedToHelp.css";
import { useAppDownloadInfo } from "@/hooks/useAppDownloadInfo";

const DormNeedToHelp = () => {
  const t = useTranslations();
  const { openUrl } = useFileDownload();
  const { pwaUrl } = useAppDownloadInfo();

  const handlePwaOpen = async () => {
    await openUrl({
      fallbackUrl: pwaUrl || "http://app.example.com",
      openInNewTab: true,
      successMessage: t("opening_website") || "Opening Website",
      successDescription: t("ios_website_opened") || "Opening in a new tab...",
      errorMessage: t("url_error") || "Failed to Open",
      errorDescription: t("url_error") || "Failed to open PWA link.",
    });
  };

  return (
    <div className="dorm-need-to-help-section-container mb-16 flex w-full max-w-[80%] flex-col gap-4 sm:mb-8 md:mb-56 lg:flex-row lg:items-end lg:justify-between">
      {/* your commented-out "need to help" block stays commented, unchanged */}

      <div className="flex flex-col gap-4 lg:gap-10">
        <div className="flex flex-col gap-2">
          <span className="text-neutral-11 text-sm font-medium dark:text-white">
            {t("is_your_university_not_on_the_list")}
          </span>
          <span className="text-golden-purple-7 text-sm font-normal">
            {t("no_problem_you_can_contact_us_via_email")}
          </span>
        </div>

        <div className="flex flex-col gap-4 md:flex-row lg:items-end">
          <div className="flex w-full flex-col gap-2 md:gap-4">
            <span className="text-neutral-11 text-center text-[10px] font-normal md:text-sm dark:text-white">
              {t("live_chat_with_support")}
            </span>
            <CustomButton onClick={handlePwaOpen} type="primary">
              {t("start_a_conversation")}
            </CustomButton>
          </div>
          <div className="flex w-full flex-col gap-2 md:gap-4">
            <span className="text-neutral-11 text-center text-[10px] font-normal md:text-sm dark:text-white">
              {t("register_a_ticket_in_the_application")}
            </span>
            <CustomButton onClick={handlePwaOpen} type="primary">
              {t("login_to_the_application")}
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DormNeedToHelp;
