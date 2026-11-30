import Image from "next/image";
import DownloadAppNow from "@/app/_components/_shared/DownloadAppNow/DownloadAppNow";
import LandingTypeWriter from "./helper/components/LandingTypeWriter/LandingTypeWriter";
import { getLocale, getTranslations } from "next-intl/server";
import "./_landingHero.css";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";

const LandingHero = async () => {
  const t = await getTranslations();
  const locale = await getLocale(); // next-intl/server

  const versionInfo = await getMobileVersionInfo(locale);
  const androidUrl = selectAndroidAppDownloadUrl(versionInfo);
  const pwaUrl = selectPWAAppDownloadUrl(versionInfo);

  return (
    <div className="landing-page-hero-section relative mt-6 mb-20 flex max-w-[80%] flex-col items-center md:mt-10 md:mb-32">
      <div className="flex flex-col gap-2 md:gap-4">
        <Image
          src="/images/home/vModernLife1.webp"
          width={288}
          height={373}
          alt="why daneshjoyar"
          className="mx-auto block w-full mix-blend-multiply md:hidden"
          priority
        />
        <Image
          src="/images/home/hModernLife.webp"
          width={1528}
          height={658}
          alt="why daneshjoyar"
          priority
          className="mx-auto hidden md:block"
        />
        <p className="lalezar text-neutral-11 text-center text-[10px] font-normal sm:text-xl md:text-3xl md:font-black dark:text-neutral-50">
          {t("download_app_now_make_your_student_journey_easier")}
        </p>
        <DownloadAppNow androidUrl={androidUrl} pwaUrl={pwaUrl} />
      </div>
      <div className="absolute top-14 flex flex-col gap-3 text-center sm:top-20 md:inset-s-8 md:top-28 md:text-start lg:inset-s-16 lg:top-36 ltr:md:top-20 ltr:md:ps-56 ltr:lg:top-36 ltr:xl:ps-96">
        <h3 className="lalezar text-[clamp(0.9rem,0.5rem+2.2vw,2.25rem)] leading-snug font-black text-neutral-50">
          {t("student_modern_life")}
        </h3>
        <span className="lalezar text-[clamp(0.75rem,0.4rem+1.6vw,1.5rem)] leading-snug font-black text-neutral-50">
          {t("smart_solution_for_comfortable_student_life")}
        </span>
        <LandingTypeWriter />
      </div>
    </div>
  );
};

export default LandingHero;
