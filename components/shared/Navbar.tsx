"use client";

import React, { useState } from "react";
import { Layout, Menu, Input, Badge, Button, Drawer } from "antd";
import {
  ShoppingCartOutlined,
  UserOutlined,
  SearchOutlined,
  MenuOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

const { Header } = Layout;

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false);

  const menuItems = [
    { key: "/", label: <Link href="/">Home</Link> },
    { key: "/products", label: <Link href="/products">Shop</Link> },
    { key: "/categories", label: <Link href="/categories">Categories</Link> },
  ];

  return (
    <Header className="sticky top-0 z-50 flex items-center justify-between !bg-white px-4 md:px-8 shadow-sm">
      <div className="flex items-center gap-6">
        <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
          <ShoppingOutlined className="text-2xl" />
          <span className="hidden sm:inline">THRIFT STORE</span>
        </Link>
        <div className="hidden md:block min-w-[300px]">
          <Menu
            mode="horizontal"
            selectedKeys={[pathname]}
            items={menuItems}
            className="border-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:block">
          <Input
            prefix={<SearchOutlined className="text-gray-400" />}
            placeholder="Search products..."
            className="w-64 rounded-full"
          />
        </div>

        <Link href="/cart">
          <Badge count={2} offset={[5, 0]}>
            <ShoppingCartOutlined className="text-2xl cursor-pointer hover:text-primary transition-colors" />
          </Badge>
        </Link>

        <Link href="/login">
          <Button type="text" icon={<UserOutlined className="text-xl" />} />
        </Link>

        <Button
          type="text"
          className="md:hidden"
          icon={<MenuOutlined className="text-xl" />}
          onClick={() => setIsMobileMenuVisible(true)}
        />
      </div>

      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setIsMobileMenuVisible(false)}
        open={isMobileMenuVisible}
      >
        <Menu
          mode="vertical"
          selectedKeys={[pathname]}
          items={menuItems}
          className="border-none"
          onClick={() => setIsMobileMenuVisible(false)}
        />
      </Drawer>
    </Header>
  );
}
