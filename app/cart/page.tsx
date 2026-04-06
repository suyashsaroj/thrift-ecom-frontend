"use client";

import React, { useState } from "react";
import AppLayout from "@/components/shared/AppLayout";
import {
  Table,
  Typography,
  InputNumber,
  Button,
  Row,
  Col,
  Card,
  Divider,
  Tag,
  Breadcrumb,
  Empty,
  Space,
} from "antd";
import { DeleteOutlined, ArrowRightOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";

const { Title, Text, Paragraph } = Typography;

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  color: string;
  size: string;
}

const MOCK_CART_ITEMS: CartItem[] = [
  { id: "1", name: "Classic Vintage Denim Jacket", price: 69.99, image: "/images/product-1.png", quantity: 1, color: "Blue", size: "M" },
  { id: "2", name: "Retro High-Top Sneakers", price: 120.00, image: "/images/product-2.png", quantity: 1, color: "White/Red", size: "42" },
];

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(MOCK_CART_ITEMS);

  const updateQuantity = (id: string, qty: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? 15 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const columns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "product",
      render: (_: any, record: CartItem) => (
        <div className="flex items-center gap-4 py-2">
          <div className="relative w-20 h-24 overflow-hidden rounded-lg mr-4 flex-shrink-0">
            <Image src={record.image} alt={record.name} fill className="object-cover" />
          </div>
          <div>
            <Link href={`/products/${record.id}`}>
              <Title level={5} className="!mb-1 hover:text-primary cursor-pointer">{record.name}</Title>
            </Link>
            <div className="flex gap-4 items-center">
              <Text type="secondary">Color: <span className="font-semibold text-gray-700">{record.color}</span></Text>
              <Text type="secondary">Size: <span className="font-semibold text-gray-700">{record.size}</span></Text>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => <Text className="font-semibold text-lg">${price.toFixed(2)}</Text>,
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      render: (qty: number, record: CartItem) => (
        <InputNumber
          min={1}
          max={10}
          value={qty}
          onChange={(val) => updateQuantity(record.id, val as number)}
          className="rounded-lg h-10 flex items-center"
        />
      ),
    },
    {
      title: "Subtotal",
      key: "subtotal",
      render: (_: any, record: CartItem) => (
        <Text className="font-bold text-lg text-primary">
          ${(record.price * record.quantity).toFixed(2)}
        </Text>
      ),
    },
    {
      title: "",
      key: "action",
      render: (_: any, record: CartItem) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined className="text-xl" />}
          onClick={() => removeItem(record.id)}
          className="hover:scale-110 transition-transform"
        />
      ),
    },
  ];

  return (
    <AppLayout>
      <div className="bg-gray-50 py-12 min-h-[calc(100vh-80px)]">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-10 text-lg">
            <Breadcrumb.Item><Link href="/">Home</Link></Breadcrumb.Item>
            <Breadcrumb.Item>Cart</Breadcrumb.Item>
          </Breadcrumb>

          <Title level={2} className="!mb-12 font-extrabold tracking-tight">Shopping Your Cart</Title>

          {items.length > 0 ? (
            <Row gutter={[40, 40]}>
              <Col xs={24} lg={16}>
                <Card className="rounded-2xl shadow-sm border-gray-100 overflow-hidden">
                  <Table
                    columns={columns}
                    dataSource={items}
                    pagination={false}
                    rowKey="id"
                    className="ant-table-custom"
                  />
                  <div className="p-8 border-t bg-gray-50 flex justify-between items-center">
                    <Link href="/products">
                      <Button icon={<ArrowLeftOutlined />} size="large" className="rounded-lg h-12 px-8 font-semibold">
                        Continue Shopping
                      </Button>
                    </Link>
                    <Space size="large">
                      <Button type="text" danger className="font-bold" onClick={() => setItems([])}>
                        Remove All Items
                      </Button>
                    </Space>
                  </div>
                </Card>
              </Col>

              <Col xs={24} lg={8}>
                <Card className="rounded-2xl shadow-sm border-gray-100 p-8 sticky top-24">
                  <Title level={4} className="!mb-8">Order Summary</Title>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center text-lg">
                      <Text type="secondary" className="font-medium">Subtotal</Text>
                      <Text className="font-bold">${subtotal.toFixed(2)}</Text>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                      <Text type="secondary" className="font-medium">Shipping</Text>
                      <Text className="font-bold text-green-500">${shipping.toFixed(2)}</Text>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                      <Text type="secondary" className="font-medium">Tax Estimates (8%)</Text>
                      <Text className="font-bold">${tax.toFixed(2)}</Text>
                    </div>

                    <Divider className="my-8" />

                    <div className="flex justify-between items-baseline mb-10">
                      <Title level={3} className="!mb-0">Total</Title>
                      <Title level={3} className="!mb-0 !text-primary">${total.toFixed(2)}</Title>
                    </div>

                    <Link href="/checkout">
                      <Button type="primary" block size="large" className="h-16 rounded-xl text-lg font-bold shadow-xl">
                        Checkout Securely <ArrowRightOutlined />
                      </Button>
                    </Link>

                    <div className="mt-10 text-center bg-blue-50 p-6 rounded-xl border border-blue-100">
                      <Title level={5} className="!text-blue-600 !mb-2 uppercase text-xs tracking-widest font-extrabold">Exclusive Offer</Title>
                      <Paragraph className="!mb-0 text-blue-700">Get free shipping on your next order!</Paragraph>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          ) : (
            <div className="bg-white p-24 rounded-3xl shadow-sm border-dashed border-2 border-gray-200 text-center">
              <Empty
                image="/images/empty-cart.png" // Fallback if image not generated
                imageStyle={{ height: 200 }}
                description={
                  <div className="max-w-md mx-auto">
                    <Title level={3} className="!mt-8 !mb-4">Your cart is empty</Title>
                    <Paragraph className="text-lg text-gray-500 mb-10">Looks like you haven't added anything to your cart yet. Let's go finding some amazing thrift items!</Paragraph>
                    <Link href="/products">
                      <Button type="primary" size="large" className="h-14 px-12 rounded-full font-bold shadow-lg">
                        Browse New Arrivals
                      </Button>
                    </Link>
                  </div>
                }
              />
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .ant-table-custom .ant-table-thead > tr > th {
          background-color: #f9fafb !important;
          color: #6b7280;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.1em;
          padding: 24px;
        }
        .ant-table-custom .ant-table-tbody > tr > td {
          padding: 24px;
          border-bottom: 1px solid #f3f4f6;
        }
      `}</style>
    </AppLayout>
  );
}
