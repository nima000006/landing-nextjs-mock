// hooks/useAppDownloadInfo.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import {
  getMobileVersionInfo,
  selectAndroidAppDownloadUrl,
  selectPWAAppDownloadUrl,
} from "@/services/mobile-version-service";

export const useAppDownloadInfo = () => {
  const locale = useLocale();

  const { data: versionInfo } = useQuery({
    queryKey: ["mobile-version-info", locale],
    queryFn: () => getMobileVersionInfo(locale),
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });

  return {
    androidUrl: selectAndroidAppDownloadUrl(versionInfo),
    pwaUrl: selectPWAAppDownloadUrl(versionInfo),
  };
};
