import { useTranslations } from "next-intl";
import BenefitCard from "@/app/_components/_shared/BenefitCard/BenefitCard";

const IdCardBenefits = () => {
  const t = useTranslations();
  const cartInfo = [
    {
      id: 1,
      count: 1,
      title: t("dedicated_bank_account"),
      description: t("dedicated_bank_account_sub_title"),
    },
    {
      id: 2,
      count: 2,
      title: t("special_discounts_on_purchases"),
      description: t("special_discounts_on_purchases_sub_title"),
    },
    {
      id: 3,
      count: 3,
      title: t("access_to_dedicated_student_loans"),
      description: t("access_to_dedicated_student_loans_sub_title"),
    },
  ];

  return (
    <div className="mb-24 flex max-w-[80%] flex-col gap-[60px]">
      <div className="flex justify-center">
        <div className="flex flex-col items-center gap-3 text-center md:gap-4">
          <p className="text-right text-base font-bold leading-relaxed sm:text-base sm:leading-loose md:text-4xl">
            {t("identity_digital_card")}
            <span className="font-bold text-primary-7">{t("your_all_purpose_card")}</span>
          </p>
          <p className="lalezar w-full max-w-2xl px-4 text-xs font-normal leading-relaxed dark:text-neutral-50 md:text-2xl">
            {t("sub_desc_id_card")}
          </p>
        </div>
      </div>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
        {cartInfo.map((item) => (
          <BenefitCard
            key={item.id}
            title={item.title}
            description={item.description}
            cardNumber={item.count}
            module="idCard"
          />
        ))}
      </div>
    </div>
  );
};

export default IdCardBenefits;
