"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { PiPhoneDisconnectThin } from "react-icons/pi";
import CustomSelect from "@/app/_components/core/antdComponents/CustomSelect/CustomSelect";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { useFileDownload } from "@/hooks/useFileDownload";
import {
  getMobileVersionInfo,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";
import "./_insuranceNeedToHelp.css";
import { Form } from "antd";

const InsuranceNeedToHelp = () => {
  const t = useTranslations();
  const { openUrl } = useFileDownload();
  const [pwaUrl, setPwaUrl] = useState("");

  useEffect(() => {
    const loadPwaUrl = async () => {
      const response = await getMobileVersionInfo();
      setPwaUrl(selectPWAAppDownloadUrl(response) || "");
    };

    void loadPwaUrl();
  }, []);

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
    <div className="insurance-need-to-help-section-container mb-24 flex w-full max-w-[80%] flex-col gap-4 md:mb-56 lg:flex-row lg:items-end lg:justify-between">
      {/* need to help */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-neutral-11 text-sm font-black md:text-4xl dark:text-neutral-50">
            {t("do_you_need_guidance")}
          </span>
          <span className="text-neutral-9 text-xs font-normal md:text-xl dark:text-neutral-50">
            {t("contact_your_university_insurance_officer")}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-polar-green-200 text-sm font-medium md:text-xl">
            {t("choose_your_university")}
          </span>
          <span className="text-neutral-9 text-xs font-normal md:text-sm dark:text-neutral-50">
            {t(
              "if_you_have_any_questions_about_obtaining_insurance_rules_or_required_documents_you_can_contact_your_universitys_insurance_officer_directly"
            )}
          </span>
        </div>
        <div className="flex w-full flex-col gap-3 md:flex-row md:items-center">
          <Form className="w-full">
            <CustomSelect
              name="branch"
              placeholder={t("university_unit")}
              options={[]}
              className="w-full"
            />
          </Form>
          <a href="tel:PHONE_NUM" className="w-full">
            <div className="bg-polar-green-300 flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2">
              <PiPhoneDisconnectThin color="#009E41" />
              <span className="text-polar-green-200 text-sm font-normal">
                {t("unit_contact_number")}
              </span>
            </div>
          </a>
        </div>
      </div>
      {/* Dash */}
      <div className="border-polar-green-200 w-full border border-dashed lg:hidden"></div>
      {/* your university isn't in the list */}
      <div className="flex flex-col gap-4 lg:gap-10">
        <div className="flex flex-col gap-2">
          <span className="text-neutral-11 text-sm font-medium dark:text-neutral-50">
            {t("is_your_university_not_on_the_list")}
          </span>
          <span className="text-polar-green-200 text-sm font-normal">
            {t("no_problem_you_can_contact_us_via_email")}
          </span>
        </div>

        <div className="flex flex-col gap-4 md:flex-row lg:items-end">
          <div className="flex w-full flex-col gap-2 md:gap-4">
            <span className="text-neutral-11 text-center text-[10px] font-normal md:text-sm dark:text-neutral-50">
              {t("live_chat_with_support")}
            </span>
            <CustomButton onClick={handlePwaOpen} type="primary">
              {t("start_a_conversation")}
            </CustomButton>
          </div>
          <div className="flex w-full flex-col gap-2 md:gap-4">
            <span className="text-neutral-11 text-center text-[10px] font-normal md:text-sm dark:text-neutral-50">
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

export default InsuranceNeedToHelp;
