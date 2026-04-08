"use client";

import { Layout, Row, Col, Typography, Space, Input, Button } from "antd";
import {
  FacebookOutlined,
  TwitterOutlined,
  InstagramOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";
import Link from "next/link";

const { Footer: AntFooter } = Layout;
const { Title, Text, Paragraph } = Typography;

export default function Footer() {
  return (
    <AntFooter className="bg-[#fdf6e3] pt-20 pb-10 px-4 md:px-12 border-t-4 border-[#3e2321]/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-64 h-64 halftone-bg opacity-[0.03]" />
      
      <Row gutter={[60, 40]} justify="space-between" className="relative z-10">
        <Col xs={24} lg={8}>
          <Title level={3} className="!mb-6 logo-retro !text-2xl uppercase">Toy Treasure Co.</Title>
          <Paragraph className="text-[#3e2321]/70 font-medium text-lg max-w-sm leading-relaxed">
            Spreading magic and joy, one pre-loved toy at a time. Join our mission for sustainable play and endless adventures.
          </Paragraph>
          <Space size="large" className="text-2xl mt-4">
            <FacebookOutlined className="text-[#3e2321]/40 hover:text-[#d96c4a] cursor-pointer transition-all hover:scale-110" />
            <TwitterOutlined className="text-[#3e2321]/40 hover:text-[#d96c4a] cursor-pointer transition-all hover:scale-110" />
            <InstagramOutlined className="text-[#3e2321]/40 hover:text-[#d96c4a] cursor-pointer transition-all hover:scale-110" />
            <YoutubeOutlined className="text-[#3e2321]/40 hover:text-[#d96c4a] cursor-pointer transition-all hover:scale-110" />
          </Space>
        </Col>

        <Col xs={12} sm={8} lg={4}>
          <Title level={5} className="!mb-8 font-black uppercase text-[10px] tracking-widest text-[#3e2321]/40">Quick Links</Title>
          <ul className="list-none p-0 space-y-4">
            <li><Link href="/" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Home</Link></li>
            <li><Link href="/products" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Shop All</Link></li>
            <li><Link href="/categories" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Bundles</Link></li>
            <li><Link href="/about" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Our Story</Link></li>
          </ul>
        </Col>

        <Col xs={12} sm={8} lg={4}>
          <Title level={5} className="!mb-8 font-black uppercase text-[10px] tracking-widest text-[#3e2321]/40">Support</Title>
          <ul className="list-none p-0 space-y-4">
            <li><Link href="/shipping" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Fast Magic</Link></li>
            <li><Link href="/returns" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Returns</Link></li>
            <li><Link href="/faq" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Help Center</Link></li>
            <li><Link href="/contact" className="text-[#3e2321] font-bold hover:text-[#d96c4a] transition-colors">Say Hello</Link></li>
          </ul>
        </Col>

        <Col xs={24} lg={8}>
          <div className="bg-white p-8 rounded-[2rem] border-4 border-[#3e2321] retro-shadow-sm">
            <Title level={5} className="!mb-4 !text-[#3e2321] font-black uppercase tracking-tight">Newsletter</Title>
            <Paragraph className="text-[#3e2321]/60 font-bold text-xs uppercase mb-6">Get the latest updates on new arrivals!</Paragraph>
            <Space.Compact style={{ width: "100%" }}>
              <Input 
                placeholder="YOUR EMAIL" 
                className="h-14 rounded-l-xl border-2 border-[#3e2321] font-bold uppercase text-[10px]" 
              />
              <Button 
                type="primary" 
                className="h-14 rounded-r-xl border-2 border-[#3e2321] border-l-0 bg-[#d96c4a] font-black uppercase text-[10px] tracking-widest shadow-none"
              >
                JOIN
              </Button>
            </Space.Compact>
          </div>
        </Col>
      </Row>

      <div className="mt-20 pt-10 border-t-4 border-dashed border-[#3e2321]/5 text-center">
        <Text className="font-black uppercase text-[10px] tracking-[0.3em] text-[#3e2321]/30">
          © {new Date().getFullYear()} Toy Treasure Co. Built with love & magic.
        </Text>
      </div>
    </AntFooter>

  );
}
