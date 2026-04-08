"use client";

import React, { useState } from "react";
import { Form, Input, Button, Typography, App } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/useAuthStore";
import api from "@/lib/api";
import { ApiResponse, User } from "@/types";

const { Title, Text, Paragraph } = Typography;

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { message } = App.useApp();
  const loginStore = useAuthStore((state) => state.login);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const { data: response } = await api.post<ApiResponse<{ user: User }>>("/auth/register", {
        username: values.username,
        email: values.email,
        password: values.password,
      });

      if (response.status === "success" && response.token) {
        loginStore(response.data.user, response.token);
        message.success("Account created successfully! Welcome.");
        router.push("/");
      } else {
        message.error(response.message || "Registration failed");
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdf6e3] px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 halftone-bg opacity-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 halftone-bg opacity-10" />

      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] border-4 border-[#3e2321] retro-shadow animate-fadeIn relative z-10">
        <div className="text-center mb-10">
          <Link href="/">
            <span className="logo-retro text-4xl block mb-2 uppercase">Toy Treasure Co.</span>
          </Link>
          <Paragraph className="text-[#3e2321]/60 font-bold uppercase tracking-widest text-xs">
            Start Your Adventure!
          </Paragraph>
        </div>

        <Form
          name="register"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          className="space-y-4"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Required!" }]}
          >
            <Input 
              prefix={<UserOutlined className="text-[#3e2321]/40" />} 
              placeholder="USERNAME" 
              className="rounded-2xl h-14 border-2 border-[#3e2321]/10 font-bold uppercase text-xs" 
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Required!" },
              { type: "email", message: "Valid email only!" },
            ]}
          >
            <Input 
              prefix={<MailOutlined className="text-[#3e2321]/40" />} 
              placeholder="EMAIL ADDRESS" 
              className="rounded-2xl h-14 border-2 border-[#3e2321]/10 font-bold uppercase text-xs" 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Required!" },
              { min: 6, message: "6+ characters please!" }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-[#3e2321]/40" />}
              placeholder="PASSWORD"
              className="rounded-2xl h-14 border-2 border-[#3e2321]/10 font-bold uppercase text-xs"
            />
          </Form.Item>

          <Form.Item
            name="confirm"
            dependencies={['password']}
            rules={[
              { required: true, message: "Required!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords must match!'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-[#3e2321]/40" />}
              placeholder="CONFIRM PASSWORD"
              className="rounded-2xl h-14 border-2 border-[#3e2321]/10 font-bold uppercase text-xs"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-16 rounded-2xl font-black text-lg shadow-xl uppercase tracking-tighter border-4 border-[#3e2321] retro-shadow transition-all active:translate-y-1 mt-4"
              loading={loading}
              style={{ paddingBottom: '2px' }}
            >
              Sign Up
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-12 bg-[#3e2321]/5 p-4 rounded-2xl border-2 border-dashed border-[#3e2321]/20">
          <Text className="text-[#3e2321]/60 font-bold text-xs uppercase">Old Explorer? </Text>
          <Link href="/login">
            <Button type="link" className="p-0 font-black text-[#d96c4a] text-xs uppercase underline">Sign in now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

