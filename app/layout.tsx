import type { Metadata } from "next";
import { Inter, Fraunces, Spicy_Rice } from "next/font/google";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App } from "antd";
import "./globals.css";
import ReactQueryProvider from "@/components/providers/ReactQueryProvider";
import AntdConfigProvider from "@/components/providers/AntdConfigProvider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans'
});

const fraunces = Fraunces({ 
  subsets: ["latin"],
  variable: '--font-serif',
  weight: ['400', '700', '900']
});

const spicyRice = Spicy_Rice({
  subsets: ["latin"],
  weight: "400",
  variable: '--font-logo'
});

export const metadata: Metadata = {
  title: "Toy Treasure Co. | Curious Joys",
  description: "Discover curated joy with our playful soft toy bundles & surprise boxes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${fraunces.variable} ${spicyRice.variable} font-serif`}>

        <AntdRegistry>
          <AntdConfigProvider>
            <App>
              <ReactQueryProvider>
                {children}
              </ReactQueryProvider>
            </App>
          </AntdConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
