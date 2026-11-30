import { useTranslations } from "next-intl";
import BenefitCard from "@/app/_components/_shared/BenefitCard/BenefitCard";

const InsuranceBenefits = () => {
  const t = useTranslations();

  const cartInfo = [
    {
      id: 1,
      count: 1,
      title: t("quick_and_easy_registration"),
      description: t(
        "the_registration_process_for_supplementary_health_insurance_is_online_so_you_can_activate_your_insurance_easily_and_in_the_shortest_possible_time"
      ),
    },
    {
      id: 2,
      count: 2,
      title: t("extensive_health_insurance_coverage"),
      description: t(
        "ability_to_pay_online_without_the_need_for_cash_and_view_reservation_history_for_better_management_of_student_expenses"
      ),
    },
    {
      id: 3,
      count: 3,
      title: t("reasonable_premiums_and_installments"),
      description: t(
        "with_installment_payments_and_appropriate_premiums_costs_are_manageable_you_can_benefit_from_the_services_without_financial_pressure"
      ),
    },
  ];

  return (
    <div className="mb-24 flex max-w-[80%] flex-col gap-4 md:mb-44 md:gap-5">
      <div className="flex flex-col gap-4 md:text-center">
        <div>
          <span className="lalezar text-base font-bold text-neutral-11 dark:text-neutral-50 md:text-4xl">
            {t("dont_worry_about_your_medical_expenses")}،
          </span>
          <span className="lalezar text-base font-bold text-polar-green-200 md:text-4xl">
            {t("we_have_you_covered")}
          </span>
        </div>
        <p className="lalezar text-xs font-normal text-neutral-10 dark:text-neutral-50 md:text-2xl md:font-bold">
          {t(
            "with_student_insurance_you_can_use_medical_pharmacy_laboratory_and_hospitalization_services_at_contracted_hospitals_without_worrying_about_high_costs_activate_your_insurance_now_and_benefit_from_comprehensive_medical_coverage"
          )}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
        {cartInfo.map((item) => (
          <BenefitCard
            key={item.id}
            title={item.title}
            description={item.description}
            cardNumber={item.count}
            module="insurance"
          />
        ))}
      </div>
    </div>
  );
};

export default InsuranceBenefits;
