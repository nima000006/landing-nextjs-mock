type ModuleType = "food" | "dorm" | "insurance" | "idCard";

export type BenefitCardProps = {
  cardNumber: number;
  title: string;
  description: string;
  module: ModuleType;
};

export type ModuleColorCreatorType = Record<
  ModuleType,
  { titleColor: string; numberBgIcon: React.JSX.Element }
>;
