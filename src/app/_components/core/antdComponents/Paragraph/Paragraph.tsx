import { EllipsisConfig } from "antd/es/typography/Base";
import Div from "../../extended/Div/Div";
import Paragraph from "antd/es/typography/Paragraph";

type ParagraphProps = {
  children: React.ReactNode;
  editable?: boolean | undefined;
  className?: string;
  code?: boolean | undefined;
  disabled?: boolean | undefined;
  ellipsis?: boolean | EllipsisConfig | undefined;
  mark?: boolean | undefined;
  strong?: boolean | undefined;
  onClick?: React.MouseEventHandler<HTMLElement> | undefined;
  italic?: boolean | undefined;
  underline?: boolean | undefined;
  keyboard?: boolean | undefined;
  deleteStyle?: boolean | undefined;
  isLoading?: boolean | undefined;
  type?: "secondary" | "success" | "warning" | "danger" | undefined;
  copyable?:
    | boolean
    | {
        text: string;
        onCopy: (event?: any) => void;
        icon: React.ReactNode;
        tooltips: false | [React.ReactNode, React.ReactNode];
        format: "text/plain" | "text/html";
      }
    | undefined;
};
const CustomParagraph = ({
  children,
  editable,
  code,
  disabled,
  ellipsis,
  mark,
  italic,
  onClick,
  type,
  copyable,
  strong,
  underline,
  keyboard,
  isLoading,
  className,
}: ParagraphProps) => {
  return (
    <Div loading={isLoading}>
      <Paragraph
        editable={editable}
        code={code}
        disabled={disabled}
        ellipsis={ellipsis}
        mark={mark}
        onClick={onClick}
        italic={italic}
        type={type}
        underline={underline}
        copyable={copyable}
        strong={strong}
        keyboard={keyboard}
        className={className}
      >
        {children}
      </Paragraph>
    </Div>
  );
};

export default CustomParagraph;
