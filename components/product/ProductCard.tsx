"use client";

import React from "react";
import { Card, Typography, Button, Badge, Space } from "antd";
import { ShoppingCartOutlined, EyeOutlined, HeartOutlined } from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";

const { Text, Title } = Typography;

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
  salePrice?: number;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card
      hoverable
      className="group overflow-hidden rounded-xl border-gray-100 shadow-sm transition-all hover:shadow-lg"
      cover={
        <div className="relative aspect-[4/5] overflow-hidden">
          {product.isNew && (
            <Badge.Ribbon text="NEW" color="green" className="z-10" />
          )}
          {product.salePrice && (
            <Badge.Ribbon text="SALE" color="red" className="z-10 top-12" />
          )}
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Link href={`/products/${product.id}`}>
              <Button shape="circle" icon={<EyeOutlined />} size="large" />
            </Link>
            <Button shape="circle" icon={<HeartOutlined />} size="large" />
            <Button
              shape="circle"
              type="primary"
              icon={<ShoppingCartOutlined />}
              size="large"
            />
          </div>
        </div>
      }
    >
      <div className="space-y-1">
        <Text type="secondary" className="text-xs uppercase tracking-wider font-semibold">
          {product.category}
        </Text>
        <Link href={`/products/${product.id}`}>
          <Title level={5} className="!mb-1 line-clamp-1 hover:text-primary transition-colors cursor-pointer">
            {product.name}
          </Title>
        </Link>
        <Space align="baseline">
          <Title level={4} className="!mb-0 text-primary">
            ${product.salePrice || product.price}
          </Title>
          {product.salePrice && (
            <Text delete type="secondary" className="text-xs">
              ${product.price}
            </Text>
          )}
        </Space>
      </div>
    </Card>
  );
}
