import { useTranslations } from "next-intl";
import BenefitCard from "@/app/_components/_shared/BenefitCard/BenefitCard";
import BackgroundGlow from "@/app/_components/_shared/BackgroundGlow/BackgroundGlow";
import { HeroTitlePart } from "./dormBenefits.types";


const DormBenefits = () => {
  const t = useTranslations();

  const heroTitle = t.raw("dorm_hero_title") as HeroTitlePart[];
  const cartInfo = [
    {
      id: 1,
      count: 1,
      title: t("dorm_title_card-one"),
      description: t("dorm_description_card-one"),
    },
    {
      id: 2,
      count: 2,
      title: t("dorm_title_card-two"),
      description: t("dorm_description_card-two"),
    },
    {
      id: 3,
      count: 3,
      title: t("dorm_title_card-three"),
      description: t("dorm_description_card-three"),
    },
  ];

  return (
    <BackgroundGlow
      leftColor="var(--color-neutral-50)"
      rightColor="var(--color-golden-purple-7)"
      rightPosition="80% 42%"
      rightRadius="clamp(620px,48vw,820px)"
    >
      <div className="mx-auto mb-24 flex max-w-[80%] flex-col md:mt-10 md:mb-44 md:gap-4">
        <div className="relative flex flex-col px-4">
          <h1 className="lalezar mb-4 text-3xl font-black md:text-start lg:text-center">
            {heroTitle.map((item, index) => (
              <span
                key={index}
                className={`lalezar font-black ${
                  item.highlight ? "text-golden-purple-7" : ""
                }`}
              >
                {item.text}
                {index < heroTitle.length - 1 && "\u00A0"}
              </span>
            ))}
          </h1>
          <p className="lalezar mx-auto max-w-[652px] text-center text-sm font-black md:text-start md:text-xl lg:text-center">
            {t("dorm_description")}
          </p>
        </div>
        <div className="flex flex-col gap-4 md:gap-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
            {cartInfo.map((item) => (
              <BenefitCard
                key={item.id}
                title={item.title}
                description={item.description}
                cardNumber={item.count}
                module="dorm"
              />
            ))}
          </div>
        </div>
      </div>
    </BackgroundGlow>
  );
};

export default DormBenefits;
