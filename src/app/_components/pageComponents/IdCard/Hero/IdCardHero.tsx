import Image from "next/image";
import DownloadAppNow from "../../../_shared/DownloadAppNow/DownloadAppNow";
import vIdCardHero from "../../../../../../public/images/id-card/id-card-hero-mobile.png";
import hIdCardHero from "../../../../../../public/images/id-card/id-card-hero-md.png";
import { getLocale, getTranslations } from "next-intl/server";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";

const IdCardHero = async () => {
  const t = await getTranslations();
  const locale = await getLocale(); // next-intl/server

  const versionInfo = await getMobileVersionInfo(locale);
  const androidUrl = selectAndroidAppDownloadUrl(versionInfo);
  const pwaUrl = selectPWAAppDownloadUrl(versionInfo);

  return (
    <div className="relative mt-6 mb-20 flex max-w-[80%] flex-col items-center md:mt-10 md:mb-32">
      <div className="flex flex-col gap-2 md:gap-4">
        <Image
          src={vIdCardHero}
          width={624}
          height={839}
          alt="id-card"
          className="mx-auto block w-full md:hidden"
          placeholder="blur"
        />
        <Image
          src={hIdCardHero}
          width={1528}
          height={658}
          alt="id-card"
          className="mx-auto hidden md:block"
          placeholder="blur"
        />
        <p className="lalezar text-neutral-11 text-center text-[10px] font-normal sm:text-xl md:text-3xl md:font-black dark:text-neutral-50">
          {t("download_app_now_make_your_student_journey_easier")}
        </p>
        <DownloadAppNow androidUrl={androidUrl} pwaUrl={pwaUrl} />
      </div>
      <div className="absolute top-8 flex flex-col gap-3 sm:top-12 md:top-20 md:text-start lg:top-28 2xl:top-52 ltr:md:-start-8 ltr:md:items-end ltr:lg:end-16 rtl:lg:start-6">
        <h3 className="lalezar text-primary-7 px-2 text-start text-2xl font-black sm:text-3xl md:w-1/2 md:text-2xl lg:text-4xl">
          {t("digital_id_card")}
        </h3>
        <p className="lalezar text-neutral-10 hidden px-2 text-base font-black md:block md:w-1/2 md:text-base lg:text-2xl">
          {t("with_student_id_you_no_longer_need_to_carry_multiple_cards_in_your_pocket")}
        </p>
      </div>
    </div>
  );
};

export default IdCardHero;
