import { useTranslations } from "next-intl";
import Image from "next/image";
import { PiIdentificationCard, PiReceipt, PiSignIn } from "react-icons/pi";
import HowReserveCard from "@/app/_components/_shared/HowReserveCard/HowReserveCard";

const IdCardHowActive = () => {
  const t = useTranslations();

  const data = [
    {
      id: 1,
      icon: <PiSignIn size={32} />,
      title: "login_and_select_the_digital_identity_card_section",
      desc: "login_and_select_the_digital_identity_card_section_desc",
    },
    {
      id: 2,
      icon: <PiIdentificationCard size={32} />,
      title: "card_issuance_request",
      desc: "card_issuance_request_desc",
    },
    {
      id: 3,
      icon: <PiReceipt size={32} />,
      title: "paying_and_receiving_cards",
      desc: "paying_and_receiving_cards_desc",
    },
  ];

  return (
    <div className="mb-24 flex w-full flex-col gap-5">
      <div className="relative">
        <Image
          src="/images/id-card/howArrow.png"
          width={606}
          height={248}
          alt="Arrow visual"
          className="h-[124px] w-[304px] transition-transform md:h-[174px] md:w-[427px] xl:h-[248px] xl:w-[606px] ltr:rotate-180"
        />
        <div className="absolute top-3 flex flex-col gap-1 ps-3 md:top-0 md:gap-4 md:ps-0 xl:top-8 xl:gap-6 xl:ps-8 ltr:md:ps-3">
          <span className="lalezar text-2xl font-black text-neutral-50 md:text-[48px] xl:text-[68px]">
            {t("how")}
          </span>
          <span className="lalezar max-w-[250px] text-2xl font-black text-neutral-50 md:max-w-[430px] md:text-[34px] xl:max-w-[500px] ltr:text-2xl ltr:md:text-[38px]">
            {t("how_id_card_reserve")}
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
              module="idCard"
              key={cardData.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IdCardHowActive;
