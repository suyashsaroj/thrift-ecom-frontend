"use client";

import { Layout } from "antd";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { PropsWithChildren } from "react";

const { Content } = Layout;

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <Layout className="min-h-screen">
      <Navbar />
      <Content className="bg-[#fff]">
        {children}
      </Content>
      <Footer />
    </Layout>
  );
}
