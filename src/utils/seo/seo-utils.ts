import { Metadata } from "next";

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
  openGraph?: {
    title?: string;
    description?: string;
    type?: "website" | "article" | "book" | "profile";
    locale?: string;
    siteName?: string;
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
  };
  twitter?: {
    card?: "summary" | "summary_large_image" | "app" | "player";
    title?: string;
    description?: string;
    images?: string[];
    creator?: string;
    site?: string;
  };
  alternates?: {
    canonical?: string;
    languages?: Record<string, string>;
  };
}

/**
 * Generate metadata for a page with best SEO practices
 */
export function generatePageMetadata(config: SEOConfig): Metadata {
  const metadata: Metadata = {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    robots: {
      index: !config.noindex,
      follow: !config.nofollow,
      googleBot: {
        index: !config.noindex,
        follow: !config.nofollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };

  // OpenGraph metadata
  if (config.openGraph) {
    metadata.openGraph = {
      title: config.openGraph.title || config.title,
      description: config.openGraph.description || config.description,
      type: config.openGraph.type || "website",
      locale: config.openGraph.locale,
      siteName: config.openGraph.siteName,
      images: config.openGraph.images,
    };
  }

  // Twitter metadata
  if (config.twitter) {
    metadata.twitter = {
      card: config.twitter.card || "summary_large_image",
      title: config.twitter.title || config.title,
      description: config.twitter.description || config.description,
      images: config.twitter.images,
      creator: config.twitter.creator,
      site: config.twitter.site,
    };
  }

  // Alternates
  if (config.alternates) {
    metadata.alternates = config.alternates;
  }

  return metadata;
}

/**
 * Generate structured data (JSON-LD) for organization
 */
export function generateOrganizationSchema(
  name: string,
  url: string,
  logo: string,
  description: string,
  socialLinks?: string[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    logo: {
      "@type": "ImageObject",
      url: logo,
    },
    description,
    ...(socialLinks && { sameAs: socialLinks }),
  };
}

/**
 * Generate structured data (JSON-LD) for website
 */
export function generateWebsiteSchema(name: string, url: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    description,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Generate structured data (JSON-LD) for breadcrumbs
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate structured data (JSON-LD) for FAQ page
 */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate structured data (JSON-LD) for educational organization
 */
export function generateEducationalOrganizationSchema(
  name: string,
  url: string,
  description: string,
  logo: string,
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  }
) {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name,
    url,
    description,
    logo: {
      "@type": "ImageObject",
      url: logo,
    },
    ...(address && { address }),
  };
}

/**
 * Generate canonical URL
 */
export function generateCanonicalUrl(
  baseUrl: string,
  pathname: string,
  locale?: string
): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return locale ? `${baseUrl}/${locale}${path}` : `${baseUrl}${path}`;
}

/**
 * Generate alternate language URLs
 */
export function generateAlternateLanguages(
  baseUrl: string,
  pathname: string,
  locales: readonly string[] | string[]
): Record<string, string> {
  const alternates: Record<string, string> = {};

  locales.forEach((locale) => {
    const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
    alternates[locale] = `${baseUrl}/${locale}${path}`;
  });

  return alternates;
} /**
 * Generate meta tags for social sharing
 */
export function generateSocialMetaTags(
  title: string,
  description: string,
  imageUrl: string,
  url: string,
  locale: string = "fa_IR"
) {
  return {
    openGraph: {
      title,
      description,
      url,
      siteName: "Daneshjouyar",
      locale,
      type: "website" as const,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [imageUrl],
    },
  };
}
