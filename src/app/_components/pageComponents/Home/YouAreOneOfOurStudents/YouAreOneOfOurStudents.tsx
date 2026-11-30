import { getTranslations } from "next-intl/server";
import Image from "next/image";

const YouAreOneOfOurStudents = async () => {
  const t = await getTranslations();

  return (
    <div className="relative mb-20 flex w-full max-w-[80%] flex-col items-center gap-2 md:mb-48 md:grid md:grid-cols-1 md:grid-rows-1 md:place-items-center xl:mt-32 xl:mb-72">
      {/* Mobile-only image above the text */}
      <Image
        src="/images/home/userImage1.png"
        width={288}
        height={48}
        alt="students"
        className="block md:hidden"
      />

      {/* Scattered background image (md+) - lives in the same grid cell as the text */}
      <div className="pointer-events-none z-0 hidden w-full items-center justify-center md:col-start-1 md:row-start-1 md:flex">
        <Image
          src="/images/home/userImage3.png"
          width={1257}
          height={454}
          alt="students"
          sizes="(min-width: 1280px) 1257px, 90vw"
          className="h-auto w-full max-w-[1257px]"
        />
      </div>

      {/* Text - centered on mobile via flex, centered over image3 on md+ via grid */}
      <div className="z-10 flex flex-col items-center gap-2 md:col-start-1 md:row-start-1">
        <div className="flex items-center gap-2">
          <span className="lalezar text-geek-blue-6 text-base font-black lg:text-4xl">
            {t("you_are_one_of")}
          </span>
          <span className="lalezar text-geek-blue-7 text-2xl font-black lg:text-5xl">
            1000
          </span>
          <span className="lalezar text-geek-blue-6 text-base font-black lg:text-4xl">
            {t("be_a_student")}
          </span>
        </div>
        <p className="lalezar text-neutral-10 rounded-[40px] bg-neutral-50 px-3 py-2 text-sm font-black lg:text-2xl">
          {t("who_have_a_more_comfortable_student_life_with_a_student_assistant")}
        </p>
      </div>

      {/* Mobile-only image below the text */}
      <Image
        src="/images/home/userImage2.png"
        width={288}
        height={48}
        alt="students"
        className="block md:hidden"
      />
    </div>
  );
};

export default YouAreOneOfOurStudents;
