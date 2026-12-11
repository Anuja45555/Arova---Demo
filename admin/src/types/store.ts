export type NavSection =
  | 'dashboard'
  | 'products'
  | 'orders'
  | 'customers'
  | 'categories'
  | 'settings';

export type ProductColor = 'Black' | 'White' | 'Beige' | 'Blue';
export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type ProductFit = 'Oversized' | 'Regular' | 'Slim';
export type ProductStatus = 'Active' | 'Low Stock' | 'Out of Stock';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  colour: ProductColor;
  sizes: ProductSize[];
  stock: number;
  material: string;
  fit: ProductFit;
  description: string;
  careInstructions: string;
  images: (string | null)[]; // Strictly 4 image slots
  fallbackStyle?: 'oxford-blue' | 'knit-black';
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  size: ProductSize;
  colour: ProductColor;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string; // e.g. "#1001"
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: OrderItem[];
  deliveryCharge: number;
  total: number;
  date: string; // YYYY-MM-DD
  status: OrderStatus;
  paymentMethod: 'Cash on Delivery' | 'Card Payment' | 'Bank Transfer';
  notes?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface ShopSettings {
  shopName: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  deliveryCharge: number;
  freeDeliveryLimit: number;
}

export interface SalesDay {
  day: string;
  dateLabel: string;
  sales: number;
  orders: number;
}
