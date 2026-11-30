import { Metadata } from "next";
import { siteConfig, getPageConfig } from "@/configs/seo.config";
import {
  generatePageMetadata,
  generateCanonicalUrl,
  generateAlternateLanguages,
  generateSocialMetaTags,
} from "@/utils/seo/seo-utils";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const pageConfig = getPageConfig("services", locale as "fa" | "en");

  const canonical = generateCanonicalUrl(siteConfig.domain, "/our-services", locale);
  const alternates = generateAlternateLanguages(
    siteConfig.domain,
    "/our-services",
    siteConfig.locales
  );

  const socialMeta = generateSocialMetaTags(
    pageConfig.title,
    pageConfig.description,
    `${siteConfig.domain}${siteConfig.ogImage}`,
    canonical,
    locale === "fa" ? "fa_IR" : "en_US"
  );

  return generatePageMetadata({
    title: pageConfig.title,
    description: pageConfig.description,
    keywords: pageConfig.keywords,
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

const OurServicesPage = () => {
  return notFound();
  return <div>OurServices Page</div>;
};

export default OurServicesPage;
