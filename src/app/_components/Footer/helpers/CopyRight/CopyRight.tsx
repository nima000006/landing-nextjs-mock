import { useTranslations } from "next-intl";

const CopyRight = () => {
  const t = useTranslations();
  return (
    <div
      style={{
        borderRadius: "16px",
        maxWidth: "clamp(90%, 80%, 80%)",
      }}
      className="md: relative container mx-auto mt-4 mb-8"
    >
      <p className="text-center text-[10px] md:text-sm">{t("footer_copy_right_text")}</p>
    </div>
  );
};

export default CopyRight;
