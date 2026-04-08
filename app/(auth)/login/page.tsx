"use client";

import React, { useState } from "react";
import { Form, Input, Button, Checkbox, Typography, Divider, App } from "antd";
import { UserOutlined, LockOutlined, GoogleOutlined, GithubOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";

const { Title, Text, Paragraph } = Typography;

import useAuthStore from "@/store/useAuthStore";
import api from "@/lib/api";
import { ApiResponse, User } from "@/types";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { message } = App.useApp();
  const loginStore = useAuthStore((state) => state.login);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const { data: response } = await api.post<ApiResponse<{ user: User }>>("/auth/login", {
        email: values.email,
        password: values.password,
      });

      if (response.status === "success" && response.token) {
        loginStore(response.data.user, response.token);
        message.success("Login successful! Redirecting...");
        router.push("/");
      } else {
        message.error(response.message || "Login failed");
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdf6e3] px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 halftone-bg opacity-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 halftone-bg opacity-10" />

      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] border-4 border-[#3e2321] retro-shadow animate-fadeIn relative z-10">
        <div className="text-center mb-10">
          <Link href="/">
            <span className="logo-retro text-4xl block mb-2 uppercase">Toy Treasure Co.</span>
          </Link>
          <Paragraph className="text-[#3e2321]/60 font-bold uppercase tracking-widest text-xs">
            Curated Joy Awaits!
          </Paragraph>
        </div>

        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
          size="large"
          className="space-y-4"
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Required!" },
              { type: "email", message: "Valid email only!" },
            ]}
          >
            <Input 
              prefix={<UserOutlined className="text-[#3e2321]/40" />} 
              placeholder="EMAIL ADDRESS" 
              className="rounded-2xl h-14 border-2 border-[#3e2321]/10 font-bold uppercase text-xs" 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Required!" }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-[#3e2321]/40" />}
              placeholder="PASSWORD"
              className="rounded-2xl h-14 border-2 border-[#3e2321]/10 font-bold uppercase text-xs"
            />
          </Form.Item>

          <div className="flex items-center justify-between mb-6">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox className="font-bold text-[#3e2321]/60 text-xs uppercase">Remember</Checkbox>
            </Form.Item>
            <Link href="/forgot-password">
              <Button type="link" className="p-0 font-black text-xs uppercase text-[#d96c4a]">Forgot?</Button>
            </Link>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-16 rounded-2xl font-black text-lg shadow-xl uppercase tracking-tighter border-4 border-[#3e2321] retro-shadow transition-all active:translate-y-1"
              loading={loading}
              style={{ paddingBottom: '2px' }}
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <Divider plain className="text-[#3e2321]/40 uppercase font-bold text-[10px] tracking-widest">Or social login</Divider>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <Button icon={<GoogleOutlined />} className="h-14 rounded-2xl border-2 border-[#3e2321]/10 font-black text-xs uppercase hover:!border-[#d96c4a]">Google</Button>
          <Button icon={<GithubOutlined />} className="h-14 rounded-2xl border-2 border-[#3e2321]/10 font-black text-xs uppercase hover:!border-[#d96c4a]">Github</Button>
        </div>

        <div className="text-center mt-12 bg-[#3e2321]/5 p-4 rounded-2xl border-2 border-dashed border-[#3e2321]/20">
          <Text className="text-[#3e2321]/60 font-bold text-xs uppercase">New Explorer? </Text>
          <Link href="/register">
            <Button type="link" className="p-0 font-black text-[#d96c4a] text-xs uppercase underline">Join the club</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

