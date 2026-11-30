import { useTranslations } from "next-intl";
import { CollapseType } from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import FrequentlyAskQuestions from "@/app/_components/_shared/FrequentlyAskQuestions/FrequentlyAskQuestions";

const IdCardFrequentlyQuestions = () => {
  const t = useTranslations();

  const items: CollapseType[] = [
    {
      key: "1",
      label: t("id_card_faq_text_one_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_one_subtitle")}</p>,
    },
    {
      key: "2",
      label: t("id_card_faq_text_two_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_two_subtitle")}</p>,
    },
    {
      key: "3",
      label: t("id_card_faq_text_three_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_three_subtitle")}</p>,
    },
    {
      key: "4",
      label: t("id_card_faq_text_four_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_four_subtitle")}</p>,
    },
    {
      key: "5",
      label: t("id_card_faq_text_five_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_five_subtitle")}</p>,
    },
    {
      key: "6",
      label: t("id_card_faq_text_six_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_six_subtitle")}</p>,
    },
    {
      key: "7",
      label: t("id_card_faq_text_seven_title"),
      children: <p className="accordion-text">{t("id_card_faq_text_seven_subtitle")}</p>,
    },
  ];

  return <FrequentlyAskQuestions list={items} module="2" />;
};

export default IdCardFrequentlyQuestions;
