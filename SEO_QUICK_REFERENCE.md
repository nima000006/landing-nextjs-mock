# SEO Quick Reference

## ✅ Completed SEO Implementation

### Core Files Created:

1. ✅ `src/utils/seo/seo-utils.ts` - SEO utility functions
2. ✅ `src/configs/seo.config.ts` - Centralized SEO configuration
3. ✅ `src/components/seo/SEOWrapper.tsx` - Reusable SEO components
4. ✅ `src/app/robots.ts` - Robots.txt configuration
5. ✅ `src/app/sitemap.ts` - Dynamic sitemap
6. ✅ `public/manifest.json` - PWA manifest

### Updated Files:

1. ✅ `src/app/layout.tsx` - Root layout with base metadata
2. ✅ `src/app/[locale]/layout.tsx` - Locale-specific metadata
3. ✅ `src/app/[locale]/page.tsx` - Home page with SEO
4. ✅ `src/app/[locale]/about/page.tsx` - About page with SEO
5. ✅ `src/app/[locale]/contact/page.tsx` - Contact page with SEO
6. ✅ `src/app/[locale]/faq/page.tsx` - FAQ page with SEO + Schema
7. ✅ `src/app/[locale]/our-services/page.tsx` - Services page with SEO
8. ✅ `next.config.ts` - SEO optimizations

## 🎯 What Was Implemented

### 1. Metadata Management

- Dynamic page titles with template pattern
- Unique meta descriptions for each page
- Keyword optimization
- Canonical URLs for duplicate content prevention
- Alternate language URLs (hreflang) for i18n

### 2. Social Media Optimization

- OpenGraph tags for Facebook, LinkedIn, WhatsApp
- Twitter Card metadata
- Locale-specific social sharing images
- Dynamic OG image generation support

### 3. Structured Data (JSON-LD)

- Organization schema for brand identity
- Website schema for search features
- FAQ schema for rich snippets
- Breadcrumb schema support
- Educational Organization schema

### 4. Technical SEO

- Robots.txt for crawler control
- Dynamic XML sitemap with i18n
- Security headers (X-Frame-Options, CSP, etc.)
- Image optimization (AVIF, WebP)
- Performance optimizations
- Mobile-first viewport configuration

### 5. Internationalization (i18n)

- Full Farsi (fa) and English (en) support
- Locale-specific metadata
- Hreflang tags for language alternates
- RTL/LTR support in manifest

## 🔧 Next Steps (Action Required)

### 1. Update Configuration

**File:** `src/configs/seo.config.ts`

```typescript
export const siteConfig = {
  domain: "https://daneshjouyar.com", // ⚠️ Replace with your actual domain
  socialMedia: {
    twitter: "@daneshjouyar", // ⚠️ Replace with actual handle
    instagram: "https://instagram.com/daneshjouyar", // ⚠️ Update
    telegram: "https://t.me/daneshjouyar", // ⚠️ Update
  },
  contact: {
    email: "info@daneshjouyar.com", // ⚠️ Update
    phone: "+98-21-XXXXXXXX", // ⚠️ Update
  },
};
```

### 2. Add Images

Create and add these images to `/public/images/`:

- `og-image.jpg` (1200x630px) - OpenGraph image for social sharing
- `logo.png` - Site logo

Add PWA icons to `/public/icons/`:

- `icon-72x72.png` through `icon-512x512.png`
- `apple-touch-icon.png` (180x180px)
- `favicon.ico`

### 3. Update Sitemap Routes

**File:** `src/app/sitemap.ts`

Add any additional routes you create:

```typescript
const routes = [
  "",
  "/about",
  "/contact",
  "/faq",
  "/our-services",
  // Add new routes here
];
```

### 4. Add Page Configurations

When creating new pages, add their SEO config to `src/configs/seo.config.ts`:

```typescript
export const pagesConfig = {
  newPage: {
    en: {
      title: "Page Title - Daneshjouyar",
      description: "Page description",
      keywords: ["keyword1", "keyword2"],
    },
    fa: {
      title: "عنوان صفحه - دانشجویار",
      description: "توضیحات صفحه",
      keywords: ["کلیدواژه۱", "کلیدواژه۲"],
    },
  },
};
```

## 🚀 Quick Usage Example

For any new page:

```typescript
import { Metadata } from "next";
import { siteConfig, getPageConfig } from "@/configs/seo.config";
import {
  generatePageMetadata,
  generateCanonicalUrl,
  generateAlternateLanguages,
  generateSocialMetaTags,
} from "@/utils/seo/seo-utils";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const pageConfig = getPageConfig("yourPage", locale as "fa" | "en");

  const canonical = generateCanonicalUrl(siteConfig.domain, "/your-route", locale);
  const alternates = generateAlternateLanguages(siteConfig.domain, "/your-route", siteConfig.locales);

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

export default function YourPage() {
  return <div>Your content</div>;
}
```

## 🧪 Testing Commands

```bash
# Build and test
npm run build

# Check sitemap
curl http://localhost:3000/sitemap.xml

# Check robots.txt
curl http://localhost:3000/robots.txt

# Check specific page metadata
curl http://localhost:3000/fa
curl http://localhost:3000/en/about
```

## 🔍 SEO Testing Tools

1. **Google Search Console**: https://search.google.com/search-console
2. **Rich Results Test**: https://search.google.com/test/rich-results
3. **Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly
4. **PageSpeed Insights**: https://pagespeed.web.dev/
5. **Schema Validator**: https://validator.schema.org/

## 📊 SEO Utilities Available

### Metadata Generators

- `generatePageMetadata()` - Complete page metadata
- `generateCanonicalUrl()` - Canonical URL generation
- `generateAlternateLanguages()` - Hreflang URLs
- `generateSocialMetaTags()` - Social media tags

### Schema Generators

- `generateOrganizationSchema()` - Organization/Company
- `generateWebsiteSchema()` - Website metadata
- `generateBreadcrumbSchema()` - Navigation breadcrumbs
- `generateFAQSchema()` - FAQ pages
- `generateEducationalOrganizationSchema()` - Educational institutions

### Helper Functions

- `getPageConfig()` - Get page SEO config by route and locale
- `getDefaultMetadata()` - Get default metadata for locale

## ✨ Features Highlights

### Performance

- ✅ Image optimization (AVIF, WebP)
- ✅ Package import optimization
- ✅ Compression enabled
- ✅ Efficient caching

### Security

- ✅ X-Frame-Options
- ✅ X-Content-Type-Options
- ✅ Referrer-Policy
- ✅ Permissions-Policy

### Accessibility

- ✅ Semantic HTML
- ✅ Proper viewport settings
- ✅ Theme color configuration
- ✅ PWA manifest

### Internationalization

- ✅ Farsi (fa) and English (en)
- ✅ RTL/LTR support
- ✅ Locale-specific metadata
- ✅ Hreflang tags

## 📝 Maintenance Checklist

- [ ] Update domain in seo.config.ts
- [ ] Add social media URLs
- [ ] Create and add OG images
- [ ] Create PWA icons
- [ ] Add favicon
- [ ] Update contact information
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Monitor Search Console for errors
- [ ] Set up Google Analytics
- [ ] Test all pages for SEO

## 🎉 You're All Set!

Your Next.js project now has enterprise-grade SEO implementation with:

- ✅ Complete metadata management
- ✅ Structured data support
- ✅ Social media optimization
- ✅ Multi-language support
- ✅ Performance optimizations
- ✅ Security headers
- ✅ PWA-ready configuration

Just update the configuration values and you're ready to deploy! 🚀
