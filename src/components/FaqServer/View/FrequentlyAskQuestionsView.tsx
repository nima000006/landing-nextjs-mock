// FrequentlyAskQuestionsView.tsx ("use client" — presentational only)
"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import ExpandableContainer from "@/app/_components/core/extended/ExpandableContainer/ExpandableContainer";
import CustomCollapse, {
  CollapseType,
} from "@/app/_components/core/antdComponents/CustomCollapse/CustomCollapse";
import "./faqView.css";

const curveCreator: Record<string, string> = {
  "1": "/images/default/faq.png",
  "2": "/images/id-card/id-card-faq.png",
  "3": "/images/dorm/faq.png",
  "4": "/images/food/faq.png",
  "5": "/images/insurance/faq.png",
  "7": "/images/home/frequentlyQuestions.webp",
};

interface Props {
  faqItems: CollapseType[];
  module: "4" | "5" | "3" | "1" | "2" | "7";
}

const FrequentlyAskQuestionsView = ({ faqItems, module }: Props) => {
  const t = useTranslations();

  // Data is already here on mount (server-rendered) — only handle
  // the case where someone arrives with #faq already in the URL
  // before hydration finishes.
  useEffect(() => {
    if (window.location.hash === "#faq") {
      requestAnimationFrame(() => {
        document
          .getElementById("faq")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  return (
    <section
      id="faq"
      className={`mx-auto w-full scroll-mt-[120px] ${
        module === "7" ? "max-w-full" : "max-w-[80%]"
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

export default FrequentlyAskQuestionsView;
