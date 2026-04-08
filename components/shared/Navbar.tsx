"use client";

import React, { useState, useEffect } from "react";

import { Layout, Menu, Input, Badge, Button, Drawer, Divider } from "antd";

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

import useAuthStore from "@/store/useAuthStore";
import { useCart } from "@/lib/hooks/useCart";
import { Dropdown } from "antd";
import { LogoutOutlined, HistoryOutlined } from "@ant-design/icons";

import { useQueryClient } from "@tanstack/react-query";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const { cart } = useCart();
  const queryClient = useQueryClient();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    queryClient.clear();
  };

  const cartCount = cart?.items.reduce((acc, item) => acc + item.quantity, 0) || 0;

  const menuItems = [
    { key: "/", label: <Link href="/">Home</Link> },
    { key: "/products", label: <Link href="/products">Shop</Link> },
  ];

  const userMenuItems = [
    {
      key: "orders",
      label: <Link href="/orders">My Orders</Link>,
      icon: <HistoryOutlined />,
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      danger: true,
      onClick: handleLogout,
    },
  ];

  if (!mounted) {
    return (
      <Header className="sticky top-0 z-50 flex items-center justify-between !bg-white px-4 md:px-8 shadow-sm">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
            <ShoppingOutlined className="text-2xl" />
            <span className="hidden sm:inline">THRIFT STORE</span>
          </Link>
        </div>
      </Header>
    );
  }

  return (
    <Header className="sticky top-0 z-50 flex items-center justify-between navbar-retro px-4 md:px-8 h-20">
      <div className="flex items-center gap-10">
        <Link href="/" className="flex items-center">
          <span className="logo-retro text-2xl md:text-3xl uppercase">
            Toy Treasure Co.
          </span>
        </Link>
        <div className="hidden md:block">
          <Menu
            mode="horizontal"
            selectedKeys={[pathname]}
            items={menuItems.map(item => ({
              ...item,
              label: <span className="text-white font-black uppercase tracking-widest text-sm hover:opacity-80 transition-opacity">{item.label}</span>
            }))}
            className="bg-transparent border-none flex items-center min-w-[300px]"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <Link href="/cart">
          <Badge count={cartCount} offset={[5, 0]} color="#3e2321">
            <ShoppingCartOutlined className="text-2xl cursor-pointer text-white hover:scale-110 transition-transform" />
          </Badge>
        </Link>

        {isAuthenticated ? (
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
            <Button type="text" className="flex items-center gap-2 font-black text-white uppercase tracking-widest text-sm">
              <UserOutlined /> <span className="hidden sm:inline">{user?.username}</span>
            </Button>
          </Dropdown>
        ) : (
          <Link href="/login">
            <Button size="middle" className="bg-white text-primary border-none font-black rounded-full px-6 shadow-md hover:scale-105 transition-transform">
              LOGIN
            </Button>
          </Link>
        )}

        <Button
          type="text"
          className="md:hidden text-white"
          icon={<MenuOutlined className="text-2xl" />}
          onClick={() => setIsMobileMenuVisible(true)}
        />
      </div>

      <Drawer
        title={<span className="logo-retro text-xl">MENU</span>}
        placement="right"
        onClose={() => setIsMobileMenuVisible(false)}
        open={isMobileMenuVisible}
        width={300}
        className="retro-drawer"
      >
        <div className="flex flex-col h-full bg-[#fdf6e3]">
          <Menu
            mode="vertical"
            selectedKeys={[pathname]}
            items={menuItems}
            className="bg-transparent border-none mb-6 text-lg font-bold"
            onClick={() => setIsMobileMenuVisible(false)}
          />
          <Divider className="border-gray-200" />
          <Menu
            mode="vertical"
            items={isAuthenticated ? userMenuItems : [
              { key: "/login", label: <Link href="/login">Login</Link> },
              { key: "/register", label: <Link href="/register">Register</Link> },
            ]}
            className="bg-transparent border-none font-bold"
            onClick={() => setIsMobileMenuVisible(false)}
          />
        </div>
      </Drawer>
    </Header>
  );
}


