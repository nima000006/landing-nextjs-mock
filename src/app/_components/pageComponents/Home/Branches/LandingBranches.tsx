"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "./landing.css";

const branchesData = [
  { id: 1, title: "واحد علوم تحقیقات", image: "/images/home/olomTahghighat.webp" },
  { id: 2, title: "واحد یادگار امام", image: "/images/home/yadegar.webp" },
  { id: 3, title: "واحد تهران شرق", image: "/images/home/tehranShargh.webp" },
  { id: 4, title: "واحد قرچک ورامین", image: "/images/home/gharchak.webp" },
  { id: 5, title: "واحد علوم تحقیقات", image: "/images/home/olomTahghighat.webp" },
  { id: 6, title: "واحد یادگار امام", image: "/images/home/yadegar.webp" },
  { id: 7, title: "واحد تهران شرق", image: "/images/home/tehranShargh.webp" },
  { id: 8, title: "واحد قرچک ورامین", image: "/images/home/gharchak.webp" },
];

const LandingBranches = () => {
  const t = useTranslations();

  return (
    <div className="relative mb-20 w-full lg:mt-40">
      <div>
        <Image
          src="/images/home/dBranchBg.webp"
          width={1944}
          height={448}
          alt="background"
          className="absolute hidden md:-top-1 md:block xl:-top-10"
        />
        <Image
          src="/images/home/mBranchBg.webp"
          width={324}
          height={319}
          alt="background"
          className="absolute -top-3 z-1 block max-h-[319px] w-full md:hidden"
        />
      </div>

      <div className="z-50 flex w-full flex-col items-center gap-3 md:mx-7 md:ms-20 md:flex-row md:items-stretch md:gap-10 lg:ms-36">
        <div className="bg-primary-6 z-50 flex w-full max-w-[350px] shrink-0 flex-col gap-2 rounded-2xl p-2 md:justify-between md:p-4 lg:p-6">
          <span className="text-primary-1 text-center text-sm font-black md:text-start xl:text-2xl">
            {t("it_doesnt_matter_which_city_you_are_in")}
          </span>
          <span className="text-center text-xs font-medium text-neutral-50 md:text-start xl:text-base">
            {t("we_are_here_to_make_your_academic_work_easier")}
          </span>
          <span className="text-center text-xs font-normal text-neutral-50 md:text-start xl:text-base">
            {t(
              "student_assistants_are_active_in_more_than_1000_Azad_University_branches"
            )}
          </span>
        </div>

        {/* Swiper wrapper - real, explicit width */}
        <div className="w-full min-w-0 md:min-w-[300px] md:flex-1">
          <Swiper
            modules={[Autoplay]}
            slidesPerView="auto"
            spaceBetween={16}
            loop={true}
            observer={true}
            observeParents={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            className="w-full max-w-[380px] sm:max-w-[380px] md:max-w-[400px] lg:max-w-[600px] xl:max-w-[800px] 2xl:max-w-[1200px]"
          >
            {branchesData?.map((item) => (
              <SwiperSlide key={item.id} className="w-[140px]!">
                <div className="bg-primary-1 relative flex h-[170px] w-[140px] flex-col overflow-hidden rounded-lg shadow-sm">
                  {/* Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />

                    {/* Fade between title and image */}
                    <div className="from-primary-1 via-primary-1 absolute inset-x-0 top-0 h-[75%] bg-linear-to-b to-transparent" />
                  </div>

                  {/* Title */}
                  <h3 className="text-neutral-11 relative z-10 shrink-0 px-2 py-3 text-center text-xs font-normal">
                    {item.title}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default LandingBranches;
