"use client";

import React from "react";
import AppLayout from "@/components/shared/AppLayout";
import { Typography, Button, Row, Col, Carousel, Card, Space } from "antd";
import { ArrowRightOutlined, RocketOutlined, SafetyOutlined, SwapOutlined } from "@ant-design/icons";
import ProductCard from "@/components/product/ProductCard";
import Image from "next/image";
import Link from "next/link";

const { Title, Paragraph, Text } = Typography;

const featuredProducts = [
  {
    id: "1",
    name: "Classic Vintage Denim Jacket",
    price: 89.99,
    salePrice: 69.99,
    image: "/images/product-1.png",
    category: "Outerwear",
    isNew: true,
  },
  {
    id: "2",
    name: "Retro High-Top Sneakers",
    price: 120.00,
    image: "/images/product-2.png",
    category: "Footwear",
    isNew: false,
  },
  {
    id: "3",
    name: "Oversized Graphic Tee",
    price: 35.00,
    image: "/images/product-1.png", // Reusing for demo
    category: "T-Shirts",
    isNew: true,
  },
  {
    id: "4",
    name: "Distressed Streetwear Jeans",
    price: 75.00,
    salePrice: 55.00,
    image: "/images/product-2.png", // Reusing for demo
    category: "Pants",
    isNew: false,
  },
];

export default function Home() {
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative h-[650px] w-full overflow-hidden bg-gray-900">
        <Image
          src="/images/hero.png"
          alt="Hero"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
          <div className="max-w-2xl text-white">
            <Text className="text-secondary font-bold uppercase tracking-[0.2em] block mb-4 animate-fadeIn">
              Sustainable & Stylish
            </Text>
            <Title className="!text-white !text-5xl md:!text-7xl !mb-6 leading-tight font-extrabold animate-slideUp">
              Discover Quality <br />
              <span className="text-primary italic">Pre-Loved</span> Fashion
            </Title>
            <Paragraph className="!text-gray-200 text-lg md:text-xl mb-8 max-w-lg leading-relaxed animate-fadeIn">
              Join the revolution of conscious style. Every piece tells a story, and now you can make it your own.
            </Paragraph>
            <Space size="middle" className="animate-fadeIn">
              <Link href="/products">
                <Button type="primary" size="large" className="h-14 px-10 text-lg rounded-full shadow-lg border-none">
                  Shop Now <ArrowRightOutlined />
                </Button>
              </Link>
              <Link href="/about">
                <Button ghost size="large" className="h-14 px-10 text-lg rounded-full hover:!text-primary hover:!border-primary">
                  Learn More
                </Button>
              </Link>
            </Space>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-[#fafafa]">
        <div className="container mx-auto px-4">
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <div className="flex items-center gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <RocketOutlined className="text-4xl text-primary" />
                <div>
                  <Title level={4} className="!mb-1">Fast Delivery</Title>
                  <Text type="secondary">Free shipping on orders over $100</Text>
                </div>
              </div>
            </Col>
            <Col xs={24} md={8}>
              <div className="flex items-center gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <SafetyOutlined className="text-4xl text-secondary" />
                <div>
                  <Title level={4} className="!mb-1">Secure Payment</Title>
                  <Text type="secondary">100% secure payment methods</Text>
                </div>
              </div>
            </Col>
            <Col xs={24} md={8}>
              <div className="flex items-center gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <SwapOutlined className="text-4xl text-orange-400" />
                <div>
                  <Title level={4} className="!mb-1">Easy Returns</Title>
                  <Text type="secondary">30-day money back guarantee</Text>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-xl">
              <Title level={2} className="!mb-3 font-extrabold tracking-tight">
                Featured Arrivals
              </Title>
              <Paragraph className="text-gray-500 text-lg">
                Freshly picked, high-quality thrift items curated just for you.
              </Paragraph>
            </div>
            <Link href="/products">
              <Button type="link" size="large" className="font-semibold p-0 group">
                Browse all products <ArrowRightOutlined className="group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <Row gutter={[32, 32]}>
            {featuredProducts.map((product) => (
              <Col xs={24} sm={12} lg={6} key={product.id}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Banner / Call to Action */}
      <section className="py-20 h-[400px] flex items-center justify-center relative overflow-hidden bg-primary mb-20 rounded-3xl mx-4 md:mx-12 lg:mx-20 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary/80 mix-blend-multiply opacity-50" />
        <div className="relative z-10 text-center text-white px-4">
          <Title className="!text-white !text-4xl md:!text-5xl !mb-6 font-bold">
            Up to 50% Off On Summer Collection
          </Title>
          <Paragraph className="!text-gray-100 text-xl mb-8 font-medium">
            Don't miss out on these exclusive deals. Limited time offer!
          </Paragraph>
          <Button size="large" className="h-14 px-12 text-lg font-bold bg-white text-primary rounded-full hover:scale-105 transition-transform border-none">
            Get The Deal
          </Button>
        </div>
      </section>
    </AppLayout>
  );
}
