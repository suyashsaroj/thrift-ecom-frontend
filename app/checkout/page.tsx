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
import { 
  CreditCardOutlined, 
  SafetyCertificateOutlined, 
  ShoppingCartOutlined, 
  WalletOutlined,
  ArrowRightOutlined 
} from "@ant-design/icons";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

const { Title, Text, Paragraph } = Typography;

import { useCheckout } from "@/lib/hooks/useOrders";
import { useCart } from "@/lib/hooks/useCart";

export default function CheckoutPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [orderId, setOrderId] = useState<number | null>(null);
  const router = useRouter();

  const { cart } = useCart();
  const { mutateAsync: checkout } = useCheckout();

  const handleFinish = async (values: any) => {
    setLoading(true);
    try {
      const addressString = `${values.address}, ${values.city}, ${values.state}, ${values.zipCode}`;
      const result = await checkout(addressString);
      setOrderId(result.orderId);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <AppLayout>
        <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-[#fdf6e3]">
          <div className="bg-white p-20 rounded-[4rem] border-4 border-[#3e2321] retro-shadow-sm max-w-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 halftone-bg opacity-10" />
            <Result
              status="success"
              title={<span className="logo-retro text-4xl uppercase block mb-4">Adoption Confirmed!</span>}
              subTitle={<span className="font-bold text-[#3e2321]/60 text-lg">Hooray! Your order #{orderId} is being packed with love and magic. Check your inbox for the secret tracking code!</span>}
              extra={[
                <Button 
                  type="primary" 
                  size="large" 
                  key="home" 
                  className="h-16 px-10 rounded-2xl font-black uppercase tracking-widest bg-[#d96c4a] border-4 border-[#3e2321] retro-shadow-sm" 
                  onClick={() => router.push("/")}
                >
                  Back to Treasure Hunt
                </Button>,
                <Button 
                  key="orders" 
                  size="large" 
                  className="h-16 px-10 rounded-2xl font-black uppercase tracking-widest bg-white border-4 border-[#3e2321] shadow-none hover:bg-gray-50 mt-4 sm:mt-0" 
                  onClick={() => router.push("/orders")}
                >
                  View My History
                </Button>,
              ]}
            />
          </div>
        </div>
      </AppLayout>
    );
  }

  const subtotal = cart?.total || 0;
  const shipping = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;


  return (
    <AppLayout>
      <div className="bg-[#fdf6e3] py-16 min-h-[calc(100vh-80px)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 halftone-bg opacity-5" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <Title level={1} className="!mb-12 logo-retro !text-5xl uppercase tracking-tighter">Final adoption details</Title>
            
            <div className="mb-16">
              <Steps
                current={currentStep}
                items={[
                  { title: <span className="font-black uppercase text-[10px] tracking-widest">SHIPPING</span> },
                  { title: <span className="font-black uppercase text-[10px] tracking-widest">PAYMENT</span> },
                  { title: <span className="font-black uppercase text-[10px] tracking-widest">REVIEW</span> },
                ]}
                className="retro-steps"
              />
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleFinish}
              size="large"
              initialValues={{ paymentMethod: "card" }}
              className="retro-form"
            >
              <Row gutter={{ xs: 24, lg: 60 }}>
                <Col xs={24} lg={15}>
                  <Card className="rounded-[3rem] border-4 border-[#3e2321] p-6 md:p-12 mb-10 bg-white shadow-none">
                    <div className="flex items-center gap-6 mb-12">
                      <div className="bg-[#8ab4a8] p-4 rounded-2xl border-2 border-[#3e2321]">
                        <ShoppingCartOutlined className="text-[#3e2321] text-2xl" />
                      </div>
                      <div>
                        <Title level={3} className="!mb-0 font-black uppercase tracking-tight">Delivery Hub</Title>
                        <Text className="text-[10px] uppercase font-black tracking-widest text-[#3e2321]/40">Where should we fly the toys?</Text>
                      </div>
                    </div>
                    
                    <Row gutter={24}>
                      <Col xs={24} md={12}>
                        <Form.Item name="firstName" label="FIRST NAME" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Item name="lastName" label="LAST NAME" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" />
                        </Form.Item>
                      </Col>
                      <Col xs={24}>
                        <Form.Item name="address" label="STREET ADDRESS" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item name="city" label="CITY" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item name="state" label="STATE" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item name="zipCode" label="ZIP CODE" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Divider className="my-16 border-dashed border-[#3e2321]/10" />

                    <div className="flex items-center gap-6 mb-12">
                      <div className="bg-[#f1b44c] p-4 rounded-2xl border-2 border-[#3e2321]">
                        <CreditCardOutlined className="text-[#3e2321] text-2xl" />
                      </div>
                      <div>
                        <Title level={3} className="!mb-0 font-black uppercase tracking-tight">Magic Payment</Title>
                        <Text className="text-[10px] uppercase font-black tracking-widest text-[#3e2321]/40">Secure & encrypted transmission</Text>
                      </div>
                    </div>

                    <Form.Item name="paymentMethod" className="!mb-12">
                      <Radio.Group className="w-full">
                        <Space direction="vertical" className="w-full" size="large">
                          <Radio.Button value="card" className="retro-radio-card">
                            <div className="flex items-center gap-6 h-full px-4">
                              <CreditCardOutlined className="text-3xl text-[#3e2321]" />
                              <div className="text-left">
                                <Title level={5} className="!mb-0 font-black uppercase text-xs tracking-tight">Credit / Debit Card</Title>
                                <Text className="text-[10px] font-bold uppercase text-[#3e2321]/40">Encrypted Power</Text>
                              </div>
                            </div>
                          </Radio.Button>
                          <Radio.Button value="paypal" className="retro-radio-card">
                            <div className="flex items-center gap-6 h-full px-4">
                              <WalletOutlined className="text-3xl text-[#3e2321]" />
                              <div className="text-left">
                                <Title level={5} className="!mb-0 font-black uppercase text-xs tracking-tight">PayPal Treasure</Title>
                                <Text className="text-[10px] font-bold uppercase text-[#3e2321]/40">One-tap Magic</Text>
                              </div>
                            </div>
                          </Radio.Button>
                        </Space>
                      </Radio.Group>
                    </Form.Item>

                    <Row gutter={24}>
                      <Col xs={24} md={12}>
                        <Form.Item name="cardNumber" label="CARD NUMBER" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs" suffix={<SafetyCertificateOutlined className="text-[#8ab4a8]" />} />
                        </Form.Item>
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Item name="expiry" label="EXPIRY" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input placeholder="MM/YY" className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs text-center" />
                        </Form.Item>
                      </Col>
                      <Col xs={12} md={6}>
                        <Form.Item name="cvv" label="CVV" rules={[{ required: true, message: "REQUIRED" }]}>
                          <Input placeholder="***" className="h-14 rounded-2xl border-2 border-[#3e2321] font-bold uppercase text-xs text-center" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                </Col>

                <Col xs={24} lg={9}>
                  <Card className="rounded-[3rem] border-4 border-[#3e2321] p-10 sticky top-24 bg-[#8ab4a8] retro-shadow overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 halftone-bg opacity-10" />
                    <Title level={3} className="!mb-10 !text-[#3e2321] !text-3xl font-black uppercase tracking-tighter">Receipt</Title>
                    
                    <div className="space-y-6 mb-12">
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
                      <div className="border-t-4 border-dashed border-[#3e2321]/20 my-10" />
                      <div className="flex justify-between items-baseline mb-12">
                        <Title level={3} className="!mb-0 !text-[#3e2321] !text-3xl font-black uppercase tracking-tighter">Total</Title>
                        <Title level={1} className="!mb-0 !text-[#3e2321] !text-4xl font-black tracking-tighter">{formatPrice(total)}</Title>
                      </div>

                      <Form.Item name="agree" valuePropName="checked" rules={[
                        { validator: (_, value) => value ? Promise.resolve() : Promise.reject("CONSENT REQUIRED") }
                      ]}>
                        <Checkbox className="text-[#3e2321] font-black uppercase text-[10px] tracking-widest">
                          I agree to the <Link href="/terms" className="underline hover:text-[#d96c4a]">Terms</Link> & <Link href="/privacy" className="underline hover:text-[#d96c4a]">Privacy</Link>
                        </Checkbox>
                      </Form.Item>

                      <Button 
                        type="primary" 
                        htmlType="submit" 
                        block 
                        size="large" 
                        className="h-20 rounded-[2.5rem] text-xl font-black uppercase tracking-tighter border-4 border-[#3e2321] bg-[#d96c4a] retro-shadow-sm hover:translate-y-[-2px] transition-all mt-10" 
                        loading={loading}
                      >
                        CONFIRM ADOPTION <ArrowRightOutlined className="ml-2" />
                      </Button>
                      
                      <div className="mt-10 pt-8 border-t-2 border-dashed border-[#3e2321]/20 flex flex-col items-center justify-center gap-4 text-[#3e2321]/30">
                        <SafetyCertificateOutlined className="text-3xl" />
                        <Text className="text-[10px] uppercase font-black tracking-[0.2em]">SSL CLOUD PROTECTION</Text>
                      </div>
                    </div>
                  </Card>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        .retro-steps .ant-steps-item-title {
          font-family: var(--font-logo);
          line-height: normal !important;
        }
        .retro-steps .ant-steps-item-icon {
          border-width: 2px !important;
          border-color: #3e2321 !important;
          font-weight: 900;
        }
        .retro-steps .ant-steps-item-finish .ant-steps-item-icon {
          background-color: #8ab4a8 !important;
        }
        .retro-steps .ant-steps-item-active .ant-steps-item-icon {
          background-color: #d96c4a !important;
        }
        .retro-radio-card {
          width: 100% !important;
          height: 80px !important;
          border-radius: 1.5rem !important;
          border: 2px solid #3e2321 !important;
          background: white !important;
          display: flex !important;
          align-items: center !important;
          transition: all 0.2s ease !important;
        }
        .retro-radio-card:hover {
          box-shadow: 4px 4px 0px 0px #3e2321 !important;
          transform: translate(-2px, -2px);
        }
        .ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled).retro-radio-card {
           background: #8ab4a810 !important;
           border-color: #d96c4a !important;
           box-shadow: 6px 6px 0px 0px #3e2321 !important;
           transform: translate(-3px, -3px);
        }
        .retro-form .ant-form-item-label label {
          font-weight: 900;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: rgba(62, 35, 33, 0.5);
        }
      `}</style>
    </AppLayout>
  );
}


