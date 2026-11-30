import Image from "next/image";
import { CollapseType } from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import FaqServer from "@/components/FaqServer/FaqServer";
import { getTranslations } from "next-intl/server";
import "./_landingFrequentlyQuestions.css";
import GeneralNeedHelp from "@/app/_components/_shared/GeneralNeedHelp/GeneralNeedHelp";

const LandingFrequentlyQuestions = async () => {
  const t = await getTranslations();
  const items: CollapseType[] = [
    {
      key: "1",
      label: t("landing_faq_one_title"),
      children: <p className="accordion-text">{t("landing_faq_one_subtitle")}</p>,
    },
    {
      key: "2",
      label: t("landing_faq_two_title"),
      children: <p className="accordion-text">{t("landing_faq_two_subtitle")}</p>,
    },
    {
      key: "3",
      label: t("landing_faq_three_title"),
      children: <p className="accordion-text">{t("landing_faq_three_subtitle")}</p>,
    },
    {
      key: "4",
      label: t("landing_faq_four_title"),
      children: <p className="accordion-text">{t("landing_faq_four_subtitle")}</p>,
    },
    {
      key: "5",
      label: t("landing_faq_five_title"),
      children: <p className="accordion-text">{t("landing_faq_five_subtitle")}</p>,
    },
    {
      key: "6",
      label: t("landing_faq_six_title"),
      children: <p className="accordion-text">{t("landing_faq_six_subtitle")}</p>,
    },
    {
      key: "7",
      label: t("landing_faq_seven_title"),
      children: <p className="accordion-text">{t("landing_faq_seven_subtitle")}</p>,
    },
    {
      key: "8",
      label: t("landing_faq_eight_title"),
      children: <p className="accordion-text">{t("landing_faq_eight_subtitle")}</p>,
    },
    {
      key: "9",
      label: t("landing_faq_nine_title"),
      children: <p className="accordion-text">{t("landing_faq_nine_subtitle")}</p>,
    },
  ];

  return (
    <section className="mb-2 flex w-full max-w-[80%] scroll-mt-[120px] flex-col gap-6 md:gap-10">
      {/* ----------Frequently questions---------- */}
      <div className="carousel-container mb-24">
        <div className="mx-2 flex items-end justify-center border-b border-solid border-[#d9d9d9] md:justify-between">
          <Image
            unoptimized
            src="/images/home/frequentlyQuestions.webp"
            width={380}
            height={55}
            alt="students"
            className="h-8 w-48 md:mx-6 md:h-14 md:w-96"
          />
          <Image
            unoptimized
            src="/images/home/students.webp"
            width={209}
            height={176}
            alt="students"
            className="z-10 hidden md:block"
          />
        </div>
        <FaqServer list={items} module={"7"} />
      </div>

      {/* ----------Have question---------- */}
      <GeneralNeedHelp />
    </section>
  );
};

export default LandingFrequentlyQuestions;
