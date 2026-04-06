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
    <AntFooter className="bg-[#f5f5f5] pt-16 pb-8 px-4 md:px-12 border-t mt-auto">
      <Row gutter={[40, 40]} justify="space-between">
        <Col xs={24} sm={12} md={6}>
          <Title level={4} className="!mb-6 text-primary">THRIFT STORE</Title>
          <Paragraph className="text-gray-500">
            Welcome to the ultimate thrift store experience. We bring you high-quality pre-loved items at the best prices. Sustainable fashion is our mission.
          </Paragraph>
          <Space size="middle" className="text-xl">
            <FacebookOutlined className="hover:text-primary cursor-pointer transition-colors" />
            <TwitterOutlined className="hover:text-primary cursor-pointer transition-colors" />
            <InstagramOutlined className="hover:text-primary cursor-pointer transition-colors" />
            <YoutubeOutlined className="hover:text-primary cursor-pointer transition-colors" />
          </Space>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Title level={5} className="!mb-6">Quick Links</Title>
          <ul className="list-none p-0 space-y-3">
            <li><Link href="/" className="text-gray-500 hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/products" className="text-gray-500 hover:text-primary transition-colors">Shop</Link></li>
            <li><Link href="/categories" className="text-gray-500 hover:text-primary transition-colors">Categories</Link></li>
            <li><Link href="/about" className="text-gray-500 hover:text-primary transition-colors">About Us</Link></li>
          </ul>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Title level={5} className="!mb-6">Customer Support</Title>
          <ul className="list-none p-0 space-y-3">
            <li><Link href="/shipping" className="text-gray-500 hover:text-primary transition-colors">Shipping Policy</Link></li>
            <li><Link href="/returns" className="text-gray-500 hover:text-primary transition-colors">Return Policy</Link></li>
            <li><Link href="/faq" className="text-gray-500 hover:text-primary transition-colors">FAQs</Link></li>
            <li><Link href="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact Support</Link></li>
          </ul>
        </Col>

        <Col xs={24} md={8}>
          <Title level={5} className="!mb-6">Subscribe to Our Newsletter</Title>
          <Paragraph className="text-gray-500">Get the latest updates on new arrivals and seasonal sales.</Paragraph>
          <Space.Compact style={{ width: "100%" }}>
            <Input placeholder="Enter your email" className="h-10" />
            <Button type="primary" className="h-10">Subscribe</Button>
          </Space.Compact>
        </Col>
      </Row>

      <div className="mt-16 pt-8 border-t text-center text-gray-400">
        <Text type="secondary">© {new Date().getFullYear()} THRIFT STORE. All rights reserved.</Text>
      </div>
    </AntFooter>
  );
}
