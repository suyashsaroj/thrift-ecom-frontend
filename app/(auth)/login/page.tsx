"use client";

import React, { useState } from "react";
import { Form, Input, Button, Checkbox, Typography, Divider, App } from "antd";
import { UserOutlined, LockOutlined, GoogleOutlined, GithubOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";

const { Title, Text, Paragraph } = Typography;

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { message } = App.useApp();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      console.log("Login values:", values);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      message.success("Login successful! Redirecting...");
      router.push("/");
    } catch (error) {
      message.error("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-gray-100 animate-fadeIn">
        <div className="text-center mb-8">
          <Link href="/">
            <Title level={2} className="!mb-2 font-extrabold text-primary">THRIFT STORE</Title>
          </Link>
          <Paragraph className="text-gray-500 font-medium">Welcome back! Please login to your account.</Paragraph>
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
              { required: true, message: "Please input your Email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input prefix={<UserOutlined className="text-gray-400" />} placeholder="Email Address" className="rounded-lg h-12" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your Password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="Password"
              className="rounded-lg h-12"
            />
          </Form.Item>

          <div className="flex items-center justify-between mb-4">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <Link href="/forgot-password">
              <Button type="link" className="p-0 font-semibold">Forgot password?</Button>
            </Link>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-12 rounded-lg font-bold shadow-lg"
              loading={loading}
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <Divider plain className="text-gray-400">Or continue with</Divider>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <Button icon={<GoogleOutlined />} className="h-12 rounded-lg font-semibold hover:!border-primary">Google</Button>
          <Button icon={<GithubOutlined />} className="h-12 rounded-lg font-semibold hover:!border-primary">Github</Button>
        </div>

        <div className="text-center mt-10">
          <Text className="text-gray-500">Don't have an account? </Text>
          <Link href="/register">
            <Button type="link" className="p-0 font-bold">Sign up now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
