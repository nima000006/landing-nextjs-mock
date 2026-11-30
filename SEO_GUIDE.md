# SEO Implementation Guide

This project implements comprehensive SEO best practices for Next.js 15 with internationalization (i18n) support.

## 📁 Project Structure

```
src/
├── configs/
│   └── seo.config.ts          # Centralized SEO configuration
├── utils/
│   └── seo/
│       └── seo-utils.ts       # SEO utility functions
├── components/
│   └── seo/
│       └── SEOWrapper.tsx     # Reusable SEO components
└── app/
    ├── layout.tsx             # Root layout with base metadata
    ├── robots.ts              # Robots.txt configuration
    ├── sitemap.ts             # Dynamic sitemap generation
    └── [locale]/
        ├── layout.tsx         # Locale layout with i18n metadata
        └── */page.tsx         # Individual pages with metadata
```

## 🚀 Features Implemented

### 1. **Metadata Management**

- ✅ Dynamic page titles with template
- ✅ Meta descriptions for all pages
- ✅ Keywords optimization
- ✅ Canonical URLs
- ✅ Alternate language URLs (hreflang)
- ✅ OpenGraph metadata for social sharing
- ✅ Twitter Card metadata
- ✅ Viewport and theme color configuration

### 2. **Structured Data (JSON-LD)**

- ✅ Organization schema
- ✅ Website schema
- ✅ Breadcrumb schema
- ✅ FAQ schema
- ✅ Educational Organization schema

### 3. **Technical SEO**

- ✅ Robots.txt configuration
- ✅ Dynamic sitemap with i18n support
- ✅ Security headers
- ✅ Performance optimizations
- ✅ Image optimization settings

### 4. **Internationalization (i18n)**

- ✅ Multi-language metadata (Farsi & English)
- ✅ Locale-specific OpenGraph tags
- ✅ Hreflang alternate links
- ✅ Language-specific structured data

## 📝 How to Use

### Adding SEO to a New Page

1. **Import required utilities:**

```typescript
import { Metadata } from "next";
import { siteConfig, getPageConfig } from "@/configs/seo.config";
import {
  generatePageMetadata,
  generateCanonicalUrl,
  generateAlternateLanguages,
  generateSocialMetaTags,
} from "@/utils/seo/seo-utils";
```

2. **Implement generateMetadata:**

```typescript
interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const pageConfig = getPageConfig("home", locale as "fa" | "en");

  const canonical = generateCanonicalUrl(siteConfig.domain, "/", locale);
  const alternates = generateAlternateLanguages(
    siteConfig.domain,
    "/",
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
```

3. **Add structured data (optional):**

```typescript
export default async function Page({ params }: PageProps) {
  const { locale } = await params;

  const schema = generateOrganizationSchema(
    siteConfig.name,
    siteConfig.domain,
    `${siteConfig.domain}${siteConfig.logo}`,
    siteConfig.description[locale as "fa" | "en"]
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Your page content */}
    </>
  );
}
```

### Adding New Page Configuration

Add your page config to `src/configs/seo.config.ts`:

```typescript
export const pagesConfig = {
  yourPage: {
    en: {
      title: "Your Page Title - Daneshjouyar",
      description: "Your page description in English",
      keywords: ["keyword1", "keyword2"],
    },
    fa: {
      title: "عنوان صفحه شما - دانشجویار",
      description: "توضیحات صفحه شما به فارسی",
      keywords: ["کلیدواژه۱", "کلیدواژه۲"],
    },
  },
};
```

## 🔧 Configuration

### Update Site Information

Edit `src/configs/seo.config.ts` to update:

- Domain URL
- Social media links
- Contact information
- Default images
- Keywords

### Update Sitemap Routes

Edit `src/app/sitemap.ts` to add/remove routes:

```typescript
const routes = [
  "",
  "/about",
  "/contact",
  "/faq",
  "/our-services",
  "/your-new-route", // Add new route here
];
```

## 🎯 SEO Best Practices Implemented

1. **Title Tags**: Unique, descriptive titles under 60 characters
2. **Meta Descriptions**: Compelling descriptions under 160 characters
3. **Structured Data**: Rich snippets for better search appearance
4. **Mobile Optimization**: Responsive viewport settings
5. **Performance**: Image optimization and compression enabled
6. **Security**: Security headers configured
7. **Accessibility**: Proper semantic HTML structure
8. **Internationalization**: Complete i18n support with hreflang

## 🔍 Testing Your SEO

### Tools to Test:

1. **Google Search Console**: Submit sitemap and monitor indexing
2. **Rich Results Test**: https://search.google.com/test/rich-results
3. **Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly
4. **PageSpeed Insights**: https://pagespeed.web.dev/
5. **Structured Data Testing Tool**: https://validator.schema.org/

### Local Testing:

```bash
# Build the project
npm run build

# Check sitemap
curl http://localhost:3000/sitemap.xml

# Check robots.txt
curl http://localhost:3000/robots.txt
```

## 📊 Schema Types Available

- `generateOrganizationSchema()` - For organization/company info
- `generateWebsiteSchema()` - For website metadata
- `generateBreadcrumbSchema()` - For navigation breadcrumbs
- `generateFAQSchema()` - For FAQ pages
- `generateEducationalOrganizationSchema()` - For educational institutions

## 🌐 Multilingual SEO

The implementation supports:

- Farsi (fa) as default locale
- English (en) as alternate locale
- Automatic hreflang tags
- Language-specific metadata
- Locale-specific structured data

## 📱 Social Media Optimization

Configured for optimal sharing on:

- Facebook (OpenGraph)
- Twitter (Twitter Cards)
- LinkedIn (OpenGraph)
- WhatsApp (OpenGraph)
- Telegram (OpenGraph)

## ⚡ Performance Optimizations

- Image optimization with AVIF/WebP formats
- Compression enabled
- Optimized package imports
- Efficient caching strategies
- DNS prefetch control
- Security headers

## 🔄 Maintenance

### Regular Tasks:

1. Update sitemap when adding new pages
2. Refresh structured data for content changes
3. Monitor Search Console for issues
4. Update metadata for seasonal campaigns
5. Review and optimize page titles/descriptions

## 📚 Additional Resources

- [Next.js Metadata Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Schema.org Documentation](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)

## 🎉 Ready to Deploy

Your project is now SEO-optimized and ready for production! Make sure to:

1. Update domain in `seo.config.ts`
2. Add actual social media URLs
3. Create and add OG images
4. Submit sitemap to search engines
5. Monitor performance and rankings
