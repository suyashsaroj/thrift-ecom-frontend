"use client";

import { ConfigProvider, theme } from "antd";
import { PropsWithChildren } from "react";

export default function AntdConfigProvider({ children }: PropsWithChildren) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#d96c4a", // Vintage Orange
          colorSuccess: "#8ab4a8", // Mint
          colorTextBase: "#3e2321", // Dark Brown
          borderRadius: 16,
          fontFamily: "var(--font-primary), inherit",
        },
        components: {
          Button: {
            borderRadius: 100, // Pill shaped buttons
            controlHeight: 48,
            fontWeight: 700,
          },
          Card: {
            borderRadiusLG: 24,
          },
          Input: {
            controlHeight: 48,
          }
        },
        algorithm: theme.defaultAlgorithm,
      }}
    >
      {children}
    </ConfigProvider>
  );
}

