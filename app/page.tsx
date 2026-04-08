"use client";

import React from "react";
import AppLayout from "@/components/shared/AppLayout";
import { Typography, Button, Row, Col, Carousel, Card, Space } from "antd";
import { ArrowRightOutlined, RocketOutlined, SafetyOutlined, SwapOutlined } from "@ant-design/icons";
import ProductCard from "@/components/product/ProductCard";
import Image from "next/image";
import Link from "next/link";

const { Title, Paragraph, Text } = Typography;

import { useProducts } from "@/lib/hooks/useProducts";

export default function Home() {
  const { data, isLoading } = useProducts({ limit: 4 });
  const featuredProducts = data?.products || [];

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative min-h-[700px] w-full flex items-center pt-20 pb-12 overflow-hidden">
        {/* Halftone Overlay */}
        <div className="absolute top-0 right-0 w-64 h-64 halftone-bg -mr-10 -mt-10 rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 halftone-bg -ml-10 -mb-10 rounded-full" />

        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <Row gutter={[40, 60]} align="middle">
            {/* Left Side: The Subject */}
            <Col xs={24} lg={14}>
              <div className="relative animate-fadeInScale">
                <div className="absolute -inset-4 bg-[#8ab4a8] rounded-3xl opacity-10 blur-2xl" />
                <div className="relative aspect-[6/5] md:aspect-[4/3] w-full">
                  <Image
                    src="/hero-toy.png"
                    alt="Mystery Treasure Box"
                    fill
                    className="object-contain drop-shadow-2xl rotate-[-2deg]"
                    priority
                  />

                </div>
              </div>
            </Col>

            {/* Right Side: Typography & CTAs */}
            <Col xs={24} lg={10} className="text-center lg:text-left">
              <div className="max-w-xl mx-auto lg:mx-0">
                <Title className="!text-[#3e2321] !text-5xl md:!text-7xl !mb-6 font-black leading-[1.1] animate-slideUp">
                  Bulk Treasures <br /> Await!
                </Title>
                <Paragraph className="!text-[#3e2321]/80 text-xl md:text-2xl mb-10 leading-relaxed font-medium">
                  Discover curated joy with our playful soft toy bundles & surprise boxes.
                </Paragraph>
                
                <div className="mb-12">
                  <Link href="/products">
                    <Button 
                      type="primary" 
                      size="large" 
                      className="h-16 px-12 text-xl font-black bg-[#8ab4a8] border-4 border-[#3e2321] retro-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_rgba(62,35,33,1)] transition-all uppercase tracking-tighter"
                    >
                      SHOP BUNDLES NOW
                    </Button>
                  </Link>
                </div>

                {/* Category Cards Mini Row */}
                <div className="pt-10 border-t-4 border-[#3e2321]/10">
                  <Row gutter={[16, 16]}>
                    <Col xs={12} sm={8}>
                      <Link href="/products?category=Cuddly" className="group">
                        <div className="bg-white p-4 rounded-2xl border-2 border-[#8ab4a8] retro-shadow-sm group-hover:bg-[#8ab4a8]/10 transition-colors">
                          <Text className="block text-center font-black uppercase text-[10px] tracking-widest text-[#3e2321]">
                            Cuddly <br /> Companions
                          </Text>
                          <Text className="block text-center text-[10px] underline font-bold mt-2 opacity-60">SHOP NOW</Text>
                        </div>
                      </Link>
                    </Col>
                    <Col xs={12} sm={8}>
                      <Link href="/products?category=Mystery" className="group">
                        <div className="bg-white p-4 rounded-2xl border-2 border-[#d96c4a] retro-shadow-sm group-hover:bg-[#d96c4a]/10 transition-colors">
                          <Text className="block text-center font-black uppercase text-[10px] tracking-widest text-[#3e2321]">
                            Mystery <br /> Bundles
                          </Text>
                          <Text className="block text-center text-[10px] underline font-bold mt-2 opacity-60">SHOP NOW</Text>
                        </div>
                      </Link>
                    </Col>
                    <Col xs={24} sm={8}>
                      <Link href="/products?category=Vintage" className="group">
                        <div className="bg-white p-4 rounded-2xl border-2 border-[#f1b44c] retro-shadow-sm group-hover:bg-[#f1b44c]/10 transition-colors">
                          <Text className="block text-center font-black uppercase text-[10px] tracking-widest text-[#3e2321]">
                            Vintage <br /> Finds
                          </Text>
                          <Text className="block text-center text-[10px] underline font-bold mt-2 opacity-60">SHOP NOW</Text>
                        </div>
                      </Link>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-24 bg-white/40 border-y-4 border-[#3e2321]/5">
        <div className="container mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="bg-[#d96c4a] text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4 inline-block">Trending Toys</span>
              <Title level={2} className="!text-[#3e2321] !mb-3 font-black text-4xl md:text-6xl">
                Fresh Arrivals
              </Title>
              <Paragraph className="text-[#3e2321]/60 text-xl font-medium">
                Freshly picked, high-quality soft toys curated just for you.
              </Paragraph>
            </div>
            <Link href="/products">
              <Button 
                size="large" 
                className="font-black h-12 bg-white text-[#3e2321] border-2 border-[#3e2321] retro-shadow-sm flex items-center gap-2 hover:bg-[#3e2321] hover:text-white transition-all uppercase px-8"
              >
                BROWSE ALL PRODUCTS
              </Button>
            </Link>
          </div>
          
          {isLoading ? (
            <div className="h-96 flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 border-4 border-[#d96c4a] border-t-transparent rounded-full animate-spin" />
              <Text className="text-xl font-bold uppercase tracking-widest opacity-40">Loading Magic...</Text>
            </div>
          ) : (
            <Row gutter={[32, 40]}>
              {featuredProducts.map((product) => (
                <Col xs={12} sm={12} lg={6} key={product.id}>
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          )}

          <div className="mt-24 bg-[#d96c4a] p-12 rounded-[3rem] border-4 border-[#3e2321] retro-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 halftone-bg opacity-10" />
            <Row gutter={[40, 40]} align="middle">
              <Col xs={24} md={16} className="text-white">
                <Title className="!text-white !text-4xl md:!text-6xl !mb-4 font-black">
                  Join the Treasure Club!
                </Title>
                <Paragraph className="!text-white opacity-90 text-xl md:text-2xl font-medium">
                  Sustainable fun, one bundle at a time. Save up to 50% on your first mystery box.
                </Paragraph>
              </Col>
              <Col xs={24} md={8} className="text-center md:text-right">
                <Button className="h-16 px-12 text-xl font-black bg-white text-[#d96c4a] border-4 border-[#3e2321] retro-shadow hover:translate-y-[-4px] transition-all uppercase">
                  JOIN NOW
                </Button>
              </Col>
            </Row>
          </div>
        </div>
      </section>
      
      <style jsx global>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95) rotate(0deg); }
          to { opacity: 1; transform: scale(1) rotate(-2deg); }
        }
        .animate-fadeInScale {
          animation: fadeInScale 1s ease-out forwards;
        }
      `}</style>
    </AppLayout>
  );
}

