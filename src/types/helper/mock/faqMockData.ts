/** Mock FAQ API payload (`getFAQsByServiceId` / FAQResponse). */
import type { FAQResponse } from "@/types/faq";

export const FAQ_ITEM_MOCK: FAQResponse[number] = {
  id: 1,
  question: "نمونه سوال متداول؟",
  answer: "نمونه پاسخ سوال متداول برای نمایش در لندینگ.",
  orderId: 1,
};

export const FAQ_RESPONSE_MOCK: FAQResponse = [
  {
    id: 1,
    question: "نمونه سوال متداول؟",
    answer: "نمونه پاسخ سوال متداول برای نمایش در لندینگ.",
    orderId: 1,
  },
  {
    id: 2,
    question: "چگونه اپلیکیشن را دانلود کنم؟",
    answer: "از بخش دانلود اپ در همین صفحه اقدام کنید.",
    orderId: 2,
  },
  {
    id: 3,
    question: "آیا پشتیبانی وجود دارد؟",
    answer: "بله، از طریق کانال‌های ارتباطی پشتیبانی در دسترس است.",
    orderId: 3,
  },
];
