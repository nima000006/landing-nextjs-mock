"use client";

import HeaderLogo from "@/app/_components/Header/helpers/HeaderLogo/HeaderLogo";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import React from "react";

const FooterMain = () => {
  const t = useTranslations();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const bgGradientClass = isHome
    ? "bg-gradient-to-r from-[#2A3AF0] to-[#11149F]"
    : "bg-[#f0f0f0]";

  const textColorClass = isHome ? "!text-neutral-50" : "!text-neutral-13";
  const dividerClass = isHome ? "bg-neutral-50" : "bg-neutral-11";

  return (
    <div
      style={{
        borderRadius: "16px",
        maxWidth: "clamp(90%, 80%, 80%)",
      }}
      className={`relative container mx-auto flex justify-center ${bgGradientClass}`}
    >
      {/* MAIN CONTENT */}
      <div className="h-full w-full p-5 sm:p-7">
        <div className="flex flex-col gap-2">
          <HeaderLogo fillColor={isHome ? "#fff" : "#1C1C1C"} />

          {/*
            Top-level layout: single column until there is genuinely enough
            room for "links" + "description" to sit side by side (lg+).
            Using grid instead of flex means the two regions never fight
            each other for width - each track shrinks/grows on its own.
          */}
          <div className="my-4 grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] xl:mx-16">
            {/* LINKS SECTION */}
            <div className="order-2 grid grid-cols-1 gap-8 sm:grid-cols-1 md:grid-cols-2 lg:order-1">
              {/* OUR SERVICES */}
              <div className="relative flex min-w-0 flex-col gap-3">
                <div className="flex items-center justify-center py-2">
                  <div className={`mx-2 h-px flex-1 ${dividerClass}`}></div>
                  <h3
                    className={`px-2 text-sm font-normal whitespace-nowrap ${textColorClass}`}
                  >
                    {t("our_services")}
                  </h3>
                  <div className={`mx-2 h-px flex-1 ${dividerClass}`}></div>
                </div>
                <ul className="flex flex-col gap-3 text-sm">
                  <li>
                    <Link
                      href="/our-services/dorm"
                      className={`text-sm ${textColorClass}`}
                    >
                      {t("dorm")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/our-services/food"
                      className={`text-sm ${textColorClass}`}
                    >
                      {t("self")}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* QUICK ACCESS */}
              <div className="relative flex min-w-0 flex-col gap-3">
                <div className="flex items-center justify-center py-2">
                  <div className={`mx-2 h-px flex-1 ${dividerClass}`}></div>
                  <h3
                    className={`px-2 text-sm font-normal whitespace-nowrap ${textColorClass}`}
                  >
                    {t("quick_access")}
                  </h3>
                  <div className={`mx-2 h-px flex-1 ${dividerClass}`}></div>
                </div>
                <ul className="flex flex-col gap-3 text-sm">
                  <li>
                    <Link href="/#faq" className={`text-sm ${textColorClass}`}>
                      {t("frequently_asked_questions")}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* CONTACT US */}
              {process.env.NEXT_PUBLIC_API_URL && <div className="relative flex min-w-0 flex-col gap-3">
                <div className="flex items-center justify-center py-2">
                  <div className={`mx-2 h-px flex-1 ${dividerClass}`}></div>
                  <h3
                    className={`px-2 text-sm font-normal whitespace-nowrap ${textColorClass}`}
                  >
                    ارتباط با ما
                  </h3>
                  <div className={`mx-2 h-px flex-1 ${dividerClass}`}></div>
                </div>
                <ul className="flex flex-col gap-3 text-sm">
                  <li>
                    <a
                      className={`text-sm wrap-break-word ${textColorClass}`}
                      href="tel:+۱۰۰۰۲۰۰۰۱۰۰۲۴۶"
                    >
                      شماره پیامک : ۱۰۰۰۲۰۰۰۱۰۰۲۴۶
                    </a>
                  </li>
                  <li>
                    <a
                      className={`text-sm ${textColorClass}`}
                      href="mailto:support@uni.kouleh.com"
                    >
                      ایمیل : support@uni.kouleh.com
                    </a>
                  </li>
                </ul>
              </div>}
            </div>

            {/* DESCRIPTION SECTION */}
            <div
              className={`order-1 min-w-0 border-dashed lg:order-2 ltr:pl-0 ltr:lg:border-l ltr:lg:pl-6 rtl:pr-0 rtl:lg:border-r rtl:lg:pr-6 ${
                isHome ? "lg:border-neutral-50" : "lg:border-neutral-11"
              }`}
            >
              <p className={`text-base ${textColorClass}`}>{t("footer_description")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterMain;
