"use client";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { useTheme } from "next-themes";
import { Link, usePathname } from "@/i18n/navigation";
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { getTextPosition } from "@/utils/global/common";
import { IconHamburgerMenu } from "@/app/_components/core/icons/icons";
import HeaderLogo from "../HeaderLogo/HeaderLogo";
import CustomDrawer from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawer";
import CustomDrawerHeader from "@/app/_components/core/antdComponents/CustomDrawer/CustomDrawerHeader/CustomDrawerHeader";
// import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
// import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";
import { menuItems } from "../NavigationLinks/menuItems";
import CustomDropdown from "@/app/_components/core/antdComponents/CustomDropdown/CustomDropdown";
import "./_mobileHeader.css";

const MobileHeader = ({ locale }: { locale: string }) => {
  const pathName = usePathname();
  const t = useTranslations("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const defaultPosition = getTextPosition(locale);
  const { resolvedTheme } = useTheme();
  const closeDrawerHandler = () => {
    setIsDrawerOpen(false);
  };
  const isDark = resolvedTheme === "dark";

  return (
    <>
      <CustomDrawer
        open={isDrawerOpen}
        onClose={closeDrawerHandler}
        placement={defaultPosition ?? "right"}
        className={isDark ? "mobile-nav-container-dark" : "mobile-nav-container-light"}
        size="default"
      >
        <div>
          <CustomDrawerHeader
            closeDrawerHandler={closeDrawerHandler}
            hasLeftSide
            leftSideContent={<HeaderLogo />}
          />
          {/* <div className="flex items-center justify-between">
            <LanguageSwitcher locale={locale} />
            <span>
              <ThemeSwitcher />
            </span>
          </div> */}
          <div>
            {/* MENU ITEMS */}
            <div className="flex flex-col py-8">
              {menuItems?.map((item) => {
                const isActive = pathName === item?.href;
                const links =
                  "children" in item ? (
                    <CustomDropdown
                      items={{
                        items: item.children?.map((c) => {
                          return {
                            label: (
                              <Link
                                lang={locale}
                                href={c?.href}
                                key={c?.href}
                                target={c?.target || "_self"}
                                onClick={closeDrawerHandler}
                                className={`text-text-50 hover:text-primary dark:text-text-50 dark:hover:text-primary flex transition-colors`}
                              >
                                {t(c?.title)}
                              </Link>
                            ),
                            key: c?.href,
                          };
                        }),
                      }}
                      trigger={["click"]}
                    >
                      <div className="flex items-center justify-between gap-2 p-4">
                        <span>{t(item.title)}</span>
                        <SlArrowLeft size={16} className="ltr:hidden" />
                        <SlArrowRight size={16} className="rtl:hidden" />
                      </div>
                    </CustomDropdown>
                  ) : (
                    <Link
                      key={item?.href}
                      href={item?.href}
                      className={`text-text-100! hover:text-primary dark:text-text-50 dark:hover:text-primary p-4 transition-colors ${isActive ? "!bg-primary-500 !rounded-lg !text-neutral-50 dark:!text-neutral-50" : ""}`}
                      onClick={closeDrawerHandler}
                    >
                      <span>{t(item?.title)}</span>
                    </Link>
                  );
                return links;
              })}
            </div>
          </div>
        </div>
      </CustomDrawer>
      <span
        className="flex items-center justify-center md:hidden"
        onClick={() => setIsDrawerOpen(true)}
      >
        <IconHamburgerMenu
          className="text-base-25 cursor-pointer text-4xl dark:text-white"
          fill="var(--text-50)"
          stroke="0"
        />
      </span>
    </>
  );
};
export default MobileHeader;
