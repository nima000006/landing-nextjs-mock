"use client";

import type { Swiper as SwiperType } from "swiper";
import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ServicesCard from "./helper/components/ServicesCard/ServicesCard";
import FoodIcon from "@/assets/icons/FoodIcon";
import InsuranceIcon from "@/assets/icons/InsuranceIcon";
import DormIcon from "@/assets/icons/DormIcon";
import DigitalIdentityIcon from "@/assets/icons/DigitalIdentityIcon";
import "swiper/css/autoplay";
import "swiper/css";

const LandingServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const t = useTranslations();

  const topSwiperRef = useRef<SwiperType>(null);
  const bottomSwiperRef = useRef<SwiperType>(null);

  const handleIconClick = (index: number) => {
    setActiveIndex(index);
    bottomSwiperRef.current?.slideToLoop(index);
  };

  const icons = [
    {
      id: 1,
      label: t("student_insurance"),
      description: t("access_to_a_variety_of_student_insurance_with_special_conditions"),
      icon: <InsuranceIcon />,
      color: "green",
      linkTo: "",
      // linkTo: "insurance",
    },
    {
      id: 2,
      label: t("dormitory"),
      description: t(
        "hostel_booking_accommodation_management_and_extension_of_stay_all_in_one_app"
      ),
      icon: <DormIcon />,
      color: "purple",
      linkTo: "dorm",
    },
    {
      id: 3,
      label: t("student_nutrition"),
      description: t(
        "meal_planning_food_reservations_and_information_about_the_daily_menu_are_easier_than_ever"
      ),
      icon: <FoodIcon />,
      color: "limeGreen",
      linkTo: "food",
    },
    {
      id: 4,
      label: t("digital_identity_card"),
      description: t(
        "register_for_a_digital_identity_card_and_use_special_student_services"
      ),
      icon: <DigitalIdentityIcon />,
      color: "blue",
      linkTo: "",
      // linkTo: "id-card",
    },
    // {
    //   id: 5,
    //   label: t("my_doctor"),
    //   description: t("health_assessment_services_and_tracking_the_latest_trends"),
    //   icon: <MyDoctorIcon />,
    //   color: "lightGreen",
    //   linkTo: "my-doctor",
    // },
  ];

  return (
    <div className="3xl:justify-start 3xl:gap-48 mb-20 flex w-full max-w-[80%] flex-col items-center md:mb-48 md:flex-row-reverse md:justify-between md:gap-10">
      {/* imag */}
      <div className="md:w-1/2">
        <Image
          unoptimized
          src="/images/home/mStudentServices.webp"
          width={344}
          height={95}
          alt="student services"
          className="block md:hidden"
        />
        <Image
          unoptimized
          src="/images/home/dStudentServices.webp"
          width={598}
          height={581}
          alt="student services"
          className="hidden md:block"
        />
      </div>

      <div className="flex max-w-[380px] flex-col items-center gap-4 p-4 md:w-1/2">
        {/* آیکون‌های بالا */}
        <div className="max-w-[355px] rounded-xl bg-[#40A9FF1A] p-2 shadow-[0px_6px_6px_rgba(0,0,0,0.25)]">
          <Swiper
            onSwiper={(swiper) => {
              return (topSwiperRef.current = swiper);
            }}
            slidesPerView={4.1}
            spaceBetween={10}
            loop={false}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.activeIndex); // Just update active index
            }}
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
            }}
            className="w-full max-w-[380px]"
          >
            {icons.map((item, index) => (
              <SwiperSlide key={item.id}>
                <div
                  onClick={() => handleIconClick(index)}
                  className={`transition-opacity duration-300 ease-in-out ${index === activeIndex ? "opacity-100" : "opacity-25"}`}
                >
                  {item.icon}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* محتوا */}
        <Swiper
          onSwiper={(swiper) => (bottomSwiperRef.current = swiper)}
          slidesPerView={1}
          loop={true}
          onSlideChange={(swiper) => {
            const realIndex = swiper.realIndex;
            setActiveIndex(realIndex); // updates top swiper style
          }}
          modules={[Autoplay]}
          autoplay={{
            delay: 3000,
          }}
          className="w-full max-w-[380px]"
        >
          {icons.map((item, index) => (
            <SwiperSlide key={item.id}>
              <ServicesCard
                title={item.label}
                description={item.description}
                color={item.color}
                titleNumber={index + 1}
                key={item.id}
                link={item.linkTo}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default LandingServices;
