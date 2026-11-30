export const siteConfig = {
  name: "Daneshjouyar",
  nameEn: "Daneshjouyar",
  nameFa: "دانشجویار",
  domain: "https://daneshjouyar.com", // Replace with your actual domain
  description: {
    en: "Islamic Azad University student services platform - Food reservation, dormitory booking, insurance, digital ID card and more",
    fa: "سکوی خدمات دانشجویی دانشگاه آزاد اسلامی - رزرو غذا، خوابگاه، بیمه، کارت هویت دیجیتال و بیشتر",
  },
  keywords: {
    en: [
      "Islamic Azad University",
      "student services",
      "food reservation",
      "dormitory booking",
      "student insurance",
      "digital ID card",
      "university cafeteria",
      "student housing",
      "Daneshjouyar",
      "Iranian university",
      "student life",
    ],
    fa: [
      "دانشگاه آزاد اسلامی",
      "خدمات دانشجویی",
      "رزرو غذا",
      "رزرو خوابگاه",
      "بیمه دانشجویی",
      "کارت هویت دیجیتال",
      "سلف دانشگاه",
      "خوابگاه دانشجویی",
      "دانشجویار",
      "زندگی دانشجویی",
    ],
  },
  ogImage: "/images/og-image.png", // Add your OG image
  logo: "/images/logo.png",
  socialMedia: {
    twitter: "@daneshjouyar", // Replace with actual handle
    instagram: "https://instagram.com/daneshjouyar",
    telegram: "https://t.me/daneshjouyar",
    eitaa: "@AdminDaneshjouyar",
  },
  contact: {
    email: "info@daneshjouyar.com",
    phone: "+98-21-XXXXXXXX",
  },
  locales: ["fa", "en"] as const,
  defaultLocale: "fa" as const,
};

/**
 * Page-specific SEO configurations with i18n support
 */
export const pagesConfig = {
  home: {
    en: {
      title: "Daneshjouyar - Islamic Azad University Student Services",
      description:
        "All student needs in one place! Food reservation, dormitory booking, student insurance, digital ID card and health services for Islamic Azad University students.",
      keywords: [
        "student services",
        "Islamic Azad University",
        "food reservation",
        "dormitory",
        "student insurance",
      ],
    },
    fa: {
      title: "دانشجویار - خدمات دانشجویی دانشگاه آزاد اسلامی",
      description:
        "همه نیازهای دانشجویی در یک مکان! رزرو غذا، خوابگاه، بیمه دانشجویی، کارت هویت دیجیتال و خدمات سلامت برای دانشجویان دانشگاه آزاد اسلامی.",
      keywords: [
        "خدمات دانشجویی",
        "دانشگاه آزاد اسلامی",
        "رزرو غذا",
        "خوابگاه",
        "بیمه دانشجویی",
      ],
    },
  },
  about: {
    en: {
      title: "About Us - Daneshjouyar",
      description:
        "Learn about Daneshjouyar, the comprehensive student services platform for Islamic Azad University students across Iran.",
      keywords: [
        "about daneshjouyar",
        "student services platform",
        "university services",
      ],
    },
    fa: {
      title: "درباره ما - دانشجویار",
      description:
        "آشنایی با دانشجویار، سکوی جامع خدمات دانشجویی برای دانشجویان دانشگاه آزاد اسلامی در سراسر ایران.",
      keywords: ["درباره دانشجویار", "سکوی خدمات دانشجویی", "خدمات دانشگاهی"],
    },
  },
  contact: {
    en: {
      title: "Contact Us - Daneshjouyar",
      description:
        "Get in touch with Daneshjouyar support team. We're here to help you with any questions about student services.",
      keywords: ["contact", "support", "help", "customer service"],
    },
    fa: {
      title: "تماس با ما - دانشجویار",
      description:
        "با تیم پشتیبانی دانشجویار در ارتباط باشید. ما آماده پاسخگویی به سوالات شما درباره خدمات دانشجویی هستیم.",
      keywords: ["تماس", "پشتیبانی", "راهنمایی", "خدمات مشتریان"],
    },
  },
  faq: {
    en: {
      title: "Frequently Asked Questions - Daneshjouyar",
      description:
        "Find answers to common questions about food reservation, dormitory booking, insurance, digital ID card and other student services.",
      keywords: ["FAQ", "questions", "help", "guide", "student services"],
    },
    fa: {
      title: "سوالات متداول - دانشجویار",
      description:
        "پاسخ سوالات رایج درباره رزرو غذا، خوابگاه، بیمه، کارت هویت دیجیتال و سایر خدمات دانشجویی.",
      keywords: ["سوالات متداول", "راهنما", "پرسش و پاسخ", "خدمات دانشجویی"],
    },
  },
  services: {
    en: {
      title: "Our Services - Daneshjouyar",
      description:
        "Explore all student services: Food reservation, dormitory booking, student insurance, digital ID card, and health services.",
      keywords: [
        "student services",
        "food reservation",
        "dormitory",
        "insurance",
        "digital ID",
        "health services",
      ],
    },
    fa: {
      title: "خدمات ما - دانشجویار",
      description:
        "آشنایی با تمام خدمات دانشجویی: رزرو غذا، خوابگاه، بیمه دانشجویی، کارت هویت دیجیتال و خدمات سلامت.",
      keywords: [
        "خدمات دانشجویی",
        "رزرو غذا",
        "خوابگاه",
        "بیمه",
        "کارت دیجیتال",
        "خدمات سلامت",
      ],
    },
  },
  food: {
    en: {
      title: "Food Reservation - Daneshjouyar",
      description:
        "Reserve your favorite meal easily and quickly. Fast food reservation system for Islamic Azad University students without long queues.",
      keywords: [
        "food reservation",
        "cafeteria",
        "meal booking",
        "university food",
        "student meals",
      ],
    },
    fa: {
      title: "رزرو غذا - دانشجویار",
      description:
        "غذای دلخواهت را به راحتی و سریع رزرو کن. سیستم رزرو سریع غذا برای دانشجویان دانشگاه آزاد بدون صف‌های طولانی.",
      keywords: ["رزرو غذا", "سلف", "رزرو وعده غذایی", "غذای دانشگاه", "تغذیه دانشجویی"],
    },
  },
  dorm: {
    en: {
      title: "Dormitory Reservation - Daneshjouyar",
      description:
        "Book your dormitory quickly and easily. Online dormitory reservation for Islamic Azad University students without in-person visits.",
      keywords: [
        "dormitory reservation",
        "student housing",
        "dorm booking",
        "university accommodation",
      ],
    },
    fa: {
      title: "رزرو خوابگاه - دانشجویار",
      description:
        "خوابگاه خود را به سرعت و راحتی رزرو کنید. رزرو آنلاین خوابگاه برای دانشجویان دانشگاه آزاد بدون مراجعه حضوری.",
      keywords: ["رزرو خوابگاه", "اسکان دانشجویی", "خوابگاه دانشگاه", "محل اقامت"],
    },
  },
  insurance: {
    en: {
      title: "Student Insurance - Daneshjouyar",
      description:
        "Activate your student insurance now. Comprehensive health insurance coverage for Islamic Azad University students with affordable premiums.",
      keywords: [
        "student insurance",
        "health insurance",
        "supplementary insurance",
        "medical coverage",
      ],
    },
    fa: {
      title: "بیمه دانشجویی - دانشجویار",
      description:
        "بیمه دانشجویی خود را همین حالا فعال کنید. پوشش جامع بیمه درمانی برای دانشجویان دانشگاه آزاد با حق بیمه مناسب.",
      keywords: ["بیمه دانشجویی", "بیمه درمان", "بیمه تکمیلی", "پوشش درمانی"],
    },
  },
  idCard: {
    en: {
      title: "Digital ID Card - Daneshjouyar",
      description:
        "Get your digital ID card - your all-in-one student card with banking services, student discounts, and exclusive benefits.",
      keywords: [
        "digital ID card",
        "student card",
        "digital identity",
        "student banking",
        "student discounts",
      ],
    },
    fa: {
      title: "کارت هویت دیجیتال - دانشجویار",
      description:
        "کارت هویت دیجیتال خود را دریافت کنید - کارت دانشجویی همه کاره با خدمات بانکی، تخفیف‌های ویژه و امکانات اختصاصی.",
      keywords: [
        "کارت هویت دیجیتال",
        "کارت دانشجویی",
        "هویت دیجیتال",
        "بانکداری دانشجویی",
        "تخفیف دانشجویی",
      ],
    },
  },
};

/**
 * Get page configuration by route and locale
 */
export function getPageConfig(
  route: keyof typeof pagesConfig,
  locale: "fa" | "en" = "fa"
) {
  return pagesConfig[route][locale];
}

/**
 * Get default metadata for a locale
 */
export function getDefaultMetadata(locale: "fa" | "en" = "fa") {
  return {
    title: locale === "fa" ? siteConfig.nameFa : siteConfig.nameEn,
    description: siteConfig.description[locale],
    keywords: siteConfig.keywords[locale],
  };
}
