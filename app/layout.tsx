import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App } from "antd";
import "./globals.css";
import ReactQueryProvider from "@/components/providers/ReactQueryProvider";
import AntdConfigProvider from "@/components/providers/AntdConfigProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Thrift E-com Store",
  description: "Modern, production-ready frontend for an e-commerce platform using Next.js and Ant Design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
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
