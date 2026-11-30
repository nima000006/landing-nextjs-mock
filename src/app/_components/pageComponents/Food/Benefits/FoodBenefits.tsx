import BackgroundGlow from "@/app/_components/_shared/BackgroundGlow/BackgroundGlow";
import BenefitCard from "@/app/_components/_shared/BenefitCard/BenefitCard";
import { useTranslations } from "next-intl";

const FoodBenefits = () => {
  const t = useTranslations();

  const cartInfo = [
    {
      id: 1,
      count: 1,
      title: t("fast_reserve"),
      description: t("fast_reserve_sub_title"),
    },
    {
      id: 2,
      count: 2,
      title: t("secure_payment"),
      description: t("secure_payment_sub_title"),
    },
    {
      id: 3,
      count: 3,
      title: t("support_food_program"),
      description: t("support_food_program_sub_title"),
    },
  ];

  return (
    <BackgroundGlow
      leftColor="var(--color-neutral-50)"
      rightColor="var(--color-green-600)"
      rightPosition="80% 42%"
      rightRadius="clamp(820px,48vw,820px)"
    >
      <div className="mx-auto mb-24 flex max-w-[80%] flex-col gap-[60px]">
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-3 text-center md:gap-4">
            <p className="text-right text-base leading-relaxed font-bold sm:text-base sm:leading-loose md:text-4xl">
              {t("easily_and_in")}
              <span className="font-bold text-green-600">{t("shortest_time")}</span>
              {t("possible")}
              <span className="font-bold text-green-600">{t("favorite_meal")}</span>
              {t("in_the")}
              <span className="font-bold text-green-600">{t("reserv")}</span>
              {t("make")}
            </p>
            <p className="lalezar w-full max-w-2xl px-4 text-xs leading-relaxed font-normal md:text-2xl dark:text-neutral-50">
              {t("sub_desc_food")}
            </p>
          </div>
        </div>
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
          {cartInfo.map((item) => (
            <BenefitCard
              key={item.id}
              title={item.title}
              description={item.description}
              cardNumber={item.count}
              module="food"
            />
          ))}
        </div>
      </div>
    </BackgroundGlow>
  );
};

export default FoodBenefits;
