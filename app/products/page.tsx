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
  Tag,
  Drawer,
} from "antd";

import { FilterOutlined, SearchOutlined } from "@ant-design/icons";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;

import { useProducts } from "@/lib/hooks/useProducts";
import { useCategories } from "@/lib/hooks/useCategories";

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const { data: categories } = useCategories();
  
  // Debounce search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1); // Reset to page 1 on new search
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading } = useProducts({
    page,
    limit: 12,
    search: debouncedSearch || undefined,
    category: selectedCategory === "All" ? undefined : selectedCategory,
    minPrice: priceRange[0],
    maxPrice: priceRange[1],
  });

  const products = data?.products || [];
  const total = data?.results || 0;

  const FilterContent = ({ isMobile = false }) => (
    <div className={`${isMobile ? 'p-0' : 'p-0'}`}>
      <div className="flex items-center justify-between mb-8 pb-4 border-b-4 border-[#3e2321]/5">
        <div className="flex items-center gap-3">
          <div className="bg-[#d96c4a]/10 p-2 rounded-xl">
            <FilterOutlined className="text-[#d96c4a] text-xl" />
          </div>
          <Title level={4} className="!mb-0 font-black uppercase tracking-tight text-[#3e2321]">Filters</Title>
        </div>
        {(searchTerm || selectedCategory !== "All" || priceRange[0] !== 0 || priceRange[1] !== 2000) && (
          <Button 
            type="link" 
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
              setPriceRange([0, 2000]);
              setPage(1);
            }}
            className="p-0 font-black text-[10px] uppercase tracking-widest text-[#d96c4a] underline"
          >
            Reset
          </Button>
        )}
      </div>

      <div className="space-y-10">
        <div>
          <Title level={5} className="!mb-4 font-black uppercase text-xs tracking-widest text-[#3e2321]/60">
             Search Toys
          </Title>
          <Input
            placeholder="Find magic..."
            prefix={<SearchOutlined className="text-[#3e2321]/40" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-14 rounded-2xl border-2 border-[#3e2321]/10 hover:border-[#d96c4a] focus:border-[#d96c4a] transition-all bg-[#fdf6e3]/50 font-bold"
            allowClear
          />
        </div>

        <div>
          <Title level={5} className="!mb-4 font-black uppercase text-xs tracking-widest text-[#3e2321]/60">Category</Title>
          <div className="flex flex-wrap gap-3">
             <Tag.CheckableTag
              checked={selectedCategory === "All"}
              onChange={(checked) => checked && setSelectedCategory("All")}
              className={`px-6 py-2 rounded-xl border-2 font-black uppercase text-[10px] tracking-widest transition-all cursor-pointer m-0
                ${selectedCategory === "All" 
                  ? 'bg-[#d96c4a] text-white border-[#3e2321] retro-shadow-sm scale-105' 
                  : 'bg-white text-[#3e2321]/40 border-[#3e2321]/10 hover:border-[#d96c4a]/30'}`}
            >
              All ({total})
            </Tag.CheckableTag>

            {categories?.map((cat) => (
              <Tag.CheckableTag
                key={cat.id}
                checked={selectedCategory === cat.name}
                onChange={(checked) => checked && setSelectedCategory(cat.name)}
                className={`px-6 py-2 rounded-xl border-2 font-black uppercase text-[10px] tracking-widest transition-all cursor-pointer m-0
                  ${selectedCategory === cat.name 
                    ? 'bg-[#d96c4a] text-white border-[#3e2321] retro-shadow-sm scale-105' 
                    : 'bg-white text-[#3e2321]/40 border-[#3e2321]/10 hover:border-[#d96c4a]/30'}`}
              >
                {cat.name} ({cat.productCount || 0})
              </Tag.CheckableTag>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-6">
            <Title level={5} className="!mb-0 font-black uppercase text-xs tracking-widest text-[#3e2321]/60">Price</Title>
            <Text className="font-black text-[#d96c4a] bg-[#d96c4a]/5 px-3 py-1 rounded-lg text-xs border border-[#d96c4a]/20">
              {formatPrice(priceRange[0])} — {formatPrice(priceRange[1])}
            </Text>
          </div>
          <Slider
            range
            value={priceRange}
            max={2000}
            step={50}
            tooltip={{ formatter: (val) => formatPrice(val || 0) }}
            onChange={(val) => setPriceRange(val as [number, number])}
            className="retro-slider"
          />
        </div>
      </div>

      {!isMobile && (
        <div className="mt-12 pt-10 border-t-4 border-dashed border-[#3e2321]/10">
          <div className="bg-[#8ab4a8] p-8 rounded-[2rem] text-[#3e2321] border-[3px] border-[#3e2321] retro-shadow-sm relative overflow-hidden group">
            <div className="relative z-10">
              <span className="logo-retro text-2xl block mb-2">MYSTERY BOX</span>
              <Paragraph className="text-[#3e2321]/80 !mb-6 text-sm font-bold uppercase tracking-tight">Get surprise plushies in every box!</Paragraph>
              <Button size="small" className="h-10 px-6 rounded-xl font-black border-2 border-[#3e2321] shadow-sm uppercase text-[10px] tracking-widest bg-white">Explore</Button>
            </div>
            <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-125 transition-transform duration-700 rotate-[15deg]">
              <FilterOutlined style={{ fontSize: '120px' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );


  return (
    <AppLayout>
      <div className="bg-gray-50 py-6 md:py-16 min-h-[calc(100vh-80px)]">
        <div className="container mx-auto px-4 md:px-8">
          <Breadcrumb 
            className="mb-8 hidden md:block"
            items={[
              { title: <Link href="/">Home</Link> },
              { title: "Shop" }
            ]}
          />

          <div className="lg:hidden mb-6">
            <Button 
              block 
              size="large" 
              icon={<FilterOutlined />} 
              onClick={() => setIsFilterDrawerOpen(true)}
              className="h-14 rounded-2xl font-bold shadow-sm"
            >
              Filters & Sort
            </Button>
          </div>

          <Row gutter={[40, 40]}>
            {/* Desktop Sidebar Filters */}
            <Col xs={0} lg={6}>
              <Card 
                className="rounded-3xl shadow-xl border-gray-100 sticky top-24 overflow-hidden"
                styles={{ body: { padding: '32px' } }}
              >
                <FilterContent />
              </Card>
            </Col>

            {/* Product Grid */}
            <Col xs={24} lg={18}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                <Title level={2} className="!mb-0 font-extrabold tracking-tight text-2xl md:text-3xl">
                  {selectedCategory === "All" ? "All Products" : selectedCategory}
                </Title>
                <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                  <Text type="secondary" className="font-semibold text-sm whitespace-nowrap">{total} Items Found</Text>
                  <Select defaultValue="newest" className="w-40 md:w-48">
                    <Option value="newest">Newest First</Option>
                    <Option value="lowToHigh">Price: Low - High</Option>
                    <Option value="highToLow">Price: High - Low</Option>
                  </Select>
                </div>
              </div>

              {isLoading ? (
                <div className="h-96 flex items-center justify-center">
                  <Text type="secondary" className="text-lg">Discovering magic...</Text>
                </div>
              ) : (
                <>
                  <Row gutter={{ xs: 16, sm: 24, md: 32 }}>
                    {products.map((product) => (
                      <Col xs={12} sm={12} md={8} xl={8} key={product.id}>
                        <ProductCard product={product} />
                      </Col>
                    ))}
                  </Row>

                  {products.length === 0 && (
                    <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-gray-100">
                      <Empty description="No products found matching your filters" />
                      <Button type="primary" className="mt-8 h-12 px-10 rounded-full font-bold" onClick={() => {
                        setSearchTerm("");
                        setSelectedCategory("All");
                        setPriceRange([0, 2000]);
                      }}>Clear All Filters</Button>
                    </div>
                  )}

                  <div className="mt-16 flex justify-center">
                    <Pagination
                      current={page}
                      total={total}
                      pageSize={12}
                      onChange={(p) => setPage(p)}
                      className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100"
                    />

                  </div>
                </>
              )}
            </Col>
          </Row>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <Drawer
        title="Filter Products"
        placement="bottom"
        height="85vh"
        onClose={() => setIsFilterDrawerOpen(false)}
        open={isFilterDrawerOpen}
        styles={{ 
          header: { borderBottom: '1px solid #f3f4f6', padding: '24px' },
          body: { padding: '32px' } 
        }}
        className="rounded-t-3xl overflow-hidden"
      >
        <FilterContent isMobile={true} />
        <div className="mt-12 sticky bottom-0 bg-white pt-4 pb-8">
          <Button 
            type="primary" 
            block 
            size="large" 
            className="h-14 rounded-2xl font-bold shadow-xl"
            onClick={() => setIsFilterDrawerOpen(false)}
          >
            Show {total} Results
          </Button>
        </div>
      </Drawer>
    </AppLayout>
  );
}
