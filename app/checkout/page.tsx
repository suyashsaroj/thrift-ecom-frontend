"use client";

import React, { useState } from "react";
import AppLayout from "@/components/shared/AppLayout";
import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Card,
  Typography,
  Divider,
  Radio,
  Checkbox,
  Space,
  Steps,
  Result,
} from "antd";
import { CreditCardOutlined, SafetyCertificateOutlined, ShoppingCartOutlined, WalletOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

const { Title, Text, Paragraph } = Typography;

export default function CheckoutPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const handleFinish = async (values: any) => {
    setLoading(true);
    console.log("Checkout Values:", values);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <AppLayout>
        <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <Result
            status="success"
            title="Order Placed Successfully!"
            subTitle="Your order #123456789 has been received. We've sent an email confirmation to your inbox."
            className="animate-fadeIn p-20 bg-white rounded-3xl shadow-xl border border-gray-100 max-w-2xl"
            extra={[
              <Button type="primary" size="large" key="home" className="h-12 rounded-lg font-bold" onClick={() => router.push("/")}>
                Return Home
              </Button>,
              <Button key="orders" size="large" className="h-12 rounded-lg font-semibold" onClick={() => router.push("/orders")}>
                View My Orders
              </Button>,
            ]}
          />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="bg-gray-50 py-16 min-h-[calc(100vh-80px)]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Title level={2} className="!mb-12 font-extrabold tracking-tight">Checkout Securely</Title>
            
            <div className="mb-16">
              <Steps
                current={currentStep}
                items={[
                  { title: "Shipping Address" },
                  { title: "Payment Info" },
                  { title: "Review & Pay" },
                ]}
                className="max-w-3xl"
              />
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleFinish}
              size="large"
              initialValues={{ paymentMethod: "card" }}
            >
              <Row gutter={[40, 40]}>
                <Col xs={24} lg={16}>
                  <Card className="rounded-2xl shadow-sm border-gray-100 p-8">
                    <Title level={4} className="!mb-8">Shipping Information</Title>
                    <Row gutter={24}>
                      <Col xs={24} md={12}>
                        <Form.Item name="firstName" label="First Name" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="Enter your first name" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Item name="lastName" label="Last Name" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="Enter your last name" />
                        </Form.Item>
                      </Col>
                      <Col xs={24}>
                        <Form.Item name="address" label="Address Line 1" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="St. Number, Apartment, Suite, etc." />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item name="city" label="City" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="Your City" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item name="state" label="State/Province" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="Your State" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item name="zipCode" label="Zip/Postal Code" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="Zip Code" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Divider className="my-10" />

                    <Title level={4} className="!mb-8">Payment Methods</Title>
                    <Form.Item name="paymentMethod" className="!mb-10">
                      <Radio.Group className="w-full">
                        <Space direction="vertical" className="w-full" size="middle">
                          <Radio.Button value="card" className="h-20 w-full flex items-center px-10 rounded-xl relative group hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-6">
                              <CreditCardOutlined className="text-3xl text-primary" />
                              <div>
                                <Title level={5} className="!mb-0">Credit / Debit Card</Title>
                                <Text type="secondary" className="text-xs">Safe and secure using 256-bit encryption</Text>
                              </div>
                            </div>
                            <div className="absolute right-10 flex gap-2">
                              <Image src="/images/visa.png" alt="Visa" width={40} height={25} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                              <Image src="/images/mastercard.png" alt="Mastercard" width={40} height={25} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </Radio.Button>
                          <Radio.Button value="paypal" className="h-20 w-full flex items-center px-10 rounded-xl hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-6">
                              <WalletOutlined className="text-3xl text-blue-500" />
                              <div>
                                <Title level={5} className="!mb-0">PayPal</Title>
                                <Text type="secondary" className="text-xs">Pay via PayPal account securely</Text>
                              </div>
                            </div>
                          </Radio.Button>
                        </Space>
                      </Radio.Group>
                    </Form.Item>

                    <Row gutter={24}>
                      <Col xs={24} md={16}>
                        <Form.Item name="cardNumber" label="Card Number" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="0000 0000 0000 0000" suffix={<SafetyCertificateOutlined className="text-green-500" />} />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={4}>
                        <Form.Item name="expiry" label="Expiry" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="MM/YY" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={4}>
                        <Form.Item name="cvv" label="CVV" rules={[{ required: true, message: "Required" }]}>
                          <Input placeholder="***" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                </Col>

                <Col xs={24} lg={8}>
                  <Card className="rounded-2xl shadow-sm border-gray-100 p-8 sticky top-24">
                    <Title level={4} className="!mb-8">Order Summary</Title>
                    <div className="space-y-6 mb-10">
                      <div className="flex justify-between items-center text-lg">
                        <Text type="secondary">Classic Denim Jacket</Text>
                        <Text className="font-bold">$69.99</Text>
                      </div>
                      <div className="flex justify-between items-center text-lg text-gray-400">
                        <Text>Shipping Cost</Text>
                        <Text className="font-bold">$15.00</Text>
                      </div>
                      <div className="flex justify-between items-center text-lg text-gray-400">
                        <Text>Tax Estimates</Text>
                        <Text className="font-bold">$5.60</Text>
                      </div>
                      <Divider className="my-8" />
                      <div className="flex justify-between items-baseline mb-12">
                        <Title level={3} className="!mb-0">Total Pay</Title>
                        <Title level={3} className="!mb-0 !text-primary">$90.59</Title>
                      </div>

                      <Form.Item name="agree" valuePropName="checked" rules={[
                        { validator: (_, value) => value ? Promise.resolve() : Promise.reject("Please agree terms") }
                      ]}>
                        <Checkbox className="text-gray-500">I agree to the <Link href="/terms" className="text-primary font-bold">Terms of Service</Link> and <Link href="/privacy" className="text-primary font-bold">Privacy Policy</Link>.</Checkbox>
                      </Form.Item>

                      <Button type="primary" htmlType="submit" block size="large" className="h-16 rounded-xl text-lg font-bold shadow-xl mt-6" loading={loading}>
                        Pay Now <CreditCardOutlined />
                      </Button>
                      
                      <div className="mt-8 pt-8 border-t flex items-center justify-center gap-3 text-gray-400">
                        <SafetyCertificateOutlined className="text-2xl" />
                        <Text className="text-xs uppercase font-extrabold tracking-widest">SSL Secure Payment Gateway</Text>
                      </div>
                    </div>
                  </Card>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
