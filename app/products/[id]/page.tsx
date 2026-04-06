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

export default function ProductDetailPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");

  // Mock product data
  const product = {
    id,
    name: "Classic Vintage Denim Jacket",
    price: 89.99,
    salePrice: 69.99,
    description: "This authentic vintage denim jacket from the late 90s features a unique wash and custom patches. Perfect for a relaxed, streetwear look. Each piece is unique and has its own story to tell.",
    images: ["/images/product-1.png", "/images/product-2.png"],
    category: "Outerwear",
    rating: 4.5,
    reviews: 12,
    stock: 5,
    sizes: ["S", "M", "L", "XL"],
    features: [
      "100% Cotton Denim",
      "Vintage Wash",
      "Oversized Fit",
      "Sustainable Choice",
    ],
  };

  return (
    <AppLayout>
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-10 text-lg">
            <Breadcrumb.Item><Link href="/">Home</Link></Breadcrumb.Item>
            <Breadcrumb.Item><Link href="/products">Shop</Link></Breadcrumb.Item>
            <Breadcrumb.Item>{product.category}</Breadcrumb.Item>
            <Breadcrumb.Item>Product Detail</Breadcrumb.Item>
          </Breadcrumb>

          <Row gutter={[60, 40]}>
            <Col xs={24} lg={12}>
              <div className="space-y-6">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                </div>
                <Row gutter={20}>
                  {product.images.map((img, idx) => (
                    <Col span={6} key={idx}>
                      <div className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 cursor-pointer hover:border-primary transition-all">
                        <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" />
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </Col>

            <Col xs={24} lg={12}>
              <div className="max-w-xl">
                <Tag color="blue" className="mb-4 uppercase tracking-widest font-bold px-4 py-1 rounded-full">Vintage Collection</Tag>
                <Title className="!mb-4 !text-4xl md:!text-5xl font-extrabold tracking-tight">{product.name}</Title>
                
                <Space align="center" className="mb-8" split={<Divider type="vertical" className="h-4" />}>
                  <Space>
                    <Rate disabled defaultValue={product.rating} allowHalf className="text-sm" />
                    <Text type="secondary" className="font-semibold">({product.reviews} Reviews)</Text>
                  </Space>
                  <Text type="success" className="font-bold uppercase text-xs tracking-widest">In Stock ({product.stock})</Text>
                </Space>

                <div className="mb-10 p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-baseline gap-6">
                  <Title level={2} className="!mb-0 !text-primary !text-4xl">${product.salePrice || product.price}</Title>
                  {product.salePrice && (
                    <Text delete type="secondary" className="text-xl font-medium">${product.price}</Text>
                  )}
                  <Badge count={`SAVE $${(product.price - (product.salePrice || product.price)).toFixed(2)}`} className="ml-auto" style={{ backgroundColor: '#52c41a' }} />
                </div>

                <Paragraph className="text-gray-500 text-lg leading-relaxed mb-10">
                  {product.description}
                </Paragraph>

                <div className="mb-10">
                  <Title level={5} className="!mb-4">Select Size</Title>
                  <Space size="middle">
                    {product.sizes.map((size) => (
                      <Button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        type={selectedSize === size ? "primary" : "default"}
                        className={`w-14 h-14 rounded-xl font-bold flex items-center justify-center transition-all ${selectedSize === size ? "shadow-lg shadow-blue-100" : "hover:border-primary"}`}
                      >
                        {size}
                      </Button>
                    ))}
                  </Space>
                </div>

                <div className="mb-12 flex gap-4">
                  <div className="flex flex-col">
                    <Text className="mb-2 font-bold text-xs uppercase text-gray-400">Qty</Text>
                    <InputNumber
                      min={1}
                      max={product.stock}
                      value={quantity}
                      onChange={(val) => setQuantity(val as number)}
                      className="h-14 w-24 rounded-xl flex items-center text-lg font-bold"
                    />
                  </div>
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined className="text-xl" />}
                    className="flex-1 h-16 rounded-2xl font-bold text-lg shadow-xl shadow-blue-100 mt-auto"
                  >
                    Add to Cart
                  </Button>
                  <Button
                    size="large"
                    icon={<HeartOutlined className="text-xl" />}
                    className="h-16 w-16 rounded-2xl flex items-center justify-center mt-auto"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-10 border-t border-gray-100">
                  <div className="flex items-center gap-4 text-gray-500">
                    <SafetyCertificateOutlined className="text-2xl text-green-500" />
                    <Text className="font-semibold">Secured Payment</Text>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500">
                    <ThunderboltOutlined className="text-2xl text-orange-400" />
                    <Text className="font-semibold">Fast Shipping</Text>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500">
                    <ShareAltOutlined className="text-2xl text-blue-400" />
                    <Text className="font-semibold">Easy Returns</Text>
                  </div>
                </div>
              </div>
            </Col>
          </Row>

          <div className="mt-24">
            <Tabs
              defaultActiveKey="1"
              items={[
                {
                  key: "1",
                  label: <span className="px-6 py-4 text-lg font-bold">Sustainability Info</span>,
                  children: (
                    <div className="py-10 text-gray-500 text-lg leading-relaxed max-w-4xl">
                      <Title level={4}>Why Thrift?</Title>
                      <Paragraph>
                        Every thrift item you purchase saves approximately 1,500 gallons of water used in manufacturing new clothes. By choosing pre-loved items, you're directly reducing landfill waste and minimizing your carbon footprint. This jacket has been professionally cleaned and inspected for quality.
                      </Paragraph>
                      <ul className="list-disc pl-6 space-y-4 font-medium mt-10">
                        <li>Ethically Sourced</li>
                        <li>Reduced Chemical Waste</li>
                        <li>Support Circular Economy</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  key: "2",
                  label: <span className="px-6 py-4 text-lg font-bold">Product Features</span>,
                  children: (
                    <div className="py-10">
                      <Row gutter={[40, 40]}>
                        {product.features.map((feat, i) => (
                          <Col span={12} key={i}>
                            <div className="flex items-center gap-4 text-lg font-medium text-gray-700">
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              {feat}
                            </div>
                          </Col>
                        ))}
                      </Row>
                    </div>
                  ),
                },
              ]}
              className="custom-tabs"
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-tabs .ant-tabs-nav::before {
          border-bottom: 2px solid #f3f4f6;
        }
        .custom-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: #1890ff !important;
        }
        .custom-tabs .ant-tabs-ink-bar {
          background: #1890ff;
          height: 3px !important;
        }
      `}</style>
    </AppLayout>
  );
}
