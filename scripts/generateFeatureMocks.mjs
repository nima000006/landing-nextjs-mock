/**
 * Regenerates core API/menu mocks for landing-nextjs-mock.
 * Prefer editing the typed files under helper/mock; this script recreates the standard set.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const files = {
  "src/types/helper/mock/faqMockData.ts": `/** Mock FAQ API payload (\`getFAQsByServiceId\` / FAQResponse). */
import type { FAQResponse } from "@/types/faq";

export const FAQ_ITEM_MOCK: FAQResponse[number] = {
  id: 1,
  question: "نمونه سوال متداول؟",
  answer: "نمونه پاسخ سوال متداول برای نمایش در لندینگ.",
  orderId: 1,
};

export const FAQ_RESPONSE_MOCK: FAQResponse = [
  FAQ_ITEM_MOCK,
  {
    id: 2,
    question: "چگونه اپلیکیشن را دانلود کنم؟",
    answer: "از بخش دانلود اپ در همین صفحه اقدام کنید.",
    orderId: 2,
  },
];
`,
};

for (const [rel, content] of Object.entries(files)) {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  // keep existing richer files; only ensure faq stub path exists when missing
  if (!fs.existsSync(full)) fs.writeFileSync(full, content, "utf8");
}

console.log("landing-nextjs-mock mocks are maintained under helper/mock folders.");
console.log("Core mocks: faq, appVersion, http, exampleService, downloadActions, menu.");
