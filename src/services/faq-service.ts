import { FAQResponse } from "@/types/faq";
import { httpGet } from "./http-client";
import { apiCacheRevalidateSeconds } from "@/configs/consts";

export async function getFAQsByServiceId(
  service: number,
  locale: string = "fa"
): Promise<FAQResponse> {
  // The standalone demo renders translated fixtures and never contacts the FAQ API.
  if (!process.env.NEXT_PUBLIC_API_URL) return [];

  try {
    const result = await httpGet<FAQResponse>(`/app-version/api/V1/faq/${service}/all`, {
      headers: {
        "Accept-Language": locale,
      },
      next: {
        revalidate: apiCacheRevalidateSeconds,
        tags: ["faqs", service?.toString() ?? "1"],
      },
    });
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("Error fetching FAQs by category ID error:", {
      error,
      service,
      locale,
    });
    return [];
  }
}
