/**
 * Example usage of the useFileDownload hook
 * This shows how to use the abstracted download logic in other components
 */

"use client";

import React from "react";
import { Button } from "antd";
import { useFileDownload } from "@/hooks/useFileDownload";

const ExampleDownloadButton = () => {
  const { downloadFile, openUrl, isDownloading } = useFileDownload();

  const handleDownloadPDF = async () => {
    await downloadFile({
      fileUrl: "/files/user-guide.pdf",
      fileName: "user-guide.pdf",
      successMessage: "PDF Download Started",
      successDescription: "Your user guide is downloading",
      errorMessage: "Download Failed",
      errorDescription: "Could not download the user guide. Please try again.",
    });
  };

  const handleDownloadImage = async () => {
    await downloadFile({
      fileUrl: "/images/logo.png",
      fileName: "company-logo.png",
      successMessage: "Image Downloaded",
      successDescription: "Logo image has been downloaded",
    });
  };

  const handleDownloadZip = async () => {
    await downloadFile({
      fileUrl: "/archives/assets.zip",
      fileName: "app-assets.zip",
      successMessage: "Archive Downloaded",
      successDescription: "Asset archive is downloading",
    });
  };

  const handleOpenExternalLink = async () => {
    await openUrl({
      apiUrl: "/api/external-link",
      fallbackUrl: "https://example.com",
      successMessage: "Opening Link",
      successDescription: "External link opened in new tab",
      errorMessage: "Failed to Open",
      errorDescription: "Could not open the external link",
    });
  };

  return (
    <div className="example-downloads">
      <h3>Example Download Buttons</h3>

      <Button
        onClick={handleDownloadPDF}
        loading={isDownloading}
        disabled={isDownloading}
        style={{ marginRight: 8, marginBottom: 8 }}
      >
        Download PDF Guide
      </Button>

      <Button
        onClick={handleDownloadImage}
        loading={isDownloading}
        disabled={isDownloading}
        style={{ marginRight: 8, marginBottom: 8 }}
      >
        Download Logo
      </Button>

      <Button
        onClick={handleDownloadZip}
        loading={isDownloading}
        disabled={isDownloading}
        style={{ marginRight: 8, marginBottom: 8 }}
      >
        Download Assets
      </Button>

      <Button
        onClick={handleOpenExternalLink}
        loading={isDownloading}
        disabled={isDownloading}
        style={{ marginBottom: 8 }}
      >
        Open External Link
      </Button>
    </div>
  );
};

export default ExampleDownloadButton;
