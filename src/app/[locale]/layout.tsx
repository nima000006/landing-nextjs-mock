import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { RootLayoutProps } from "@/types/common";
import BaseLayout from "../_components/BaseLayout/BaseLayout";
import { hasLocale } from "next-intl";
import { siteConfig, getDefaultMetadata } from "@/configs/seo.config";
import {
  generatePageMetadata,
  generateCanonicalUrl,
  generateAlternateLanguages,
  generateSocialMetaTags,
} from "@/utils/seo/seo-utils";

export async function generateMetadata({ params }: RootLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const defaultMeta = getDefaultMetadata(locale as "fa" | "en");

  const canonical = generateCanonicalUrl(siteConfig.domain, "", locale);
  const alternates = generateAlternateLanguages(
    siteConfig.domain,
    "",
    siteConfig.locales
  );

  const socialMeta = generateSocialMetaTags(
    defaultMeta.title,
    defaultMeta.description,
    `${siteConfig.domain}${siteConfig.ogImage}`,
    canonical,
    locale === "fa" ? "fa_IR" : "en_US"
  );

  return generatePageMetadata({
    title: defaultMeta.title,
    description: defaultMeta.description,
    keywords: defaultMeta.keywords,
    openGraph: {
      ...socialMeta.openGraph,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: siteConfig.name,
      type: "website",
    },
    twitter: {
      ...socialMeta.twitter,
      site: siteConfig.socialMedia.twitter,
    },
    alternates: {
      canonical,
      languages: alternates,
    },
  });
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  //Enable static rendering
  setRequestLocale(locale);

  return <BaseLayout locale={locale}>{children}</BaseLayout>;
}
