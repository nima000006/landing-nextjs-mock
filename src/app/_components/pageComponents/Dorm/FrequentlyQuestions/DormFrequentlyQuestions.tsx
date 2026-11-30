import { useTranslations } from "next-intl";
import { CollapseType } from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import FrequentlyAskQuestions from "@/app/_components/_shared/FrequentlyAskQuestions/FrequentlyAskQuestions";

const DormFrequentlyQuestions = () => {
  const t = useTranslations();

  const items: CollapseType[] = [
    {
      key: "1",
      label: t("dorm_faq_title_one"),
      children: <p className="accordion-text">{t("dorm_faq_answer_one")}</p>,
    },
    {
      key: "2",
      label: t("dorm_faq_title_two"),
      children: <p className="accordion-text">{t("dorm_faq_answer_two")}</p>,
    },
    {
      key: "3",
      label: t("dorm_faq_title_three"),
      children: <p className="accordion-text">{t("dorm_faq_answer_three")}</p>,
    },
    {
      key: "4",
      label: t("dorm_faq_title_four"),
      children: <p className="accordion-text">{t("dorm_faq_answer_four")}</p>,
    },
    {
      key: "5",
      label: t("dorm_faq_title_five"),
      children: <p className="accordion-text">{t("dorm_faq_answer_five")}</p>,
    },
    {
      key: "6",
      label: t("dorm_faq_title_six"),
      children: <p className="accordion-text">{t("dorm_faq_answer_six")}</p>,
    },
    {
      key: "7",
      label: t("dorm_faq_title_seven"),
      children: <p className="accordion-text">{t("dorm_faq_answer_seven")}</p>,
    },
    {
      key: "8",
      label: t("dorm_faq_title_eight"),
      children: <p className="accordion-text">{t("dorm_faq_answer_eight")}</p>,
    },
  ];

  return <FrequentlyAskQuestions list={items} module={"3"} />;
};

export default DormFrequentlyQuestions;
