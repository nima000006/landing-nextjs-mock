"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { notification } from "antd";

/**
 * Hook for handling file downloads and URL openings with loading states and notifications
 *
 * @example
 * ```tsx
 * const { downloadFile, openUrl, isDownloading } = useFileDownload();
 *
 * // For file downloads
 * const handleDownload = async () => {
 *   await downloadFile({
 *     fileUrl: "/files/document.pdf",
 *     fileName: "my-document.pdf",
 *     successMessage: "Download Started",
 *     successDescription: "Your document is downloading",
 *   });
 * };
 *
 * // For URL openings (like iOS app links)
 * const handleOpenUrl = async () => {
 *   await openUrl({
 *     apiUrl: "/api/download/ios",
 *     fallbackUrl: "http://app.example.com",
 *     successMessage: "Opening Website",
 *     successDescription: "Opening in a new tab...",
 *   });
 * };
 *
 * return (
 *   <div>
 *     <button onClick={handleDownload} disabled={isDownloading}>
 *       {isDownloading ? "Downloading..." : "Download PDF"}
 *     </button>
 *     <button onClick={handleOpenUrl} disabled={isDownloading}>
 *       {isDownloading ? "Opening..." : "Open iOS App"}
 *     </button>
 *   </div>
 * );
 * ```
 */
interface DownloadOptions {
  fileUrl: string;
  fileName?: string;
  successMessage?: string;
  successDescription?: string;
  errorMessage?: string;
  errorDescription?: string;
  openInNewTab?: boolean;
}

interface OpenUrlOptions {
  apiUrl?: string;
  fallbackUrl?: string;
  successMessage?: string;
  successDescription?: string;
  errorMessage?: string;
  errorDescription?: string;
  openInNewTab?: boolean;
}

interface UseFileDownloadReturn {
  downloadFile: (options: DownloadOptions) => Promise<void>;
  openUrl: (options: OpenUrlOptions) => Promise<void>;
  isDownloading: boolean;
}

export const useFileDownload = (): UseFileDownloadReturn => {
  const [isDownloading, setIsDownloading] = useState(false);
  const t = useTranslations();
  const router = useRouter();

  const downloadFile = async ({
    fileUrl,
    fileName,
    successMessage,
    successDescription,
    errorMessage,
    errorDescription,
    openInNewTab = false,
  }: DownloadOptions) => {
    if (!process.env.NEXT_PUBLIC_API_URL) {
      router.push("/demo-app");
      return;
    }

    setIsDownloading(true);

    try {
      // Create download link element
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = fileName || "";
      link.target = openInNewTab ? "_blank" : "_self";
      link.rel = "noopener noreferrer";

      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Show success notification
      notification.success({
        message: successMessage || t("download_success") || "Download Started",
        description:
          successDescription || t("download_started") || "Your file is downloading",
      });
    } catch (error) {
      console.error("Download error:", error);

      // Show error notification
      notification.error({
        message: errorMessage || t("download_error") || "Download Failed",
        description:
          errorDescription ||
          t("download_failed_desc") ||
          "Failed to download file. Please try again.",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const openUrl = async ({
    apiUrl,
    fallbackUrl,
    successMessage,
    successDescription,
    errorMessage,
    errorDescription,
    openInNewTab = true,
  }: OpenUrlOptions) => {
    if (!process.env.NEXT_PUBLIC_API_URL) {
      router.push("/demo-app");
      return;
    }

    setIsDownloading(true);

    try {
      let targetUrl = fallbackUrl || "";

      if (apiUrl) {
        try {
          const response = await fetch(apiUrl);

          if (!response.ok) {
            throw new Error("Failed to get URL");
          }

          const data = await response.json();

          if (data?.url) {
            targetUrl = data.url;
          } else if (data?.downloadUrl) {
            targetUrl = data.downloadUrl;
          } else if (typeof data === "string") {
            targetUrl = data;
          } else {
            throw new Error("Invalid URL");
          }
        } catch {
          targetUrl = fallbackUrl || "";
        }
      }

      if (!targetUrl) {
        throw new Error("No URL available");
      }

      window.open(targetUrl, openInNewTab ? "_blank" : "_self", "noopener,noreferrer");

      // Show success notification
      notification.success({
        message: successMessage || t("opening_website") || "Opening Website",
        description:
          successDescription || t("opening_in_new_tab") || "Opening in a new tab...",
      });
    } catch (error) {
      console.error("URL opening error:", error);

      // Fallback: open default URL if provided
      if (fallbackUrl) {
        window.open(
          fallbackUrl,
          openInNewTab ? "_blank" : "_self",
          "noopener,noreferrer"
        );
      }

      // Show error notification
      notification.error({
        message: errorMessage || t("url_error") || "Failed to Open",
        description:
          errorDescription ||
          t("url_error_desc") ||
          "Failed to open the link. Please try again.",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return {
    downloadFile,
    openUrl,
    isDownloading,
  };
};
