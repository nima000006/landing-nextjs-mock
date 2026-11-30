"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { getFAQsByServiceId } from "@/services/faq-service";

import ExpandableContainer from "../../core/extended/ExpandableContainer/ExpandableContainer";
import CustomCollapse, {
  CollapseType,
} from "../../core/antdComponents/CustomCollapse/CustomCollapse";
import { FrequentlyAskQuestionsProps } from "./frequentlyAskQuestions.types";

import "./_frequentlyAskQuestions.css";

const curveCreator: Record<string, string> = {
  "1": "/images/default/faq.png",
  "2": "/images/id-card/id-card-faq.png",
  "3": "/images/dorm/faq.png",
  "4": "/images/food/faq.png",
  "5": "/images/insurance/faq.png",
  "7": "/images/home/frequentlyQuestions.webp",
};

const FrequentlyAskQuestions = ({ list, module }: FrequentlyAskQuestionsProps) => {
  const t = useTranslations();
  const locale = useLocale();

  const [faqItems, setFaqItems] = useState<CollapseType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDynamicFAQs = async () => {
      try {
        setLoading(true);

        const response = await getFAQsByServiceId(Number(module), locale);

        if (response.length > 0) {
          const dynamicItems: CollapseType[] = response.map((faq) => ({
            key: faq.id,
            label: <p>{faq.question}</p>,
            children: <p className="accordion-text">{faq.answer}</p>,
          }));

          setFaqItems(dynamicItems);
        } else {
          setFaqItems(list);
        }
      } catch (error) {
        console.error("Error fetching FAQs:", error);
        setFaqItems(list);
      } finally {
        setLoading(false);
        if (window.location.hash === "#faq") {
          requestAnimationFrame(() => {
            document
              .getElementById("faq")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }
    };

    fetchDynamicFAQs();
  }, [locale, module, list]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-4">
          <div className="border-primary-500 h-8 w-8 animate-spin rounded-full border-4 border-t-transparent" />
          <p className="text-text-400 text-sm">{t("loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <section
      id="faq"
      className={`mx-auto w-full scroll-mt-[120px] ${
        module === "7" ? "max-w-[100%]" : "max-w-[80%]"
      } md:mb-20`}
    >
      <div className="carousel-container">
        <div className="relative mx-2 flex items-end justify-center border-b border-solid border-[#d9d9d9] md:justify-between">
          {module !== "7" && (
            <Image
              unoptimized
              src={curveCreator[module]}
              width={476}
              height={64}
              alt="faq"
              className="md:h-[64px] md:w-[476px] ltr:h-[49px] ltr:w-[367px] rtl:h-[32px] rtl:w-[197px]"
            />
          )}

          <span className="absolute top-2 font-black text-neutral-50 md:text-3xl ltr:top-4 ltr:text-[10px] ltr:sm:text-sm ltr:md:start-10 ltr:md:text-base rtl:text-sm rtl:md:start-8 rtl:md:top-2">
            {t("frequently_asked_questions_of_students")}
          </span>
        </div>

        <div className="carousel-scroll dark:text-white">
          <ExpandableContainer maxHeight={1200}>
            <CustomCollapse items={faqItems} />
          </ExpandableContainer>
        </div>
      </div>
    </section>
  );
};

export default FrequentlyAskQuestions;
