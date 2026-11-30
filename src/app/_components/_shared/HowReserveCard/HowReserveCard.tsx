import { useTranslations } from "next-intl";
import { TfiArrowCircleDown, TfiArrowCircleLeft } from "react-icons/tfi";
import {
  HowReserveCardProps,
  ReserveModuleColorCreatorType,
} from "./howReserveCard.types";

const reserveModuleColorCreator: ReserveModuleColorCreatorType = {
  insurance: {
    bg: "bg-polar-green-200",
    border: "border-polar-green-200",
    text: "text-polar-green-200",
  },
  food: {
    bg: "bg-green-600",
    border: "border-green-600",
    text: "text-green-600",
  },
  dorm: {
    bg: "bg-golden-purple-7",
    border: "border-golden-purple-7",
    text: "text-golden-purple-7",
  },
  idCard: {
    bg: "bg-primary-7",
    border: "border-primary-7",
    text: "text-primary-7",
  },
};

const HowReserveCard = ({
  cardData,
  cardIndex,
  listLength,
  module,
}: HowReserveCardProps) => {
  const t = useTranslations();

  return (
    <div
      key={cardData.id}
      className="relative flex flex-col items-center px-4 text-center"
    >
      {/* Step content */}
      <div
        className={`flex h-[58px] w-[58px] items-center justify-center rounded-2xl text-white ${reserveModuleColorCreator[module].bg} p-2`}
      >
        {cardData.icon}
      </div>
      <span className="mt-4 text-sm font-thin text-gray-400 md:text-base">
        {t(cardData.title)}
      </span>
      <span className="mt-2 max-w-[260px] text-base font-medium">{t(cardData.desc)}</span>

      {/* Vertical Line + Arrow (Mobile only) */}
      {cardIndex < listLength - 1 && (
        <div className="relative mt-4 flex h-20 items-center justify-center md:hidden">
          <div
            className={`absolute inset-y-0 border-r border-dashed ${reserveModuleColorCreator[module].border}`}
          />

          <TfiArrowCircleDown
            className={`${reserveModuleColorCreator[module].text} relative z-10 bg-white text-xl`}
          />
        </div>
      )}

      {/* Horizontal Line + Arrow (Desktop only) */}
      {cardIndex < listLength - 1 && (
        <div
          className={`absolute top-1/2 hidden w-[72px] border-t border-dashed ${reserveModuleColorCreator[module].border} md:block ltr:-right-[72px] rtl:-left-[72px]`}
        >
          <TfiArrowCircleLeft
            className={`absolute top-[-12px] -translate-x-1/2 bg-white text-xl ${reserveModuleColorCreator[module].text} ltr:left-1/2 ltr:rotate-180 rtl:right-1/2 rtl:translate-x-1/2`}
          />
        </div>
      )}
    </div>
  );
};
export default HowReserveCard;
