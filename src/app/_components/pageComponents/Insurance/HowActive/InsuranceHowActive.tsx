import { useTranslations } from "next-intl";
import Image from "next/image";
import { PiReceipt, PiSignIn, PiUmbrella } from "react-icons/pi";
import HowReserveCard from "@/app/_components/_shared/HowReserveCard/HowReserveCard";

const InsuranceHowActive = () => {
  const t = useTranslations();

  const data = [
    {
      id: 1,
      icon: <PiSignIn size={32} />,
      title: "enter_and_select_the_insurance_section",
      desc: "log_in_to_the_student_assistant_app_and_select_the_insurance_section_from_the_main_menu",
    },
    {
      id: 2,
      icon: <PiUmbrella size={32} />,
      title: "checking_available_insurances",
      desc: "see_the_list_of_available_insurances_review_the_features_of_each_and_choose_the_best_option",
    },
    {
      id: 3,
      icon: <PiReceipt size={32} />,
      title: "send_request_and_payment",
      desc: "after_reading_the_rules_register_your_insurance_application_and_then_pay_the_required_amount",
    },
  ];

  return (
    <div className="mb-24 flex w-full flex-col gap-5">
      <div className="relative">
        <Image
          src="/images/insurance/how.png"
          width={606}
          height={248}
          alt="how"
          className="h-[124px] w-[304px] transition-transform md:h-[174px] md:w-[427px] xl:h-[248px] xl:w-[606px] ltr:rotate-180"
        />
        <div className="absolute top-3 flex flex-col gap-1 ps-3 md:top-2 md:gap-4 md:ps-6 xl:top-12 xl:gap-12 xl:ps-12 ltr:md:ps-3">
          <span className="lalezar text-3xl font-black text-neutral-50 md:text-[58px] xl:text-[68px]">
            {t("how")}
          </span>
          <span className="lalezar text-3xl font-black text-neutral-50 md:text-[38px] ltr:text-2xl ltr:md:text-[38px]">
            {t("activate_your_insurance")}
          </span>
        </div>
      </div>
      <div className="flex w-full justify-center px-4">
        <div className="flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-start md:justify-center">
          {data.map((cardData, index) => (
            <HowReserveCard
              cardData={cardData}
              cardIndex={index}
              listLength={data.length}
              module="insurance"
              key={cardData.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default InsuranceHowActive;
