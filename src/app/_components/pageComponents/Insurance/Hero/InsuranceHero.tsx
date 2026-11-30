import Image from "next/image";
import DownloadAppNow from "@/app/_components/_shared/DownloadAppNow/DownloadAppNow";
import vInsuranceHero from "../../../../../../public/images/insurance/vInsuranceHero.png";
import hInsuranceHero from "../../../../../../public/images/insurance/hInsuranceHero.png";
import { getLocale, getTranslations } from "next-intl/server";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";

const InsuranceHero = async () => {
  const t = await getTranslations();
  const locale = await getLocale(); // next-intl/server

  const versionInfo = await getMobileVersionInfo(locale);
  const androidUrl = selectAndroidAppDownloadUrl(versionInfo);
  const pwaUrl = selectPWAAppDownloadUrl(versionInfo);

  return (
    <div className="relative mt-6 mb-20 flex max-w-[80%] flex-col items-center md:mt-10 md:mb-32">
      <div className="flex flex-col gap-2 md:gap-4">
        <Image
          src={vInsuranceHero}
          width={624}
          height={839}
          alt="insurance"
          className="mx-auto block w-full md:hidden"
          placeholder="blur"
        />
        <Image
          src={hInsuranceHero}
          width={1528}
          height={658}
          alt="insurance"
          className="mx-auto hidden md:block"
          placeholder="blur"
        />
        <p className="lalezar text-neutral-11 text-center text-[10px] font-normal sm:text-xl md:text-3xl md:font-black dark:text-neutral-50">
          {t("download_app_now_make_your_student_journey_easier")}
        </p>
        <DownloadAppNow androidUrl={androidUrl} pwaUrl={pwaUrl} />
      </div>
      <div className="absolute top-8 flex flex-col gap-3 text-center sm:top-12 md:start-8 md:top-20 md:text-start lg:start-16 lg:top-28 ltr:md:items-end ltr:lg:end-16 ltr:lg:top-20">
        <h3 className="lalezar text-polar-green-200 px-2 text-2xl font-black sm:text-3xl md:w-1/2 md:text-2xl lg:text-4xl">
          {t("cover_your_medical_expenses_with_peace_of_mind")}
        </h3>
        <span className="lalezar text-neutral-10 hidden px-2 text-base font-black md:block md:w-1/2 md:text-base lg:text-2xl">
          {t(
            "with_student_insurance_activate_your_insurance_now_and_benefit_from_full_medical_coverage_anytime_anywhere"
          )}
        </span>
      </div>
    </div>
  );
};

export default InsuranceHero;
