import { useTranslations } from "next-intl";
import { CollapseType } from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import FrequentlyAskQuestions from "@/app/_components/_shared/FrequentlyAskQuestions/FrequentlyAskQuestions";

const FoodFrequentlyQuestions = () => {
  const t = useTranslations();

  const items: CollapseType[] = [
    {
      key: "1",
      label: t("food_faq_text_one_title"),
      children: (
        <div className="flex flex-col gap-2">
          <p className="accordion-text">{t("food_faq_text_one_subtitle-1")}</p>
          <p className="accordion-text">{t("food_faq_text_one_subtitle-2")}</p>
          <p className="accordion-text">{t("food_faq_text_one_subtitle-3")}</p>
        </div>
      ),
    },
    {
      key: "2",
      label: t("food_faq_text_two_title"),
      children: <p className="accordion-text">{t("food_faq_text_two_subtitle")}</p>,
    },
    {
      key: "3",
      label: t("food_faq_text_three_title"),
      children: <p className="accordion-text">{t("food_faq_text_three_subtitle")}</p>,
    },
    {
      key: "4",
      label: t("food_faq_text_four_title"),
      children: <p className="accordion-text">{t("food_faq_text_four_subtitle")}</p>,
    },
    {
      key: "5",
      label: t("food_faq_text_five_title"),
      children: <p className="accordion-text">{t("food_faq_text_five_subtitle")}</p>,
    },
    {
      key: "6",
      label: t("food_faq_text_six_title"),
      children: <p className="accordion-text">{t("food_faq_text_six_subtitle")}</p>,
    },
    {
      key: "7",
      label: t("food_faq_text_seven_title"),
      children: <p className="accordion-text">{t("food_faq_text_seven_subtitle")}</p>,
    },
    {
      key: "8",
      label: t("food_faq_text_eight_title"),
      children: <p className="accordion-text">{t("food_faq_text_eight_subtitle")}</p>,
    },
    {
      key: "9",
      label: t("food_faq_text_nine_title"),
      children: <p className="accordion-text">{t("food_faq_text_nine_subtitle")}</p>,
    },
    {
      key: "10",
      label: t("food_faq_text_ten_title"),
      children: <p className="accordion-text">{t("food_faq_text_ten_subtitle")}</p>,
    },
    {
      key: "11",
      label: t("food_faq_text_eleven_title"),
      children: <p className="accordion-text">{t("food_faq_text_eleven_subtitle")}</p>,
    },
    {
      key: "12",
      label: t("food_faq_text_twelve_title"),
      children: <p className="accordion-text">{t("food_faq_text_twelve_subtitle")}</p>,
    },
    {
      key: "13",
      label: t("food_faq_text_thirteen_title"),
      children: <p className="accordion-text">{t("food_faq_text_thirteen_subtitle")}</p>,
    },
    {
      key: "14",
      label: t("food_faq_text_fourteen_title"),
      children: <p className="accordion-text">{t("food_faq_text_fourteen_subtitle")}</p>,
    },
    {
      key: "15",
      label: t("food_faq_text_fifteen_title"),
      children: <p className="accordion-text">{t("food_faq_text_fifteen_subtitle")}</p>,
    },
    {
      key: "16",
      label: t("food_faq_text_sixteen_title"),
      children: <p className="accordion-text">{t("food_faq_text_sixteen_subtitle")}</p>,
    },
    {
      key: "17",
      label: t("food_faq_text_seventeen_title"),
      children: <p className="accordion-text">{t("food_faq_text_seventeen_subtitle")}</p>,
    },
  ];

  return <FrequentlyAskQuestions list={items} module="4" />;
};
export default FoodFrequentlyQuestions;
