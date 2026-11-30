import { Empty } from "antd";
import "./_customEmpty.css";
import { useTranslations } from "next-intl";
import Div from "../../extended/Div/Div";

type CustomEmptyProps = {
  loading?: boolean;
  description: React.ReactNode;
};

const CustomEmpty = ({ loading }: CustomEmptyProps) => {
  const t = useTranslations();
  return (
    <Div loading={loading}>
      <Empty className="empty-container" description={t("no_data")} />
    </Div>
  );
};

export default CustomEmpty;
