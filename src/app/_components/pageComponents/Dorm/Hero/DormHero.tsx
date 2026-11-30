import Image from "next/image";
import DownloadAppNow from "@/app/_components/_shared/DownloadAppNow/DownloadAppNow";
import vApplication from "../../../../../../public/images/dorm/vApplication.png";
import hApplication from "../../../../../../public/images/dorm/hApplication.png";
import { getLocale, getTranslations } from "next-intl/server";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";

const DormHero = async () => {
  const t = await getTranslations();
  const locale = await getLocale(); // next-intl/server

  const versionInfo = await getMobileVersionInfo(locale);
  const androidUrl = selectAndroidAppDownloadUrl(versionInfo);
  const pwaUrl = selectPWAAppDownloadUrl(versionInfo);

  return (
    <div className="relative mt-6 mb-20 flex max-w-[80%] flex-col items-center md:mt-10 md:mb-32">
      <div className="flex flex-col gap-2 md:gap-4">
        <Image
          src={vApplication}
          width={624}
          height={839}
          alt="dorm"
          className="mx-auto block w-full md:hidden"
          placeholder="blur"
        />
        <Image
          src={hApplication}
          width={1528}
          height={658}
          alt="dorm"
          className="custom-background mx-auto hidden md:block"
          placeholder="blur"
        />
        <p className="lalezar text-neutral-11 text-center text-[10px] font-normal sm:text-xl md:text-3xl md:font-black dark:text-neutral-50">
          {t("download_app_now_make_your_student_journey_easier")}
        </p>
        <DownloadAppNow androidUrl={androidUrl} pwaUrl={pwaUrl} />
      </div>
      <div className="absolute top-8 flex flex-col gap-3 text-center sm:top-12 md:top-24 md:text-start lg:top-32 2xl:top-52 ltr:md:-inset-s-8 ltr:md:items-end ltr:md:p-4 ltr:lg:inset-e-16 ltr:lg:top-24 ltr:lg:ps-16 ltr:xl:top-32 ltr:2xl:top-52 rtl:lg:inset-s-6">
        <h3 className="lalezar text-golden-purple-7 lg:text-2x xs:mt-5 px-2 text-2xl font-black md:mt-0 lg:mt-5 sm:text-3xl md:w-2/3 md:text-xl xl:text-4xl">
          {t("student_modern_life_dorm")}
        </h3>
        <p className="lalezar text-neutral-10 hidden px-2 text-base font-black md:block md:w-2/3 md:text-base lg:text-xl xl:text-2xl">
          {t("dormitory")}
        </p>
        <p className="lalezar text-neutral-10 md:text-md md:text-md hidden px-2 text-base font-black md:block md:w-2/3 md:text-base lg:text-lg xl:text-2xl">
          {t("smart_solution_for_comfortable_student_life_dorm")}
        </p>
      </div>
    </div>
  );
};

export default DormHero;
