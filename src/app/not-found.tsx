import { routing } from "@/i18n/routing";
import BaseLayout from "./_components/BaseLayout/BaseLayout";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

// This page renders when a route like `/unknown.txt` is requested.
// In this case, the layout at `app/[locale]/layout.tsx` receives
// an invalid value as the `[locale]` param and calls `notFound()`.

export default async function GlobalNotFound() {
  const t = await getTranslations({ locale: routing.defaultLocale });

  return (
    <BaseLayout locale={routing.defaultLocale}>
      <div className="flex min-h-screen w-full items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          {/* Animated 404 illustration */}
          <div className="relative mb-8">
            <div className="text-primary-500 dark:text-primary-400 text-[150px] leading-none font-bold opacity-20 md:text-[200px]">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="from-primary-400 to-primary-600 dark:from-primary-500 dark:to-primary-700 h-32 w-32 animate-pulse rounded-full bg-gradient-to-br opacity-20 md:h-40 md:w-40"></div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-text-50 dark:text-text-50 mb-4 text-3xl font-bold md:text-5xl">
            {t("not_found_title")}
          </h1>

          {/* Subtitle */}
          <p className="text-text-300 dark:text-text-300 mb-6 text-xl md:text-2xl">
            {t("not_found_subtitle")}
          </p>

          {/* Description */}
          <p className="text-text-400 dark:text-text-400 mx-auto mb-8 max-w-xl text-base md:text-lg">
            {t("not_found_description")}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="bg-primary-500 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-700 transform rounded-lg px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              {t("go_to_home")}
            </Link>
            {/* <Link
              href="/"
              className="transform rounded-lg border-2 border-primary-500 bg-transparent px-8 py-3 font-semibold text-primary-500 transition-all duration-300 hover:scale-105 hover:bg-primary-50 dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-950"
            >
              {t("explore_services")}
            </Link> */}
          </div>

          {/* Decorative elements */}
          <div className="mt-16 flex justify-center rtl:space-x-reverse">
            <div
              className="bg-primary-400 dark:bg-primary-500 h-3 w-3 animate-bounce rounded-full"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="bg-primary-500 dark:bg-primary-600 h-3 w-3 animate-bounce rounded-full"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="bg-primary-600 dark:bg-primary-700 h-3 w-3 animate-bounce rounded-full"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
