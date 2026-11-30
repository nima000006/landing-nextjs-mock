import { JSX } from "react";

type ModuleType = "insurance" | "food" | "dorm" | "idCard";

export type HowReserveCardProps = {
  cardData: {
    id: number;
    icon: JSX.Element;
    title: string;
    desc: string;
  };
  cardIndex: number;
  listLength: number;
  module: ModuleType;
};

export type ReserveModuleColorCreatorType = Record<
  ModuleType,
  {
    bg: string;
    border: string;
    text: string;
  }
>;
