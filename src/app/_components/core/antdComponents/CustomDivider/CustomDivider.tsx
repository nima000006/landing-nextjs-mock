import { Divider, GetProps } from "antd";
import { CSSProperties, ReactNode } from "react";
import "./_customDivider.css";

type CustomDividerProps = {
  text?: ReactNode;
  extraContent?: ReactNode;
  textOrientation?: "left" | "right" | "center";
  className?: string;
  rootClassName?: string;
  extraContentClassName?: string;
  orientationMargin?: string | number | undefined;
  dividerOrientation?: "horizontal" | "vertical";
  style?: CSSProperties;
  plain?: boolean;
  dashed?: boolean;
} & GetProps<typeof Divider>;

const CustomDivider = ({
  text,
  textOrientation = "left",
  className,
  rootClassName,
  orientationMargin,
  dividerOrientation = "horizontal",
  style,
  plain = true,
  dashed = false,
  extraContent,
  extraContentClassName,
  ...props
}: CustomDividerProps) => {
  // Map the new orientation prop correctly for antd v6
  const dividerProps: any = {
    orientation: textOrientation,
    className: `divider-main ${className}`,
    rootClassName,
    plain,
    dashed,
    style: {
      ...style,
      ...(dividerOrientation === "vertical" ? {} : {}),
    },
    ...(orientationMargin !== undefined && {
      styles: { content: { margin: orientationMargin } },
    }),
    ...props,
  };

  // In antd v6, the orientation prop now handles both text position and divider direction
  if (dividerOrientation === "vertical") {
    dividerProps.type = "vertical";
  }

  return (
    <div className="divider-container">
      <Divider {...dividerProps}>{text}</Divider>
      <div className={`extra-content-container ${extraContentClassName}`}>
        {extraContent}
      </div>
    </div>
  );
};

export default CustomDivider;
