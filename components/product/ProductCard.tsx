"use client";

import React from "react";
import { Card, Typography, Button, Badge, Space } from "antd";
import { ShoppingCartOutlined, EyeOutlined, HeartOutlined } from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";

const { Text, Title } = Typography;

import { Product } from "@/types";
import { useCart } from "@/lib/hooks/useCart";
import useAuthStore from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { getProductImage } from "@/lib/constants/productImages";


export default function ProductCard({ product }: { product: Product }) {


  const { addToCart, isAdding } = useCart();
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    addToCart({ product_id: product.id, quantity: 1 });
  };

  return (
    <Card
      hoverable
      className="group overflow-hidden rounded-[2rem] border-2 border-[#3e2321] retro-shadow-sm transition-all hover:translate-y-[-4px] h-full flex flex-col bg-white"
      styles={{ body: { padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 } }}
      cover={
        <Link href={`/products/${product.id}`}>
          <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 border-b-2 border-[#3e2321]">
            {product.is_featured && (
              <div className="absolute top-4 left-4 z-10 bg-[#f1b44c] text-[#3e2321] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-[#3e2321] rotate-[-5deg] shadow-sm">
                FEATURED
              </div>
            )}
            <Image
              src={getProductImage(product.name, product.image_url)}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 flex items-center justify-center gap-4 bg-[#3e2321]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-[2px]">
              <Button 
                shape="circle" 
                icon={<EyeOutlined />} 
                size="large" 
                className="border-2 border-[#3e2321] hover:!bg-[#8ab4a8] hover:!text-white transition-all shadow-sm"
              />
              <Button 
                shape="circle" 
                type="primary"
                icon={<ShoppingCartOutlined />}
                size="large"
                loading={isAdding}
                onClick={handleAddToCart}
                className="bg-[#d96c4a] border-2 border-[#3e2321] hover:!bg-[#3e2321] shadow-sm scale-110"
              />
            </div>
          </div>
        </Link>
      }
    >
      <div className="space-y-2 flex-1 relative">
        <Text className="text-[10px] uppercase tracking-[0.2em] font-black text-[#3e2321]/40">
          {product.category_name}
        </Text>
        <Link href={`/products/${product.id}`}>
          <Title level={5} className="!mb-2 line-clamp-1 hover:text-[#d96c4a] transition-colors cursor-pointer font-black uppercase tracking-tight text-[#3e2321]">
            {product.name}
          </Title>
        </Link>
        <div className="pt-2 flex justify-between items-end">
          <Title level={4} className="!mb-0 !text-[#d96c4a] !text-2xl font-black tracking-tighter">
            {formatPrice(product.price)}
          </Title>
          <Button 
            icon={<HeartOutlined />} 
            type="text" 
            className="text-[#3e2321]/40 hover:text-red-500 transition-colors p-0 h-auto" 
          />
        </div>
      </div>
    </Card>

  );
}

