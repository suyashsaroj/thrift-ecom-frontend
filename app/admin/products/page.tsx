"use client";

import React, { useState } from "react";
import {
  Card,
  Row,
  Col,
  Table,
  Button,
  Space,
  Typography,
  Layout,
  Menu,
  Input,
  Tag,
  Modal,
  Form,
  Select,
  InputNumber,
  Badge,
  App,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  DashboardOutlined,
  ShoppingOutlined,
  AppstoreOutlined,
  TeamOutlined,
  SearchOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const { Header, Sider, Content } = Layout;
const { Title, Text, Paragraph } = Typography;

const MOCK_PRODUCTS = [
  { id: "1", name: "Classic Vintage Denim Jacket", price: 89.99, image: "/images/product-1.png", category: "Outerwear", stock: 12, status: "Active" },
  { id: "2", name: "Retro High-Top Sneakers", price: 120.00, image: "/images/product-2.png", category: "Footwear", stock: 5, status: "Active" },
  { id: "3", name: "Oversized Graphic Tee", price: 35.00, image: "/images/product-1.png", category: "T-Shirts", stock: 24, status: "Active" },
  { id: "4", name: "Distressed Streetwear Jeans", price: 75.00, image: "/images/product-2.png", category: "Pants", stock: 8, status: "Active" },
];

export default function AdminProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [form] = Form.useForm();
  const { message, modal } = App.useApp();
  const pathname = usePathname();
  const router = useRouter();

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    form.setFieldsValue(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    modal.confirm({
      title: "Are you sure you want to delete this product?",
      content: "This action cannot be undone.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "No",
      onOk: () => {
        message.success("Product deleted successfully!");
      },
    });
  };

  const handleFinish = (values: any) => {
    console.log("Product data:", values);
    message.success(editingProduct ? "Product updated successfully!" : "Product added successfully!");
    setIsModalOpen(false);
    setEditingProduct(null);
    form.resetFields();
  };

  const columns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "product",
      render: (_: any, record: any) => (
        <Space size="middle" className="py-2">
          <div className="relative w-12 h-16 rounded-md overflow-hidden bg-gray-100 border border-gray-200">
            <Image src={record.image} alt={record.name} fill className="object-cover" />
          </div>
          <div>
            <Text className="font-bold block">{record.name}</Text>
            <Text type="secondary" className="text-xs uppercase tracking-widest">{record.category}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => <Text className="font-bold text-gray-800">${price.toFixed(2)}</Text>,
    },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (stock: number) => (
        <Badge count={stock} color={stock < 10 ? "red" : "green"} className="font-bold" />
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color="green" className="rounded-full px-4 font-bold uppercase text-[10px] tracking-widest">{status}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} className="hover:!text-primary hover:!border-primary rounded-lg font-semibold h-10 px-4">Edit</Button>
          <Button icon={<DeleteOutlined />} danger onClick={() => handleDelete(record.id)} className="rounded-lg h-10 px-4 font-semibold">Delete</Button>
        </Space>
      ),
    },
  ];

  const sidebarItems = [
    { key: "/admin", icon: <DashboardOutlined />, label: <Link href="/admin">Dashboard</Link> },
    { key: "/admin/products", icon: <ShoppingOutlined />, label: <Link href="/admin/products">Products</Link> },
    { key: "/admin/categories", icon: <AppstoreOutlined />, label: <Link href="/admin/categories">Categories</Link> },
    { key: "/admin/customers", icon: <TeamOutlined />, label: <Link href="/admin/customers">Customers</Link> },
  ];

  return (
    <Layout className="min-h-screen">
      <Sider width={260} className="bg-white border-r border-gray-100 hidden md:block" theme="light">
        <div className="p-8 pb-12">
          <Link href="/">
            <Title level={3} className="!mb-0 !text-primary font-extrabold tracking-tight">STORE ADMIN</Title>
          </Link>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[pathname]}
          items={sidebarItems}
          className="border-none px-4"
          style={{ height: "calc(100% - 100px)" }}
        />
        <div className="p-8 mt-auto border-t">
          <Button icon={<LogoutOutlined />} type="text" className="w-full text-left font-bold text-red-500 hover:!bg-red-50 hover:!text-red-600 rounded-xl h-12 flex items-center gap-4">
            Sign Out
          </Button>
        </div>
      </Sider>

      <Layout className="bg-[#f9fafb]">
        <Header className="bg-white px-8 flex items-center justify-between border-b border-gray-100 h-20">
          <Title level={4} className="!mb-0 font-bold">Product Management</Title>
          <Space size="large">
            <Input
              prefix={<SearchOutlined className="text-gray-400" />}
              placeholder="Search products..."
              className="w-64 rounded-xl h-11 border-gray-200"
            />
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingProduct(null);
                form.resetFields();
                setIsModalOpen(true);
              }}
              className="h-11 rounded-xl px-8 font-bold shadow-lg shadow-blue-100"
            >
              Add Product
            </Button>
          </Space>
        </Header>

        <Content className="p-10">
          <Card className="rounded-3xl shadow-xl border-gray-50 overflow-hidden">
            <Table
              columns={columns}
              dataSource={MOCK_PRODUCTS}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              className="admin-table"
            />
          </Card>
        </Content>
      </Layout>

      <Modal
        title={editingProduct ? "Edit Product" : "Add New Product"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={700}
        className="rounded-3xl overflow-hidden"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          size="large"
          className="pt-6"
        >
          <Row gutter={24}>
            <Col span={24}>
              <Form.Item name="name" label="Product Name" rules={[{ required: true }]}>
                <Input placeholder="Enter product name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                <Select placeholder="Select category">
                  <Select.Option value="Outerwear">Outerwear</Select.Option>
                  <Select.Option value="Footwear">Footwear</Select.Option>
                  <Select.Option value="T-Shirts">T-Shirts</Select.Option>
                  <Select.Option value="Pants">Pants</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="price" label="Price" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: "100%" }} prefix="$" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="stock" label="Stock Quantity" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="status" label="Status" initialValue="Active">
                <Select>
                  <Select.Option value="Active">Active</Select.Option>
                  <Select.Option value="Draft">Draft</Select.Option>
                  <Select.Option value="Out Of Stock">Out Of Stock</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="description" label="Product Description">
                <Input.TextArea rows={4} placeholder="Detailed description of the product" />
              </Form.Item>
            </Col>
          </Row>
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t font-semibold">
            <Button size="large" onClick={() => setIsModalOpen(false)} className="rounded-xl px-8">Cancel</Button>
            <Button type="primary" size="large" htmlType="submit" className="rounded-xl px-12 h-12 font-bold shadow-lg shadow-blue-100">
              {editingProduct ? "Update Product" : "Save Product"}
            </Button>
          </div>
        </Form>
      </Modal>

      <style jsx global>{`
        .admin-table .ant-table-thead > tr > th {
          background-color: #f8fafc !important;
          color: #4b5563;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 1px;
          padding: 24px;
        }
        .admin-table .ant-table-tbody > tr > td {
          padding: 24px;
          border-bottom: 1px solid #f1f5f9;
        }
      `}</style>
    </Layout>
  );
}
