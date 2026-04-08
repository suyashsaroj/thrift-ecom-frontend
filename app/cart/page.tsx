"use client";

import React from "react";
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
  Empty,
} from "antd";
import { DeleteOutlined, ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/hooks/useCart";
import { getProductImage } from "@/lib/constants/productImages";


const { Title, Text } = Typography;

export default function CartPage() {
  const { cart, isLoading, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();

  const columns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
      render: (text: string, record: any) => (
        <div className="flex items-center gap-6">
          <div className="relative w-20 h-24 rounded-2xl overflow-hidden border-2 border-[#3e2321] retro-shadow-sm bg-white flex-shrink-0">
            <Image src={getProductImage(record.name, record.image_url)} alt={text} fill className="object-cover" />
          </div>
          <div>
            <Title level={5} className="!mb-1 font-black uppercase tracking-tight text-[#3e2321]">{text}</Title>
            <Text className="text-[10px] font-black uppercase tracking-widest text-[#8ab4a8]">Toy Treasure Certified</Text>
          </div>
        </div>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: string) => <Text className="font-black text-lg text-[#3e2321]">{formatPrice(price)}</Text>,
    },
    {
      title: "Qty",
      dataIndex: "quantity",
      key: "quantity",
      render: (qty: number, record: any) => (
        <InputNumber
          min={1}
          max={99}
          value={qty}
          onChange={(val) => updateQuantity({ cart_item_id: record.id, quantity: val as number })}
          className="rounded-xl h-12 w-20 flex items-center justify-center font-black border-2 border-[#3e2321]"
        />
      ),
    },
    {
      title: "Total",
      key: "total",
      render: (_: any, record: any) => (
        <Text className="font-black text-lg text-[#d96c4a]">
          {formatPrice(parseFloat(record.price) * record.quantity)}
        </Text>
      ),
    },
    {
      title: "",
      key: "action",
      render: (_: any, record: any) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined className="text-xl" />}
          onClick={() => removeFromCart(record.id)}
          className="hover:scale-125 transition-all text-[#3e2321]/40 hover:text-[#d96c4a]"
        />
      ),
    },
  ];

  const subtotal = cart?.total || 0;
  const shipping = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="h-screen flex items-center justify-center bg-[#fdf6e3]">
          <div className="flex flex-col items-center gap-6">
            <div className="w-16 h-16 border-4 border-[#d96c4a] border-t-transparent rounded-full animate-spin" />
            <Text className="font-black uppercase tracking-widest text-[#3e2321]/40">Gathering Treasures...</Text>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="bg-[#fdf6e3] py-16 min-h-[calc(100vh-80px)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 halftone-bg opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <Title level={1} className="!mb-2 logo-retro !text-5xl uppercase">Your Treasure Bag</Title>
                <Text className="font-black uppercase tracking-widest text-[10px] text-[#3e2321]/40">You have {cart?.items.length || 0} magic items ready for adoption</Text>
              </div>
              <Link href="/products" className="text-[#d96c4a] font-black uppercase text-xs tracking-widest flex items-center gap-3 hover:gap-5 transition-all group">
                Back to Shop <div className="group-hover:translate-x-2 transition-transform"><ArrowRightOutlined /></div>
              </Link>
            </div>

            <Row gutter={[40, 40]}>
              <Col xs={24} lg={16}>
                {/* Desktop Table */}
                <Card className="rounded-[2.5rem] shadow-xl border-4 border-[#3e2321] overflow-hidden p-0 hidden md:block retro-shadow-sm bg-white" bodyStyle={{ padding: 0 }}>
                  <Table
                    columns={columns}
                    dataSource={cart?.items || []}
                    pagination={false}
                    rowKey="id"
                    className="retro-table"
                  />
                </Card>

                {/* Mobile List */}
                <div className="md:hidden space-y-8">
                  {cart?.items.map((item) => (
                    <Card key={item.id} className="rounded-[2rem] border-2 border-[#3e2321] retro-shadow-sm bg-white overflow-hidden" styles={{ body: { padding: '24px' } }}>
                      <div className="flex gap-6">
                        <div className="relative w-24 h-32 rounded-2xl overflow-hidden border-2 border-[#3e2321] flex-shrink-0 bg-gray-50">
                          <Image src={getProductImage(item.name, item.image_url)} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <Title level={5} className="!mb-0 !text-base font-black uppercase tracking-tight pr-2 line-clamp-1">{item.name}</Title>
                              <Button 
                                type="text" 
                                danger 
                                icon={<DeleteOutlined />} 
                                size="small"
                                onClick={() => removeFromCart(item.id)}
                                className="text-[#3e2321]/40"
                              />
                            </div>
                            <Text className="font-black text-[#d96c4a] block mb-4 text-xs tracking-widest uppercase">
                              {formatPrice(item.price)}
                            </Text>
                          </div>
                          
                          <div className="flex justify-between items-center mt-auto bg-[#3e2321]/5 p-3 rounded-xl border-2 border-dashed border-[#3e2321]/10">
                            <InputNumber
                              min={1}
                              max={99}
                              value={item.quantity}
                              onChange={(val) => updateQuantity({ cart_item_id: item.id, quantity: val as number })}
                              className="rounded-lg h-9 w-20 flex items-center justify-center font-black border-2 border-[#3e2321] text-xs"
                            />
                            <Text className="font-black text-sm text-[#3e2321]">
                              {formatPrice(parseFloat(item.price) * item.quantity)}
                            </Text>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {(cart?.items.length || 0) === 0 && (
                  <Card className="rounded-[3rem] border-4 border-[#3e2321] p-20 text-center bg-white retro-shadow-sm border-dashed">
                    <Empty 
                      image={Empty.PRESENTED_IMAGE_SIMPLE} 
                      description={<span className="font-black uppercase tracking-widest text-[#3e2321]/40">Your bag is sadly empty!</span>} 
                    />
                    <Link href="/products">
                      <Button 
                        type="primary" 
                        size="large" 
                        className="mt-10 h-16 px-12 rounded-2xl font-black uppercase tracking-widest bg-[#d96c4a] border-4 border-[#3e2321] retro-shadow-sm"
                      >
                        Start Your Discovery
                      </Button>
                    </Link>
                  </Card>
                )}
              </Col>

              <Col xs={24} lg={8}>
                <Card className="rounded-[3rem] border-4 border-[#3e2321] p-10 sticky top-24 bg-[#8ab4a8] retro-shadow overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 halftone-bg opacity-10" />
                  <Title level={3} className="!mb-10 !text-[#3e2321] !text-3xl font-black uppercase tracking-tighter">Receipt</Title>
                  <div className="space-y-6 mb-10 text-sm">
                    <div className="flex justify-between items-center bg-white/20 p-4 rounded-xl border-2 border-[#3e2321]/10">
                      <Text className="font-black uppercase tracking-widest text-[10px] text-[#3e2321]">Subtotal</Text>
                      <Text className="font-black text-[#3e2321]">{formatPrice(subtotal)}</Text>
                    </div>
                    <div className="flex justify-between items-center p-4">
                      <Text className="font-black uppercase tracking-widest text-[10px] text-[#3e2321]/60">Shipping</Text>
                      <Text className="font-black text-[#3e2321] uppercase text-[10px] tracking-widest">FREE MAGIC</Text>
                    </div>
                    <div className="flex justify-between items-center p-4">
                      <Text className="font-black uppercase tracking-widest text-[10px] text-[#3e2321]/60">Tax (8%)</Text>
                      <Text className="font-black text-[#3e2321]">{formatPrice(tax)}</Text>
                    </div>
                    <div className="border-t-4 border-dashed border-[#3e2321]/20 my-8" />
                    <div className="flex justify-between items-baseline mb-12">
                      <Title level={3} className="!mb-0 !text-[#3e2321] !text-3xl font-black uppercase tracking-tighter">Total</Title>
                      <Title level={1} className="!mb-0 !text-[#3e2321] !text-4xl font-black tracking-tighter">{formatPrice(total)}</Title>
                    </div>
                    <Button
                      type="primary"
                      block
                      size="large"
                      className="h-20 rounded-[2.5rem] text-xl font-black uppercase tracking-tighter border-4 border-[#3e2321] bg-[#d96c4a] retro-shadow-sm hover:translate-y-[-2px] transition-all"
                      onClick={() => router.push("/checkout")}
                      disabled={!cart?.items.length}
                    >
                      ADOPT ALL
                    </Button>
                  </div>
                </Card>
              </Col>
            </Row>
          </div>
        </div>

        <style jsx global>{`
          .retro-table .ant-table-thead > tr > th {
            background-color: #fdf6e3 !important;
            color: #3e2321;
            font-weight: 900;
            text-transform: uppercase;
            font-size: 10px;
            letter-spacing: 0.2em;
            padding: 24px;
            border-bottom: 4px solid #3e2321;
          }
          .retro-table .ant-table-tbody > tr > td {
            padding: 32px 24px;
            border-bottom: 2px solid rgba(62, 35, 33, 0.05);
          }
           .retro-table .ant-table-tbody > tr:last-child > td {
            border-bottom: none;
          }
        `}</style>
      </div>
    </AppLayout>
  );
}

