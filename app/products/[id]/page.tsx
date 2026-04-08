"use client";

import React, { useState } from "react";
import AppLayout from "@/components/shared/AppLayout";
import {
  Row,
  Col,
  Typography,
  Button,
  Rate,
  InputNumber,
  Divider,
  Tag,
  Space,
  Badge,
  Tabs,
  Breadcrumb,
} from "antd";
import {
  ShoppingCartOutlined,
  HeartOutlined,
  ShareAltOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const { Title, Text, Paragraph } = Typography;

import { useProduct } from "@/lib/hooks/useProducts";
import { useCart } from "@/lib/hooks/useCart";
import useAuthStore from "@/store/useAuthStore";
import { useRouter } from "next/navigation";

import { formatPrice } from "@/lib/utils";
import { getProductImage } from "@/lib/constants/productImages";


export default function ProductDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useAuthStore();
  
  const { data: product, isLoading } = useProduct(id);
  const { addToCart, isAdding } = useCart();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (product) {
      addToCart({ product_id: product.id, quantity });
    }
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="h-screen flex items-center justify-center">
          <Text type="secondary">Loading product details...</Text>
        </div>
      </AppLayout>
    );
  }

  if (!product) {
    return (
      <AppLayout>
        <div className="h-screen flex items-center justify-center">
          <Text type="secondary">Product not found.</Text>
        </div>
      </AppLayout>
    );
  }


  return (
    <AppLayout>
      <div className="bg-[#fdf6e3] py-6 md:py-16 min-h-[calc(100vh-80px)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 halftone-bg opacity-10" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <Breadcrumb 
            className="mb-8 hidden md:block"
            items={[
              { title: <Link href="/" className="font-bold text-[#3e2321]/60">Home</Link> },
              { title: <Link href="/products" className="font-bold text-[#3e2321]/60">Shop</Link> },
              { title: <span className="font-bold text-[#3e2321]">{product.category_name}</span> },
            ]}
          />

          <Row gutter={{ xs: 20, md: 80 }} align="top">
            <Col xs={24} lg={11}>
              <div className="relative group animate-fadeIn">
                <div className="absolute -inset-4 bg-[#d96c4a] rounded-[3rem] opacity-5 blur-2xl group-hover:opacity-10 transition-opacity" />
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border-4 border-[#3e2321] retro-shadow bg-white">
                  <Image src={getProductImage(product.name, product.image_url)} alt={product.name} fill className="object-cover" />
                </div>
              </div>
            </Col>

            <Col xs={24} lg={13}>
              <div className="max-w-xl lg:pl-6 pt-8 lg:pt-0">
                <Tag className="mb-6 bg-[#8ab4a8] text-white border-2 border-[#3e2321] rounded-full px-6 py-1 font-black uppercase tracking-widest text-[10px]">
                  {product.category_name}
                </Tag>
                <Title className="!mb-6 !text-[#3e2321] !text-4xl sm:!text-5xl md:!text-7xl font-black leading-tight">
                  {product.name}
                </Title>
                
                <Space wrap align="center" className="mb-10 p-4 bg-white/40 rounded-2xl border-2 border-[#3e2321]/5" split={<Divider type="vertical" className="h-4 border-[#3e2321]/20" />}>
                  <Space>
                    <Rate disabled defaultValue={4.5} allowHalf className="text-[#f1b44c]" />
                    <Text className="font-black text-[10px] uppercase tracking-widest text-[#3e2321]/40">(12 Reviews)</Text>
                  </Space>
                  <Text className={`font-black uppercase text-[10px] tracking-widest ${product.stock > 0 ? "text-[#8ab4a8]" : "text-[#d96c4a]"}`}>
                    {product.stock > 0 ? `Fresh in Stock (${product.stock})` : "Gone to a New Home"}
                  </Text>
                </Space>

                <div className="mb-10 inline-block px-10 py-4 bg-[#d96c4a] text-white border-4 border-[#3e2321] rounded-3xl retro-shadow rotate-[-1deg]">
                  <Title level={2} className="!mb-0 !text-white !text-3xl sm:!text-5xl font-black tracking-tighter">
                    {formatPrice(product.price)}
                  </Title>
                </div>

                <Paragraph className="text-[#3e2321]/80 text-lg md:text-xl leading-relaxed mb-12 font-medium">
                  {product.description}
                </Paragraph>

                <div className="mb-16 flex flex-wrap sm:flex-nowrap gap-6 items-end">
                  <div className="flex flex-col w-full sm:w-auto">
                    <Text className="mb-2 font-black uppercase text-[10px] tracking-widest text-[#3e2321]/40">Bundle Size</Text>
                    <InputNumber
                      min={1}
                      max={product.stock || 1}
                      disabled={product.stock <= 0}
                      value={quantity}
                      onChange={(val) => setQuantity(val as number)}
                      className="h-16 w-full sm:w-28 rounded-2xl border-2 border-[#3e2321] flex items-center text-xl font-black"
                    />
                  </div>
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined className="text-2xl" />}
                    onClick={handleAddToCart}
                    loading={isAdding}
                    disabled={product.stock <= 0}
                    className="flex-1 h-20 rounded-[2rem] font-black text-xl uppercase tracking-tighter border-4 border-[#3e2321] bg-[#8ab4a8] retro-shadow-sm hover:translate-y-[-2px] transition-all"
                    style={{ paddingBottom: '4px' }}
                  >
                    {product.stock > 0 ? "ADOPT NOW" : "RESERVED"}
                  </Button>

                  <Button
                    size="large"
                    icon={<HeartOutlined className="text-2xl" />}
                    className="h-20 w-20 rounded-[2rem] border-4 border-[#3e2321] flex items-center justify-center hover:bg-red-50 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-12 border-y-4 border-dashed border-[#3e2321]/10">
                  <div className="flex items-center gap-4 group">
                    <SafetyCertificateOutlined className="text-3xl text-[#8ab4a8] group-hover:scale-110 transition-transform" />
                    <Text className="font-black text-[10px] uppercase tracking-widest text-[#3e2321]">Safe & Soft</Text>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <ThunderboltOutlined className="text-3xl text-[#f1b44c] group-hover:scale-110 transition-transform" />
                    <Text className="font-black text-[10px] uppercase tracking-widest text-[#3e2321]">Fast Magic</Text>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <ShareAltOutlined className="text-3xl text-[#d96c4a] group-hover:scale-110 transition-transform" />
                    <Text className="font-black text-[10px] uppercase tracking-widest text-[#3e2321]">Happy Finds</Text>
                  </div>
                </div>
              </div>
            </Col>
          </Row>

          <div className="mt-24 md:mt-32">
            <Tabs
              defaultActiveKey="1"
              items={[
                {
                  key: "1",
                  label: <span className="px-6 py-4 text-xs font-black uppercase tracking-widest">History & Magic</span>,
                  children: (
                    <div className="py-12 text-[#3e2321]/70 text-lg md:text-xl leading-relaxed max-w-4xl font-medium">
                      <Title level={4} className="!text-[#3e2321] !text-2xl md:!text-3xl !mb-6 font-black uppercase">Why Pre-Loved Toys?</Title>
                      <Paragraph>
                        Every toy at Toy Treasure Co. has a story. By choosing pre-loved companions, you're giving them a second chance at adventure while saving thousands of gallons of water and reducing plastic waste. Our toys are professionally sanitized and quality-vetted for maximum playfulness.
                      </Paragraph>
                      <ul className="list-none pl-0 space-y-6 mt-12">
                        <li className="flex items-center gap-4"><div className="w-4 h-4 rounded-full bg-[#d96c4a] border-2 border-[#3e2321]" /> <span className="font-black uppercase text-sm tracking-widest">Sanitized & Safe</span></li>
                        <li className="flex items-center gap-4"><div className="w-4 h-4 rounded-full bg-[#8ab4a8] border-2 border-[#3e2321]" /> <span className="font-black uppercase text-sm tracking-widest">Eco-Conscious Joy</span></li>
                        <li className="flex items-center gap-4"><div className="w-4 h-4 rounded-full bg-[#f1b44c] border-2 border-[#3e2321]" /> <span className="font-black uppercase text-sm tracking-widest">Vetted for Cuddles</span></li>
                      </ul>
                    </div>
                  ),
                },
                {
                  key: "2",
                  label: <span className="px-6 py-4 text-xs font-black uppercase tracking-widest">Details</span>,
                  children: (
                    <div className="py-12">
                      <Row gutter={[24, 24]}>
                        {[
                          "Individual Vintage Charm",
                          "Expertly Refurbished",
                          "Sustainable Child-safe Materials",
                          "Cleaned & Sanitized",
                        ].map((feat, i) => (
                          <Col xs={24} sm={12} key={i}>
                            <div className="flex items-center gap-4 text-lg font-black uppercase text-[#3e2321] tracking-tight bg-white p-6 rounded-2xl border-2 border-[#3e2321]/5">
                              <div className="w-3 h-3 rounded-full bg-[#8ab4a8]" />
                              {feat}
                            </div>
                          </Col>
                        ))}
                      </Row>
                    </div>
                  ),
                },
              ]}
              className="retro-tabs"
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .retro-tabs .ant-tabs-nav::before {
          border-bottom: 4px solid rgba(62, 35, 33, 0.05);
        }
        .retro-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: #d96c4a !important;
        }
        .retro-tabs .ant-tabs-ink-bar {
          background: #d96c4a;
          height: 4px !important;
          border-radius: 4px;
        }
      `}</style>
    </AppLayout>
  );
}
