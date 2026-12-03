import React from "react";
import { Link } from "@/i18n/navigation";
import { SlArrowLeftCircle } from "react-icons/sl";
import GreenNumberBackground from "@/assets/icons/GreenNumberBackground";
import { ServicesCardPropsType } from "./servicesCard.types";
import LightGreenNumberBackground from "@/assets/icons/LightGreenNumberBackground";
import LimeGreenNumberBackground from "@/assets/icons/LimeGreenNumberBackground";
import BlueNumberBackground from "@/assets/icons/BlueNumberBackground";
import PurpleNumberBackground from "@/assets/icons/PurpleNumberBackground";

const ICON_SELECTOR: Record<string, React.JSX.Element> = {
  green: <GreenNumberBackground />,
  lightGreen: <LightGreenNumberBackground />,
  limeGreen: <LimeGreenNumberBackground />,
  blue: <BlueNumberBackground />,
  purple: <PurpleNumberBackground />,
};

const BG_SELECTOR: Record<string, string> = {
  green: "bg-polar-green-7",
  lightGreen: "bg-polar-green-100",
  limeGreen: "bg-polar-green-7",
  blue: "bg-primary-6",
  purple: "bg-golden-purple-7",
};

const ServicesCard = ({
  titleNumber,
  title,
  description,
  color,
  link,
}: ServicesCardPropsType) => {
  return (
    <div className="flex w-full flex-col items-end gap-2 rounded-xl bg-neutral-50 p-4">
      <div className="flex flex-col gap-5 md:gap-8">
        <div className="flex items-center gap-2">
          <div className="relative">
            {ICON_SELECTOR[color]}
            <span className="absolute start-4 top-2 text-xl font-black text-neutral-50 md:start-[14px] md:top-1 md:text-3xl">
              {titleNumber}
            </span>
          </div>
          <span
            className={`${BG_SELECTOR[color]} lalezar rounded-2xl px-7 py-1 text-sm font-black text-neutral-50 md:px-14 md:text-base`}
          >
            {title}
          </span>
        </div>
        <h3 className="text-neutral-10 text-base font-black md:text-2xl">
          {description}
        </h3>
      </div>
      {link && <Link href={`/our-services/${link}`} aria-label={title}>
        <SlArrowLeftCircle
          size={24}
          color="#D9D9D9"
          className="cursor-pointer ltr:rotate-180"
        />
      </Link>}
    </div>
  );
};

export default ServicesCard;
