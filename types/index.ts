export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  image: string;
  images?: string[];
  category: string;
  stock: number;
  rating?: number;
  reviewsCount?: number;
  isNew?: boolean;
  status?: "Active" | "Draft" | "Out of Stock";
  features?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: CartItem[];
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
}
