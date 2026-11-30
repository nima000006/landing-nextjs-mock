import { describe, expect, it } from "@jest/globals";
import { selectAndroidAppDownloadUrl } from "../../services/mobile-version-service";

describe("selectAndroidAppDownloadUrl", () => {
  it("returns the Android market appUrl when it is available", () => {
    const response = {
      status: 200,
      msg: "ok",
      data: [
        {
          namedevice: "Android",
          maintenanceMode: false,
          markets: [
            {
              marketData: {
                marketName: "myket",
                appUrl: "https://example.com/myket",
              },
              appData: {
                lastVersion: "V1",
                unsuppotVersion: "V1",
              },
            },
            {
              marketData: {
                marketName: "landing",
                appUrl: "https://example.com/app.apk",
              },
              appData: {
                lastVersion: "V2",
                unsuppotVersion: "V2",
              },
            },
          ],
        },
      ],
    };

    expect(selectAndroidAppDownloadUrl(response)).toBe("https://example.com/app.apk");
  });
});
