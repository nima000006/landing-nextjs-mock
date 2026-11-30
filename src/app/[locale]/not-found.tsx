import Link from "next/link";
import { useTranslations } from "next-intl";

// This component renders when a route within a valid locale doesn't exist
// For example: /en/unknown-page or /fa/some-page

export default function LocaleNotFound() {
  const t = useTranslations();

  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        {/* Animated 404 illustration */}
        <div className="relative mb-8">
          <div className="text-[150px] font-bold leading-none text-primary-500 opacity-20 dark:text-primary-400 md:text-[200px]">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-32 w-32 animate-pulse rounded-full bg-gradient-to-br from-primary-400 to-primary-600 opacity-20 dark:from-primary-500 dark:to-primary-700 md:h-40 md:w-40"></div>
          </div>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-3xl font-bold text-text-50 dark:text-text-50 md:text-5xl">
          {t("not_found_title")}
        </h1>

        {/* Subtitle */}
        <p className="mb-6 text-xl text-text-300 dark:text-text-300 md:text-2xl">
          {t("not_found_subtitle")}
        </p>

        {/* Description */}
        <p className="mx-auto mb-8 max-w-xl text-base text-text-400 dark:text-text-400 md:text-lg">
          {t("not_found_description")}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="transform rounded-lg bg-primary-500 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary-600 hover:shadow-xl dark:bg-primary-600 dark:hover:bg-primary-700"
          >
            {t("go_to_home")}
          </Link>
          {/* <Link
            href="/our-services"
            className="transform rounded-lg border-2 border-primary-500 bg-transparent px-8 py-3 font-semibold text-primary-500 transition-all duration-300 hover:scale-105 hover:bg-primary-50 dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-950"
          >
            {t("explore_services")}
          </Link> */}
        </div>

        {/* Decorative elements */}
        <div className="mt-16 flex justify-center space-x-2 rtl:space-x-reverse">
          <div
            className="h-3 w-3 animate-bounce rounded-full bg-primary-400 dark:bg-primary-500"
            style={{ animationDelay: "0ms" }}
          ></div>
          <div
            className="h-3 w-3 animate-bounce rounded-full bg-primary-500 dark:bg-primary-600"
            style={{ animationDelay: "150ms" }}
          ></div>
          <div
            className="h-3 w-3 animate-bounce rounded-full bg-primary-600 dark:bg-primary-700"
            style={{ animationDelay: "300ms" }}
          ></div>
        </div>
      </div>
    </div>
  );
}
