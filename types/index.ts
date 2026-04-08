export interface Product {
  id: number;
  name: string;
  description: string;
  price: string; // The API returns price as a string "45.00"
  stock: number;
  image_url: string;
  category_id: number;
  category_name: string;
  created_at: string;
  updated_at: string;
  is_featured?: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: "admin" | "customer";
}

export interface CartItem {
  id: number;
  cart_id: number;
  product_id: number;
  quantity: number;
  name: string;
  price: string;
  image_url: string;
}

export interface Order {
  id: number;
  user_id: number;
  total_amount: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shipping_address: string;
  created_at: string;
}

export interface OrderDetail extends Order {
  items: {
    id: number;
    product_id: number;
    quantity: number;
    price: string;
    name: string;
  }[];
}

export interface Category {
  id: number;
  name: string;
  description: string;
  productCount?: number | string;
}


export interface ApiResponse<T> {
  status: "success" | "error";
  results?: number;
  page?: number;
  data: T;
  message?: string;
  token?: string;
}

