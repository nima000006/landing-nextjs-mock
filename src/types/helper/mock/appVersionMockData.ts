/** Mock app-version API payload (`getMobileVersionInfo` / MobileVersionResponse). */
import type {
  MobileVersionAppData,
  MobileVersionDevice,
  MobileVersionMarket,
  MobileVersionMarketData,
  MobileVersionResponse,
} from "@/types/appVersion";

export const MOBILE_VERSION_MARKET_DATA_MOCK: MobileVersionMarketData = {
  marketName: "landing",
  appUrl: "https://example.com/app.apk",
};

export const MOBILE_VERSION_APP_DATA_MOCK: MobileVersionAppData = {
  lastVersion: "2.0.0",
  unsuppotVersion: "1.0.0",
};

export const MOBILE_VERSION_MARKET_MOCK: MobileVersionMarket = {
  marketData: MOBILE_VERSION_MARKET_DATA_MOCK,
  appData: MOBILE_VERSION_APP_DATA_MOCK,
};

export const MOBILE_VERSION_DEVICE_MOCK: MobileVersionDevice = {
  namedevice: "android",
  maintenanceMode: false,
  markets: [
    MOBILE_VERSION_MARKET_MOCK,
    {
      marketData: {
        marketName: "pwa",
        appUrl: "https://app.example.com/",
      },
      appData: MOBILE_VERSION_APP_DATA_MOCK,
    },
  ],
};

export const MOBILE_VERSION_RESPONSE_MOCK: MobileVersionResponse = {
  status: 200,
  msg: "success",
  data: [
    MOBILE_VERSION_DEVICE_MOCK,
    {
      namedevice: "pwa",
      maintenanceMode: false,
      markets: [
        {
          marketData: {
            marketName: "pwa",
            appUrl: "https://app.example.com/",
          },
          appData: MOBILE_VERSION_APP_DATA_MOCK,
        },
      ],
    },
  ],
};
