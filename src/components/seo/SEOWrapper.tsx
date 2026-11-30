import { ReactNode } from "react";

interface StructuredDataProps {
  data: object | object[];
}

/**
 * Component to inject structured data (JSON-LD) into the page
 * Use this for adding schema.org markup to your pages
 */
export function StructuredData({ data }: StructuredDataProps) {
  const jsonLd = Array.isArray(data) ? data : [data];

  return (
    <>
      {jsonLd.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}

interface SEOWrapperProps {
  children: ReactNode;
  structuredData?: object | object[];
}

/**
 * SEO Wrapper component for pages
 * Wraps page content and optionally adds structured data
 */
export function SEOWrapper({ children, structuredData }: SEOWrapperProps) {
  return (
    <>
      {structuredData && <StructuredData data={structuredData} />}
      {children}
    </>
  );
}
