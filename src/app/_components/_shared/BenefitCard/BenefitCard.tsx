import LimeGreenNumberBackground from "@/assets/icons/LimeGreenNumberBackground";
import LightGreenNumberBackground from "@/assets/icons/LightGreenNumberBackground";
import BlueNumberBackground from "@/assets/icons/BlueNumberBackground";
import PurpleNumberBackground from "@/assets/icons/PurpleNumberBackground";
import { BenefitCardProps, ModuleColorCreatorType } from "./benefitCard.types";

const moduleColorCreator: ModuleColorCreatorType = {
  food: { titleColor: "text-green-600", numberBgIcon: <LimeGreenNumberBackground /> },
  dorm: {
    titleColor: "text-golden-purple-7",
    numberBgIcon: <PurpleNumberBackground />,
  },
  insurance: {
    titleColor: "text-polar-green-200",
    numberBgIcon: <LightGreenNumberBackground />,
  },
  idCard: { titleColor: "text-primary-7", numberBgIcon: <BlueNumberBackground /> },
};

const BenefitCard = ({
  cardNumber = 1,
  title,
  module,
  description,
}: BenefitCardProps) => {
  return (
    <div className="flex w-full flex-col gap-2 rounded-2xl bg-white p-3 shadow-sm dark:shadow-[0_1px_3px_0_rgba(255,255,255,0.08)]">
      {/* Number */}
      <div className="relative">
        {moduleColorCreator[module]?.numberBgIcon}
        <span className="absolute start-3 top-2 text-3xl font-black text-neutral-50 md:start-[14px] md:top-1 md:text-3xl">
          {cardNumber}
        </span>
      </div>
      {/* Text */}
      <div>
        <span
          className={`lalezar text-base font-black ${moduleColorCreator[module]?.titleColor} md:text-2xl`}
        >
          {title}
        </span>
        <p className="text-neutral-10 text-sm font-normal md:text-base dark:text-neutral-50">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BenefitCard;
