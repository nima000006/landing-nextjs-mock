import { Collapse, CollapsePanelProps } from "antd";
import "./_customCollapse.css";

export interface CollapseType
  extends Omit<
    CollapsePanelProps,
    | "header" // alias of label
    | "prefixCls"
    | "panelKey" // alias of key
    | "isActive"
    | "accordion"
    | "openMotion"
    | "expandIcon"
  > {
  label?: CollapsePanelProps["header"];
  ref?: React.RefObject<HTMLDivElement>;
}
const CustomCollapse = ({ items }: { items?: CollapseType[] | undefined }) => {
  return (
    <div className="custom-carousel-container">
      <Collapse accordion bordered={false} defaultActiveKey={["1"]} items={items} />
    </div>
  );
};

export default CustomCollapse;
