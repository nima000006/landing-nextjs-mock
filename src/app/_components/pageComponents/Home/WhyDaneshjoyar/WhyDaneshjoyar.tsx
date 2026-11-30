import React from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import BackgroundGlow from "@/app/_components/_shared/BackgroundGlow/BackgroundGlow";

const WhyDaneshjoyar = async () => {
  const t = await getTranslations();
  return (
    <BackgroundGlow>
      <div className="container mb-20 flex w-full flex-col items-center md:mb-48">
        <div className="mb-4 flex flex-col items-center gap-4 md:gap-0">
          <Image
            unoptimized
            src="/images/home/mWhyDaneshjoyar.webp"
            width={207}
            height={50}
            alt="why daneshjoyar"
            className="block md:hidden"
          />
          <Image
            unoptimized
            src="/images/home/dWhyDaneshjoyar.webp"
            width={344}
            height={110}
            alt="why daneshjoyar"
            className="hidden md:block"
          />
          <p className="text-center text-sm font-medium md:text-xl">
            {t("all_student_needs_in_one_place_and_always_available")}
          </p>
        </div>
        <div className="flex w-full flex-col items-center md:relative">
          <Image
            unoptimized
            src="/images/home/VBecause.webp"
            width={400}
            height={145}
            alt="because"
            className="block md:hidden"
          />
          <Image
            unoptimized
            src="/images/home/HBecause.webp"
            width={1000}
            height={454}
            alt="because"
            className="hidden md:block"
          />
          <Image
            unoptimized
            src="/images/home/smartWay.webp"
            width={400}
            height={145}
            alt="smart way"
            className="md:absolute md:-bottom-24"
          />
        </div>
      </div>
    </BackgroundGlow>
  );
};

export default WhyDaneshjoyar;
