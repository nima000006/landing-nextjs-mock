"use client";
import { menuItems } from "./menuItems";
import { useTranslations } from "next-intl";
import { SlArrowDown } from "react-icons/sl";
import { Link, usePathname } from "@/i18n/navigation";
import TailwindDropdown from "@/app/_components/core/TailwindDropdown/TailwindDropdown";
import "./_navigationLinks.css";

const NavigationLinks = ({ locale }: { locale: string }) => {
  const t = useTranslations("");
  const pathName = usePathname();

  const handleHashClick = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", hash);
  };

  return (
    <div className="navigation-links-container hidden items-center gap-4 md:flex">
      {menuItems?.map((item) => {
        const isActive = pathName === item?.href;
        const isHashLink = item.href.startsWith("#");

        if ("children" in item) {
          return (
            <TailwindDropdown
              items={
                item.children?.map((c) => ({
                  label: (
                    <Link
                      lang={locale}
                      href={c?.href}
                      key={c?.href}
                      target={c?.target ?? "_self"}
                      className={`!text-text-100 hover:text-primary dark:text-text-50 dark:hover:text-primary flex transition-colors ${isActive && "!text-primary-700 dark:!text-primary-700"}`}
                    >
                      {t(c?.title)}
                    </Link>
                  ),
                  key: c?.href,
                })) || []
              }
              key={item.title}
            >
              <div className="dropdown-trigger-text text-text-100 hover:text-primary dark:text-text-50 dark:hover:text-primary flex items-center gap-2 transition-colors">
                <span>{t(item.title)}</span>
                <SlArrowDown size={13} />
              </div>
            </TailwindDropdown>
          );
        }

        if (isHashLink) {
          const anchorTagElement = (
            <a
              href={item.href}
              onClick={handleHashClick(item.href)}
              className="dropdown-trigger-text !text-text-100 hover:text-primary dark:text-text-50 dark:hover:text-primary transition-colors"
            >
              {t(item.title)}
            </a>
          );
          return <span key={item.href}>{anchorTagElement}</span>;
        }

        return (
          <Link
            lang={locale}
            href={item?.href}
            key={item?.href}
            className={`dropdown-trigger-text !text-text-100 hover:text-primary dark:text-text-50 dark:hover:text-primary transition-colors ${isActive && "!text-primary-700 dark:!text-primary-700"}`}
          >
            {t(item?.title)}
          </Link>
        );
      })}
    </div>
  );
};

export default NavigationLinks;
