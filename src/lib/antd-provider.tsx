"use client";
import { ConfigProvider, theme, ThemeConfig } from "antd";
import { useTheme } from "next-themes";
import { ReactNode } from "react";

const getAntdThemeConfig = (currentTheme?: string): ThemeConfig => {
  return {
    algorithm: currentTheme === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      borderRadiusSM: 4,
      borderRadius: 8,
      borderRadiusLG: 12,
      borderRadiusXS: 2,
      wireframe: false,
    },
    cssVar: {
      key: "antd", // Prefix for CSS variables
    },
    hashed: false, // Disable hash for consistent class names
  };
};

export default function AntdConfigProviderWrapper({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();

  // resolvedTheme is undefined during SSR, defaults to light to prevent hydration mismatch
  const currentTheme = resolvedTheme ?? "light";

  return (
    <ConfigProvider theme={getAntdThemeConfig(currentTheme)}>{children}</ConfigProvider>
  );
}
