"use client";

import React from "react";
import { ConfigProvider, theme } from "antd";

export default function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: "#1d4ed8",
          colorInfo: "#2563eb",
          fontFamily: "var(--font-inter), sans-serif",
          borderRadius: 8,
        },
        components: {
          Button: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 56,
            borderRadius: 12,
            borderRadiusSM: 8,
            borderRadiusLG: 12,
          },
          Card: {
            borderRadiusOuter: 16,
            paddingLG: 24,
          },
          Input: {
            controlHeight: 48,
            borderRadius: 12,
          }
        }
      }}
    >
      {children}
    </ConfigProvider>
  );
}
