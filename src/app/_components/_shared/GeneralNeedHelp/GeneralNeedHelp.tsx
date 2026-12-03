import { getTranslations } from "next-intl/server";
import Image from "next/image";

const GeneralNeedHelp = async () => {
  const t = await getTranslations();
  if (!process.env.NEXT_PUBLIC_API_URL) return null;

  return (
    <div className="mx-auto mb-8 flex max-w-[80%] flex-col gap-2 rounded-lg bg-blue-50 p-2 md:flex-row md:justify-between md:gap-4 md:p-4">
      {/* Headset logo */}
      <div className="flex items-center gap-4">
        <Image src="/images/home/headsetByBg.webp" width={34} height={34} alt="picture" />
        <div className="flex flex-col gap-2">
          <span className="text-neutral-11 text-xs font-normal">
            {t("do_you_have_question_or_problem")}
          </span>
          <span className="text-primary-5 text-xs font-normal">
            {t("we_are_here_to_help_you")}
          </span>
        </div>
      </div>
      {/* dash */}
      <div className="border-primary-3 h-px border-[1px] border-dashed md:hidden"></div>
      {/* buttons container */}
      <div className="flex flex-col items-center gap-4 md:w-2/3 md:flex-row md:justify-end">
        {/* <div className="flex w-full flex-col items-center gap-2">
            <span className="text-neutral-11 text-[10px] font-normal lg:text-base dark:text-white">
              {t("register_ticket_in_app")}
            </span>
            <CustomButton type="primary" className="w-full">
              {t("login_to_app")}
            </CustomButton>
          </div> */}
        <div className="flex w-full flex-col items-center gap-2">
          {t("SMS_DESCRIPTION")} ({t("SMS_NUMBER")}: 10002000100246)
          <a href="sms:10002000100246" className="text-primary-600 hover:underline">
            {t("SMS_SEND")}
          </a>
        </div>
        <div className="hidden flex-col md:flex md:w-1/3">
          <span className="text-primary-4 text-sm font-normal">{t("support")}</span>
          <span className="text-primary-4 text-sm font-normal">
            {t("twenty_four_hour")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GeneralNeedHelp;
