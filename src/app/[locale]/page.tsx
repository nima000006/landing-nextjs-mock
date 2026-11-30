import { Metadata } from "next";
import LandingBranches from "../_components/pageComponents/Home/Branches/LandingBranches";
import LandingDigitalIdentityCard from "../_components/pageComponents/Home/DigitalIdentityCard/LandingDigitalIdentityCard";
import DoYouKnow from "../_components/pageComponents/Home/DoYouKnow/DoYouKnow";
import LandingFrequentlyQuestions from "../_components/pageComponents/Home/FrequentlyQuestions/LandingFrequentlyQuestions";
import LandingHero from "../_components/pageComponents/Home/Hero/LandingHero";
import LetsGo from "../_components/pageComponents/Home/LetsGo/LetsGo";
import LandingServices from "../_components/pageComponents/Home/Services/LandingServices";
import WhyDaneshjoyar from "../_components/pageComponents/Home/WhyDaneshjoyar/WhyDaneshjoyar";
import YouAreOneOfOurStudents from "../_components/pageComponents/Home/YouAreOneOfOurStudents/YouAreOneOfOurStudents";
import { siteConfig, getPageConfig } from "@/configs/seo.config";
import {
  generatePageMetadata,
  generateCanonicalUrl,
  generateAlternateLanguages,
  generateSocialMetaTags,
  generateOrganizationSchema,
  generateWebsiteSchema,
} from "@/utils/seo/seo-utils";
import { getMobileVersionInfo, selectAndroidAppDownloadUrl } from "@/services/mobile-version-service";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const pageConfig = getPageConfig("home", locale as "fa" | "en");

  // Fallback to default metadata if pageConfig is undefined
  if (!pageConfig) {
    const safeLocale = locale === "fa" || locale === "en" ? locale : "fa";
    const defaultMeta = {
      title: safeLocale === "fa" ? siteConfig.nameFa : siteConfig.nameEn,
      description: siteConfig.description[safeLocale],
      keywords: siteConfig.keywords[safeLocale],
    };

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
      safeLocale === "fa" ? "fa_IR" : "en_US"
    );

    return generatePageMetadata({
      title: defaultMeta.title,
      description: defaultMeta.description,
      keywords: defaultMeta.keywords,
      openGraph: {
        ...socialMeta.openGraph,
        locale: safeLocale === "fa" ? "fa_IR" : "en_US",
      },
      twitter: socialMeta.twitter,
      alternates,
    });
  }

  const canonical = generateCanonicalUrl(siteConfig.domain, "", locale);
  const alternates = generateAlternateLanguages(
    siteConfig.domain,
    "",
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

export default async function Home({ params }: PageProps) {
  const { locale } = await params;

  // Generate structured data for home page
  const organizationSchema = generateOrganizationSchema(
    siteConfig.name,
    siteConfig.domain,
    `${siteConfig.domain}${siteConfig.logo}`,
    siteConfig.description[locale as "fa" | "en"],
    [siteConfig.socialMedia.instagram, siteConfig.socialMedia.telegram]
  );

  const websiteSchema = generateWebsiteSchema(
    siteConfig.name,
    siteConfig.domain,
    siteConfig.description[locale as "fa" | "en"]
  );

    const versionInfo = await getMobileVersionInfo(locale);
    const androidUrl = selectAndroidAppDownloadUrl(versionInfo);
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <section className="flex flex-col items-center justify-center overflow-x-hidden">
        <LandingHero />
        <LandingServices />
        <WhyDaneshjoyar />
        <LetsGo />
        <DoYouKnow />
        <LandingDigitalIdentityCard androidUrl={androidUrl} />
        <YouAreOneOfOurStudents />
        <LandingBranches />
        <LandingFrequentlyQuestions />
      </section>
    </>
  );
}
