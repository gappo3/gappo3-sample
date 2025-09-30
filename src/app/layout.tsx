"use client"

import "./globals.css";
import 'antd/dist/reset.css';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import '@ant-design/v5-patch-for-react-19';
import { Geist, Geist_Mono } from "next/font/google";
import { useState, useEffect } from "react";
import { ConfigProvider, theme as antdTheme } from 'antd';
import { colors } from "@/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [dark, setDark] = useState<boolean | null>(null);
  // const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setDark(savedTheme === 'dark');
  }, []);

  const theme = {
    algorithm: dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: colors.primary,
      colorFillSecondary: colors.secondary,
      colorText: colors.black,
    },
    components: {
      Button: {
        colorBgContainer: '#fff',
        colorBorder: colors.secondary,
        colorPrimaryHover: colors.secondary,
        colorText: colors.secondary,
        colorPrimaryActive: colors.secondary
      },
    }
  };

  return (
    <html lang="th">
      <head>
        <title>${process.env.NEXT_PUBLIC_NAME}</title>
        <meta name="description" content={`${process.env.NEXT_PUBLIC_NAME} - ${process.env.NEXT_PUBLIC_VERSION}`} />
        {/* <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-Q5DT6YQBKJ`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Q5DT6YQBKJ');
          `}
        </Script> */}
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ConfigProvider theme={theme}>
          <AntdRegistry>
            {children}
          </AntdRegistry>
        </ConfigProvider>
      </body>
    </html>
  );
}