import { CollapseType } from "../../core/antdComponents/CustomCollapse/CustomCollapse";

export type FrequentlyAskQuestionsProps = {
  list: CollapseType[];
  module: "4" | "5" | "3" | "1" | "2" | "7";
  loading?: boolean;
};
