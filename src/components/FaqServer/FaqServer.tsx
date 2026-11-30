import { getFAQsByServiceId } from "@/services/faq-service";
import { CollapseType } from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import { FrequentlyAskQuestionsProps } from "@/app/_components/_shared/FrequentlyAskQuestions/frequentlyAskQuestions.types";
import FrequentlyAskQuestionsView from "./View/FrequentlyAskQuestionsView";
import { getLocale } from "next-intl/server";

const FaqServer = async ({ list, module }: FrequentlyAskQuestionsProps) => {
  const locale = await getLocale();
  const response = await getFAQsByServiceId(Number(module), locale);

  const faqItems: CollapseType[] =
    response.length > 0
      ? response.map((faq) => ({
          key: faq.id,
          label: <p>{faq.question}</p>,
          children: <p className="accordion-text">{faq.answer}</p>,
        }))
      : list;

  return <FrequentlyAskQuestionsView faqItems={faqItems} module={module} />;
};

export default FaqServer;
