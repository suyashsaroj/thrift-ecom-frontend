"use client";

import React, { useState } from "react";
import AppLayout from "@/components/shared/AppLayout";
import {
  Row,
  Col,
  Typography,
  Input,
  Select,
  Slider,
  Card,
  Breadcrumb,
  Empty,
  Button,
  Pagination,
  Space,
} from "antd";
import { FilterOutlined, SearchOutlined } from "@ant-design/icons";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

// Mock data
const ALL_PRODUCTS = [
  { id: "1", name: "Classic Vintage Denim Jacket", price: 89.99, salePrice: 69.99, image: "/images/product-1.png", category: "Outerwear", isNew: true },
  { id: "2", name: "Retro High-Top Sneakers", price: 120.00, image: "/images/product-2.png", category: "Footwear", isNew: false },
  { id: "3", name: "Oversized Graphic Tee", price: 35.00, image: "/images/product-1.png", category: "T-Shirts", isNew: true },
  { id: "4", name: "Distressed Streetwear Jeans", price: 75.00, salePrice: 55.00, image: "/images/product-2.png", category: "Pants", isNew: false },
  { id: "5", name: "Vintage Leather Boots", price: 150.00, image: "/images/product-1.png", category: "Footwear", isNew: false },
  { id: "6", name: "Classic Bandana Set", price: 15.00, image: "/images/product-2.png", category: "Accessories", isNew: true },
  { id: "7", name: "Striped Vintage Polo", price: 45.00, image: "/images/product-1.png", category: "T-Shirts", isNew: false },
  { id: "8", name: "Woolen Overcoat", price: 210.00, image: "/images/product-2.png", category: "Outerwear", isNew: false },
];

export default function ProductsPage() {
  const [loading, setLoading] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [category, setCategory] = useState("All");

  return (
    <AppLayout>
      <div className="bg-gray-50 py-10">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-8">
            <Breadcrumb.Item><Link href="/">Home</Link></Breadcrumb.Item>
            <Breadcrumb.Item>Shop</Breadcrumb.Item>
          </Breadcrumb>

          <Row gutter={[32, 32]}>
            {/* Sidebar Filters */}
            <Col xs={24} lg={6}>
              <Card className="rounded-2xl shadow-sm border-gray-100 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <FilterOutlined className="text-primary text-xl" />
                  <Title level={4} className="!mb-0">Filters</Title>
                </div>

                <div className="mb-8">
                  <Title level={5} className="!mb-4">Search</Title>
                  <Search
                    placeholder="Search products..."
                    onSearch={(value) => console.log(value)}
                    className="w-full"
                  />
                </div>

                <div className="mb-8">
                  <Title level={5} className="!mb-4">Category</Title>
                  <Select
                    defaultValue="All"
                    className="w-full"
                    onChange={(val) => setCategory(val)}
                  >
                    <Option value="All">All Categories</Option>
                    <Option value="Outerwear">Outerwear</Option>
                    <Option value="Footwear">Footwear</Option>
                    <Option value="T-Shirts">T-Shirts</Option>
                    <Option value="Pants">Pants</Option>
                    <Option value="Accessories">Accessories</Option>
                  </Select>
                </div>

                <div className="mb-8">
                  <Title level={5} className="!mb-4">Price Range</Title>
                  <Slider
                    range
                    defaultValue={[0, 500]}
                    max={500}
                    onChange={(val) => setPriceRange(val as [number, number])}
                  />
                  <div className="flex justify-between items-center mt-2">
                    <Text type="secondary">${priceRange[0]}</Text>
                    <Text type="secondary">${priceRange[1]}</Text>
                  </div>
                </div>

                <Button type="primary" block className="h-10 rounded-lg">
                  Clear Filters
                </Button>
              </Card>
            </Col>

            {/* Product Grid */}
            <Col xs={24} lg={18}>
              <div className="flex justify-between items-center mb-10">
                <Title level={3} className="!mb-0 font-bold">
                  {category === "All" ? "All Products" : category}
                </Title>
                <div className="flex items-center gap-4">
                  <Text type="secondary" className="font-semibold">{ALL_PRODUCTS.length} Items Found</Text>
                  <Select defaultValue="newest" style={{ width: 150 }}>
                    <Option value="newest">Newest First</Option>
                    <Option value="lowToHigh">Price: Low to High</Option>
                    <Option value="highToLow">Price: High to Low</Option>
                  </Select>
                </div>
              </div>

              <Row gutter={[24, 24]}>
                {ALL_PRODUCTS.map((product) => (
                  <Col xs={24} sm={12} xl={8} key={product.id}>
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>

              {ALL_PRODUCTS.length === 0 && (
                <Empty description="No products found matching your filters" className="py-20" />
              )}

              <div className="mt-16 flex justify-center">
                <Pagination
                  defaultCurrent={1}
                  total={50}
                  pageSize={12}
                  className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                />
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </AppLayout>
  );
}
