import { SVGAttributes } from "react";
import BaseIcon from "@/app/_components/core/icons/base-icon";

export default function SvgIcon(props:SVGAttributes<SVGElement>) {
  return (
    <BaseIcon {...props}>
      <path d="M40 361.904C17.9086 361.904 0 343.996 0 321.904V40C0 17.9086 17.9086 0 40 0H73.1926C93.2202 0 109.368 17.172 124.991 29.7032C132.868 36.0213 142.868 39.8008 153.751 39.8008H1379.75C1390.63 39.8008 1400.64 36.0213 1408.51 29.7032C1424.13 17.172 1440.28 0 1460.31 0H1492C1514.09 0 1532 17.9086 1532 40V321.904C1532 343.996 1514.09 361.904 1492 361.904H40Z"/>
    </BaseIcon>
  );
}