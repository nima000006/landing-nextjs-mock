"use client";

import DigitalIdentityIcon from "@/assets/icons/DigitalIdentityIcon";
import DormIcon from "@/assets/icons/DormIcon";
import FoodIcon from "@/assets/icons/FoodIcon";
import InsuranceIcon from "@/assets/icons/InsuranceIcon";
import MyDoctorIcon from "@/assets/icons/MyDoctorIcon";
import { useTranslations } from "next-intl";

import { useTypewriter } from "react-simple-typewriter";

const ICONS = [FoodIcon, DigitalIdentityIcon, DormIcon, InsuranceIcon, MyDoctorIcon];

const LandingTypeWriter = () => {
  const t = useTranslations();

  const words = [
    t("your_food"),
    t("your_digital_identity"),
    t("your_dormitory"),
    t("your_insurance"),
    t("your_health"),
  ];

  const [text] = useTypewriter({
    words,
    loop: true,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 1500,
  });

  const activeIndex = Math.max(
    words.findIndex((w) => w.startsWith(text)),
    0
  );
  const Icon = ICONS[activeIndex];

  return (
    <div className="flex items-center justify-center gap-[clamp(0.5rem,0.3rem+1vw,1.25rem)] font-black text-neutral-50">
      <Icon className="h-[clamp(1.25rem,0.7rem+2.5vw,3.5rem)] w-[clamp(1.25rem,0.7rem+2.5vw,3.5rem)] shrink-0" />
      <span className="text-[clamp(1rem,0.6rem+3vw,3rem)] leading-tight">
        {text}
        <span className="animate-pulse"> |</span>
      </span>
      <span className="text-[clamp(1rem,0.6rem+3vw,3rem)] leading-tight">
        {t("with_us")}
      </span>
    </div>
  );
};

export default LandingTypeWriter;
