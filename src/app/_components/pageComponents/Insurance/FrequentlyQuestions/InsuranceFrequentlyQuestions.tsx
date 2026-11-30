import { useTranslations } from "next-intl";
import { CollapseType } from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import FrequentlyAskQuestions from "@/app/_components/_shared/FrequentlyAskQuestions/FrequentlyAskQuestions";

const InsuranceFrequentlyQuestions = () => {
  const t = useTranslations();

  const items: CollapseType[] = [
    {
      key: "1",
      label: t("insurance_faq_text_one_title"),
      children: (
        <div className="accordion-list-container">
          <p className="accordion-text">{t("insurance_faq_text_one_subtitle")}</p>
          <ul>
            <li className="accordion-item-text">
              - {t("insurance_faq_text_one_item_1")}{" "}
            </li>
            <li className="accordion-item-text">
              - {t("insurance_faq_text_one_item_2")}{" "}
            </li>
            <li className="accordion-item-text">
              - {t("insurance_faq_text_one_item_3")}{" "}
            </li>
          </ul>
        </div>
      ),
    },
    {
      key: "2",
      label: t("insurance_faq_text_two_title"),
      children: <p className="accordion-text">{t("insurance_faq_text_two_subtitle")}</p>,
    },
    {
      key: "3",
      label: t("insurance_faq_text_three_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_three_subtitle")}</p>
      ),
    },
    {
      key: "4",
      label: t("insurance_faq_text_four_title"),
      children: <p className="accordion-text">{t("insurance_faq_text_four_subtitle")}</p>,
    },
    {
      key: "5",
      label: t("insurance_faq_text_five_title"),
      children: <p className="accordion-text">{t("insurance_faq_text_five_subtitle")}</p>,
    },
    {
      key: "6",
      label: t("insurance_faq_text_six_title"),
      children: <p className="accordion-text">{t("insurance_faq_text_six_subtitle")}</p>,
    },
    {
      key: "7",
      label: t("insurance_faq_text_seven_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_seven_subtitle")}</p>
      ),
    },
    {
      key: "8",
      label: t("insurance_faq_text_eight_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_eight_subtitle")}</p>
      ),
    },
    {
      key: "9",
      label: t("insurance_faq_text_nine_title"),
      children: <p className="accordion-text">{t("insurance_faq_text_nine_subtitle")}</p>,
    },
    {
      key: "10",
      label: t("insurance_faq_text_ten_title"),
      children: <p className="accordion-text">{t("insurance_faq_text_ten_subtitle")}</p>,
    },
    {
      key: "11",
      label: t("insurance_faq_text_eleven_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_eleven_subtitle")}</p>
      ),
    },
    {
      key: "12",
      label: t("insurance_faq_text_twelve_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_twelve_subtitle")}</p>
      ),
    },
    {
      key: "13",
      label: t("insurance_faq_text_thirteen_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_thirteen_subtitle")}</p>
      ),
    },
    {
      key: "14",
      label: t("insurance_faq_text_fourteen_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_fourteen_subtitle")}</p>
      ),
    },
    {
      key: "15",
      label: t("insurance_faq_text_fifteen_title"),
      children: (
        <div className="accordion-list-container">
          <p className="accordion-text">{t("insurance_faq_text_fifteen_subtitle")}</p>{" "}
          <ul>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_1")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_2")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_3")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_4")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_5")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_6")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_7")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_fifteen_item_8")}
            </li>
          </ul>
        </div>
      ),
    },
    {
      key: "16",
      label: t("insurance_faq_text_sixteen_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_sixteen_subtitle")}</p>
      ),
    },
    {
      key: "17",
      label: t("insurance_faq_text_seventeen_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_seventeen_subtitle")}</p>
      ),
    },
    {
      key: "18",
      label: t("insurance_faq_text_eighteen_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_eighteen_subtitle")}</p>
      ),
    },
    {
      key: "19",
      label: t("insurance_faq_text_nineteen_title"),
      children: (
        <p className="accordion-text">{t("insurance_faq_text_nineteen_subtitle")}</p>
      ),
    },
    {
      key: "20",
      label: t("insurance_faq_text_twenty_title"),
      children: (
        <div className="accordion-list-container">
          <p className="accordion-text">{t("insurance_faq_text_twenty_subtitle")}</p>
          <ul>
            <li className="accordion-item-text">
              {t("insurance_faq_text_twenty_item_1")}
            </li>
            <li className="accordion-item-text">
              {t("insurance_faq_text_twenty_item_2")}
            </li>
          </ul>
        </div>
      ),
    },
  ];

  return <FrequentlyAskQuestions list={items} module="5" />;
};

export default InsuranceFrequentlyQuestions;
