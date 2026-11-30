import QueryProvider from "@/providers/react-query-provider";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import Footer from "../Footer/Footer";
import { kalameh, lalezar, roboto } from "@/utils/fonts/fontUtils";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import AntdConfigProviderWrapper from "@/lib/antd-provider";
import { App } from "antd";
import { Header } from "../Header/Header";
import { getTextDirection } from "@/utils/global/common";
import { GoftinoProvider } from "@/lib/goftino/goftino-provider";
import { getMessages } from "next-intl/server";

type BaseLayoutProps = {
  children: React.ReactNode;
  locale: "fa" | "en";
};

export default async function BaseLayout({ children, locale }: BaseLayoutProps) {
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      dir={getTextDirection(locale)}
      className={`${roboto.variable} ${lalezar.variable} ${kalameh.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* <Suspense fallback={<>در حال بارگذاری...</>}> */}
          <AntdRegistry>
            <AntdConfigProviderWrapper>
              <App
                notification={{ placement: "bottomLeft", stack: true }}
                className={`relative flex min-h-screen flex-col scroll-smooth antialiased`}
                style={{
                  backgroundColor: "var(--bg-0)",
                  color: "var(--text-50)",
                }}
              >
                <QueryProvider>
                  <NextTopLoader showSpinner={false} color="var(--primary-600)" />
                  <NextIntlClientProvider
                    messages={messages}
                    locale={locale}
                    now={new Date()}
                  >
                    <GoftinoProvider goftinoKey={process.env.NEXT_PUBLIC_GOFTINO_KEY!}>
                      {/* <GoftinoInit /> */}

                      <Header locale={locale} />
                      <main className="flex-grow">{children}</main>
                      <Footer />
                    </GoftinoProvider>
                  </NextIntlClientProvider>
                </QueryProvider>
              </App>
            </AntdConfigProviderWrapper>
          </AntdRegistry>
          {/* </Suspense> */}
        </ThemeProvider>
      </body>
    </html>
  );
}
