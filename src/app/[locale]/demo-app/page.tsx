import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function DemoApp() {
  const t = await getTranslations();
  return (
    <section className="mx-auto my-16 flex max-w-3xl flex-col gap-6 px-6">
      <h1 className="text-3xl font-bold">{t("demo_app_heading")}</h1>
      <p>{t("demo_app_explanation")}</p>
      <ul className="flex flex-wrap gap-4">
        <li><Link className="underline" href="/our-services/dorm">{t("dormitory")}</Link></li>
        <li><Link className="underline" href="/our-services/food">{t("self")}</Link></li>
        <li><Link className="underline" href="/#faq">{t("faq")}</Link></li>
      </ul>
    </section>
  );
}
