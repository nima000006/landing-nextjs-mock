type ModuleType = "food" | "insurance" | "dorm" | "idCard";

export type EducationalVideoProps = {
  desktopBgImg: string;
  mobileBgImg: string;
  upCurveImg: string;
  description: string;
  module: ModuleType;
  videoLink: string;
  openInNewTab?: boolean;
};

export type ModuleColorCreatorType = Record<
  ModuleType,
  { border: string; iconColor: string }
>;
