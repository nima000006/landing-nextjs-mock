import { useTranslations } from "next-intl";
import Image from "next/image";
import { PiPizza, PiReceipt, PiSignIn } from "react-icons/pi";
import HowReserveCard from "@/app/_components/_shared/HowReserveCard/HowReserveCard";

const FoodHowReserve = () => {
  const t = useTranslations();

  const data = [
    {
      id: 1,
      icon: <PiSignIn size={32} />,
      title: "login_select_food_section",
      desc: "login_select_food_section_desc",
    },
    {
      id: 2,
      icon: <PiPizza size={32} />,
      title: "review_food_ctegory",
      desc: "review_food_ctegory_desc",
    },
    {
      id: 3,
      icon: <PiReceipt size={32} />,
      title: "select_reserve_pay_food",
      desc: "select_reserve_pay_food_desc",
    },
  ];

  return (
    <div className="mb-24 flex w-full flex-col gap-5">
      <div className="relative">
        <Image
          width={192}
          height={164}
          alt="question-mark"
          src="/images/question-mark-background.png"
          className="absolute top-5 right-5 hidden xl:block ltr:right-auto ltr:left-5"
        />

        <Image
          src="/images/food/howArrow.png"
          width={606}
          height={248}
          alt="food"
          className="h-[124px] w-[304px] transition-transform md:h-[174px] md:w-[427px] xl:h-[248px] xl:w-[606px] ltr:rotate-180"
        />

        <div className="absolute top-5 right-10 flex flex-col gap-5 sm:top-5 md:top-8 lg:top-10 xl:top-18 xl:right-60 ltr:right-auto ltr:left-10 ltr:xl:right-auto ltr:xl:left-60">
          <span className="lalezar text-3xl font-black text-neutral-50 xl:text-5xl">
            {t("how")}
          </span>

          <span className="lalezar text-xl font-black text-neutral-50 md:text-2xl xl:text-3xl">
            {t("how_choose_your_food")}
          </span>
        </div>
      </div>
      <div className="flex w-full justify-center px-4">
        <div className="flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-start md:justify-center">
          {data.map((cardData, index) => (
            <HowReserveCard
              cardData={cardData}
              cardIndex={index}
              listLength={data.length}
              module="food"
              key={cardData.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodHowReserve;
