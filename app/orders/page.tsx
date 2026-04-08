"use client";

import React from "react";
import AppLayout from "@/components/shared/AppLayout";
import { Table, Tag, Typography, Button, Row, Col, Card, Breadcrumb, Space, Divider } from "antd";
import { EyeOutlined, ShoppingCartOutlined, RedoOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Title, Text, Paragraph } = Typography;

import { useOrders } from "@/lib/hooks/useOrders";
import { Order } from "@/types";
import { formatPrice } from "@/lib/utils";

export default function OrdersPage() {
  const { data: orders, isLoading } = useOrders();

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string, bg: string }> = {
      shipped: { color: "#3e2321", bg: "#8ab4a8" },
      delivered: { color: "#3e2321", bg: "#8ab4a8" },
      pending: { color: "#3e2321", bg: "#f1b44c" },
      cancelled: { color: "white", bg: "#d96c4a" },
    };
    
    const config = statusMap[status.toLowerCase()] || { color: "white", bg: "#3e2321" };

    return (
      <span 
        style={{ backgroundColor: config.bg, color: config.color }}
        className="px-4 py-1 rounded-full font-black uppercase text-[9px] tracking-[0.15em] border-2 border-[#3e2321] shadow-sm inline-block"
      >
        {status}
      </span>
    );
  };

  const columns = [
    {
      title: "Order Ref",
      dataIndex: "id",
      key: "id",
      render: (text: number) => <Text className="font-black text-[#3e2321] uppercase tracking-tighter">#T-TREASURE-{text}</Text>,
    },
    {
      title: "Adoption Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (date: string) => <Text className="font-bold text-[#3e2321]/60 uppercase text-[10px]">{new Date(date).toLocaleDateString()}</Text>,
    },
    {
      title: "Value",
      dataIndex: "total_amount",
      key: "total_amount",
      render: (amount: string) => <Text className="font-black text-[#d96c4a] text-lg tracking-tighter">{formatPrice(amount)}</Text>,
    },
    {
      title: "Journey Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => getStatusTag(status),
    },
    {
      title: "",
      key: "action",
      render: (_: any, record: Order) => (
        <Space size="middle">
          <Link href={`/orders/${record.id}`}>
            <Button className="h-10 px-6 rounded-xl border-2 border-[#3e2321] font-black uppercase text-[10px] tracking-widest hover:!bg-[#3e2321] hover:!text-white transition-all shadow-sm">Details</Button>
          </Link>
        </Space>
      ),
    },
  ];


  return (
    <AppLayout>
      <div className="bg-[#fdf6e3] py-16 min-h-[calc(100vh-80px)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 halftone-bg opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumb 
            className="mb-12 font-black uppercase text-[10px] tracking-[0.2em]"
            items={[
              { title: <Link href="/" className="text-[#3e2321]/40 hover:text-[#3e2321]">Home</Link> },
              { title: <span className="text-[#3e2321]">My History</span> }
            ]}
          />


          <Row gutter={[40, 40]}>
            <Col xs={24}>
              <Card className="rounded-[3rem] border-4 border-[#3e2321] p-10 bg-white retro-shadow-sm overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 halftone-bg opacity-10" />
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                  <div className="max-w-xl">
                    <Title level={1} className="!mb-4 logo-retro !text-5xl uppercase tracking-tighter">Your Adventures</Title>
                    <Paragraph className="text-[#3e2321]/60 text-lg font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                      Every order is a new story. Track your magic deliveries and revisit your past discoveries right here.
                    </Paragraph>
                  </div>
                  <Link href="/products">
                    <Button 
                      type="primary" 
                      size="large" 
                      className="h-16 px-10 rounded-2xl font-black uppercase tracking-widest bg-[#d96c4a] border-4 border-[#3e2321] retro-shadow-sm flex items-center gap-3"
                    >
                      New Discovery <ShoppingCartOutlined />
                    </Button>
                  </Link>
                </div>

                <div className="overflow-hidden">
                  {isLoading ? (
                    <div className="h-64 flex flex-col items-center justify-center gap-4">
                      <div className="w-12 h-12 border-4 border-[#8ab4a8] border-t-transparent rounded-full animate-spin" />
                      <Text className="font-black uppercase tracking-widest text-[10px] text-[#3e2321]/40">Reliving History...</Text>
                    </div>
                  ) : (
                    <Table
                      columns={columns}
                      dataSource={orders}
                      pagination={{ pageSize: 5 }}
                      rowKey="id"
                      className="retro-table-history"
                    />
                  )}
                </div>

              </Card>
            </Col>
          </Row>

          <div className="mt-24 py-16 bg-[#8ab4a8] rounded-[3rem] border-4 border-[#3e2321] retro-shadow text-center px-12 mx-auto max-w-4xl relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 halftone-bg opacity-10" />
            <Title level={2} className="!mb-6 !text-[#3e2321] font-black uppercase tracking-tighter">Lost in your journey?</Title>
            <Paragraph className="text-[#3e2321]/70 font-bold text-lg mb-12 max-w-2xl mx-auto">Our Magic Support team is always ready to guide you back. Delivery issues or just want to say hi?</Paragraph>
            <Space size="large" className="flex-col sm:flex-row w-full sm:w-auto">
              <Button className="h-16 px-12 rounded-2xl font-black uppercase tracking-widest bg-white border-4 border-[#3e2321] retro-shadow-sm w-full sm:w-auto">SOS CONTACT</Button>
              <Button type="link" className="font-black uppercase tracking-[0.2em] text-[#3e2321] text-xs underline decoration-4 underline-offset-8">Visit FAQ Hub</Button>
            </Space>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .retro-table-history .ant-table-thead > tr > th {
          background-color: transparent !important;
          color: #3e2321;
          font-weight: 900;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 0.2em;
          padding: 24px;
          border-bottom: 4px solid #3e2321;
        }
        .retro-table-history .ant-table-tbody > tr > td {
          padding: 32px 24px;
          border-bottom: 2px solid rgba(62, 35, 33, 0.05);
        }
        .retro-table-history .ant-table-tbody > tr:hover > td {
          background-color: #fdf6e350 !important;
        }
      `}</style>

    </AppLayout>
  );
}
