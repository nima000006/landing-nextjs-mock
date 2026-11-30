"use client";
import { FC, Suspense, useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { IconGlobeHeader } from "@/app/_components/core/icons/icons";

type Locale = {
  value: string;
  title: string;
};

// Internal component that uses useSearchParams
const LanguageSwitcherContent: FC<{ locale: string }> = ({ locale }) => {
  const [isOptionsExpanded, setIsOptionsExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () =>
    setIsOptionsExpanded(false)
  );

  const options: Locale[] = [
    { value: "فارسی", title: "fa" },
    { value: "English", title: "en" },
    // { value: "Deutsche", title: "de" },
    // { value: "Français", title: "fr" },
    // { value: "Español", title: "es" },
    // { value: "Русский", title: "ru" },
    // { value: "日本語", title: "ja" },
  ];

  const constructUrl = () => {
    const params = searchParams.toString(); // Get current query parameters
    return `${pathname}?${params ? `${params}` : ""}`; // Preserve params and add lang if needed
  };

  return (
    <div
      className="flex items-center gap-1 transition-colors hover:text-primary"
      ref={ref}
    >
      <span className="relative">
        <p
          className="flex cursor-pointer gap-1"
          onClick={() => setIsOptionsExpanded(!isOptionsExpanded)}
          onBlur={() => setIsOptionsExpanded(false)}
        >
          <IconGlobeHeader className="text-base-25 dark:text-white" />
          <span className="text-base-25 dark:text-white">{locale}</span>
        </p>
        {/* // Todo[saman]: antd version */}

        {isOptionsExpanded && (
          <span className="absolute top-1/2 z-10 mt-2 flex w-max flex-col gap-2 rounded-lg bg-bg-1 p-4 text-text-50 shadow-md backdrop-blur-sm">
            {options.map((lang) => {
              return (
                <Link
                  key={lang.title}
                  href={constructUrl()}
                  locale={lang.title}
                  // href={`/${lang.title}/${urlSegments.join("/")}`}
                  className={`${
                    locale === lang.title
                      ? "rounded-md bg-primary px-4 py-1 text-center text-white"
                      : "text-center text-text-50"
                  }`}
                >
                  <button
                    lang={lang.title}
                    onMouseDown={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {lang.value}
                  </button>
                </Link>
              );
            })}
          </span>
        )}
      </span>
    </div>
  );
};

// Wrapper component with Suspense boundary
const LanguageSwitcher: FC<{ locale: string }> = ({ locale }) => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center gap-1">
          <IconGlobeHeader className="text-base-25 dark:text-white" />
          <span className="text-base-25 dark:text-white">{locale}</span>
        </div>
      }
    >
      <LanguageSwitcherContent locale={locale} />
    </Suspense>
  );
};

export default LanguageSwitcher;
