"use client";

import React from "react";
import AppLayout from "@/components/shared/AppLayout";
import { Table, Tag, Typography, Button, Row, Col, Card, Breadcrumb, Space, Divider } from "antd";
import { EyeOutlined, ShoppingCartOutlined, RedoOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Title, Text, Paragraph } = Typography;

interface Order {
  id: string;
  date: string;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: number;
}

const MOCK_ORDERS: Order[] = [
  { id: "#ORD-12345", date: "2026-04-01", total: 90.59, status: "Shipped", items: 2 },
  { id: "#ORD-12340", date: "2026-03-25", total: 150.00, status: "Delivered", items: 3 },
  { id: "#ORD-12338", date: "2026-03-10", total: 45.00, status: "Cancelled", items: 1 },
];

export default function OrdersPage() {
  const getStatusTag = (status: string) => {
    switch (status) {
      case "Shipped":
        return <Tag color="blue" className="px-4 py-1 rounded-full font-bold uppercase text-[10px] tracking-widest">{status}</Tag>;
      case "Delivered":
        return <Tag color="green" className="px-4 py-1 rounded-full font-bold uppercase text-[10px] tracking-widest">{status}</Tag>;
      case "Processing":
        return <Tag color="orange" className="px-4 py-1 rounded-full font-bold uppercase text-[10px] tracking-widest">{status}</Tag>;
      case "Cancelled":
        return <Tag color="red" className="px-4 py-1 rounded-full font-bold uppercase text-[10px] tracking-widest">{status}</Tag>;
      default:
        return <Tag color="blue">{status}</Tag>;
    }
  };

  const columns = [
    {
      title: "Order ID",
      dataIndex: "id",
      key: "id",
      render: (text: string) => <Text className="font-bold text-gray-700">{text}</Text>,
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date: string) => <Text type="secondary">{date}</Text>,
    },
    {
      title: "Items",
      dataIndex: "items",
      key: "items",
      render: (count: number) => <Text className="font-semibold">{count} Items</Text>,
    },
    {
      title: "Total Amount",
      dataIndex: "total",
      key: "total",
      render: (total: number) => <Text className="font-extrabold text-blue-600">${total.toFixed(2)}</Text>,
    },
    {
      title: "Status",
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
            <Button icon={<EyeOutlined />} className="rounded-lg h-10 px-4 font-semibold hover:!border-primary">Details</Button>
          </Link>
          <Button icon={<RedoOutlined />} className="rounded-lg h-10 px-4 font-semibold">Track</Button>
        </Space>
      ),
    },
  ];

  return (
    <AppLayout>
      <div className="bg-gray-50 py-16 min-h-[calc(100vh-80px)] font-sans">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-10 text-lg">
            <Breadcrumb.Item><Link href="/">Home</Link></Breadcrumb.Item>
            <Breadcrumb.Item>My Orders</Breadcrumb.Item>
          </Breadcrumb>

          <Row gutter={[40, 40]}>
            <Col xs={24}>
              <Card className="rounded-3xl shadow-xl border-gray-100 overflow-hidden p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
                  <div className="max-w-xl">
                    <Title level={1} className="!mb-4 !text-4xl font-extrabold tracking-tight">Order History</Title>
                    <Paragraph className="text-gray-500 text-lg font-medium leading-relaxed">
                      Track and manage all your recent orders. Here you can find details about your shipping status, delivery dates, and order invoices.
                    </Paragraph>
                  </div>
                  <Link href="/products">
                    <Button type="primary" size="large" className="h-14 px-10 rounded-full font-bold shadow-lg shadow-blue-200">
                      Browse New Arrivals <ShoppingCartOutlined />
                    </Button>
                  </Link>
                </div>

                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
                  <Table
                    columns={columns}
                    dataSource={MOCK_ORDERS}
                    pagination={{ pageSize: 5 }}
                    rowKey="id"
                    className="ant-table-custom"
                  />
                </div>
              </Card>
            </Col>
          </Row>

          <div className="mt-20 py-16 bg-white rounded-3xl shadow-sm border border-gray-100 text-center px-12 mx-auto max-w-4xl">
            <Title level={3} className="!mb-4">Need help with your orders?</Title>
            <Paragraph className="text-gray-500 text-lg mb-10">Our customer support team is available 24/7 to assist you. Whether it's tracking issues, returns, or product inquiries, we've got you covered.</Paragraph>
            <Space size="large">
              <Button size="large" className="h-12 px-8 rounded-lg font-bold border-gray-200 hover:!border-primary">Contact Support</Button>
              <Button type="link" size="large" className="font-bold underline">Visit FAQ Center</Button>
            </Space>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .ant-table-custom .ant-table-thead > tr > th {
          background-color: #f8fafc !important;
          color: #4b5563;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 1px;
          padding: 24px;
        }
        .ant-table-custom .ant-table-tbody > tr > td {
          padding: 24px;
          border-bottom: 1px solid #f1f5f9;
        }
      `}</style>
    </AppLayout>
  );
}
