import { MobileVersionResponse } from "@/types/appVersion";
import { httpPost } from "./http-client";
import { apiCacheRevalidateSeconds } from "@/configs/consts";

export async function getMobileVersionInfo(
  locale: string = "fa"
): Promise<MobileVersionResponse> {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    return { status: 200, msg: "Portfolio demo", data: [] };
  }

  try {
    return await httpPost<MobileVersionResponse>(
      "/app-version/api/V1/version/ManagerMobileVersion",
      {},
      {
        headers: {
          "Accept-Language": locale,
        },
        next: { revalidate: apiCacheRevalidateSeconds, tags: ["mobile-version"] },
      }
    );
  } catch (error) {
    console.error("Error fetching mobile version info:", error);
    return { status: 500, msg: "Failed to fetch mobile version info", data: [] };
  }
}

export function selectAndroidAppDownloadUrl(
  response: MobileVersionResponse | null | undefined
): string | null {
  const androidDevice = response?.data?.find(
    (device) => device.namedevice?.toLowerCase() === "android"
  );

  const landingMarket = androidDevice?.markets?.find(
    (market) => market.marketData?.marketName?.toLowerCase() === "landing"
  );

  return landingMarket?.marketData?.appUrl ?? null;
}

export function selectPWAAppDownloadUrl(
  response: MobileVersionResponse | null | undefined
): string | null {
  const androidDevice = response?.data?.find(
    (device) => device.namedevice?.toLowerCase() === "pwa"
  );

  const landingMarket = androidDevice?.markets?.find(
    (market) => market.marketData?.marketName?.toLowerCase() === "pwa"
  );

  return landingMarket?.marketData?.appUrl ?? null;
}
