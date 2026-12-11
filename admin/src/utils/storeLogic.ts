import {
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from '../data/seedData';
import type {
  Category,
  Customer,
  Order,
  OrderStatus,
  Product,
  ProductStatus,
} from '../types/store';

export const ADMIN_EMAIL = 'admin@shop.com';
export const ADMIN_PASSWORD = 'admin123';

export function validateAdminLogin(
  email: string,
  password: string
): { valid: boolean; error?: string } {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) {
    return { valid: false, error: 'Please enter your admin email address.' };
  }
  if (!password) {
    return { valid: false, error: 'Please enter your password.' };
  }
  if (normalizedEmail !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return {
      valid: false,
      error: 'Invalid email or password. Use admin@shop.com and admin123.',
    };
  }
  return { valid: true };
}

export function formatRs(amount: number): string {
  const rounded = Math.round(amount);
  return `Rs. ${rounded.toLocaleString('en-US')}`;
}

export function getProductStatus(stock: number): ProductStatus {
  if (stock <= 0) return 'Out of Stock';
  if (stock < 5) return 'Low Stock';
  return 'Active';
}

export function getLowStockProducts(products: Product[]): Product[] {
  return products
    .filter((product) => product.stock < 5)
    .sort((a, b) => a.stock - b.stock);
}

export function filterProducts(
  products: Product[],
  query: string,
  categoryFilter: string = 'All'
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory =
      categoryFilter === 'All' || product.category === categoryFilter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.colour.toLowerCase().includes(normalizedQuery) ||
      product.material.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterOrders(
  orders: Order[],
  query: string,
  statusFilter: OrderStatus | 'All' = 'All'
): Order[] {
  const normalizedQuery = query.trim().toLowerCase();
  return orders.filter((order) => {
    const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;
    return (
      order.id.toLowerCase().includes(normalizedQuery) ||
      order.customerName.toLowerCase().includes(normalizedQuery) ||
      order.phone.toLowerCase().includes(normalizedQuery) ||
      order.city.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterCustomers(
  customers: Customer[],
  query: string
): Customer[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return customers;
  return customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(normalizedQuery) ||
      customer.phone.toLowerCase().includes(normalizedQuery) ||
      customer.city.toLowerCase().includes(normalizedQuery)
  );
}

// Baseline values match the requested Dashboard KPI figures:
// Total Sales Rs. 245,000, Total Orders 128, Total Products 42, Total Customers 86
const BASE_INITIAL_NON_CANCELLED_REVENUE = INITIAL_ORDERS.filter(
  (o) => o.status !== 'Cancelled'
).reduce((sum, o) => sum + o.total, 0);

const HISTORICAL_SALES_OFFSET = 245000 - BASE_INITIAL_NON_CANCELLED_REVENUE;
const HISTORICAL_ORDERS_OFFSET = 128 - INITIAL_ORDERS.length;
const HISTORICAL_PRODUCTS_OFFSET = 42 - INITIAL_PRODUCTS.length;
const HISTORICAL_CUSTOMERS_OFFSET = 86 - INITIAL_CUSTOMERS.length;

export interface DashboardMetrics {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
}

export function computeDashboardMetrics(
  products: Product[],
  orders: Order[],
  customers: Customer[]
): DashboardMetrics {
  const currentNonCancelledRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  return {
    totalSales: Math.max(0, HISTORICAL_SALES_OFFSET + currentNonCancelledRevenue),
    totalOrders: Math.max(0, HISTORICAL_ORDERS_OFFSET + orders.length),
    totalProducts: Math.max(0, HISTORICAL_PRODUCTS_OFFSET + products.length),
    totalCustomers: Math.max(0, HISTORICAL_CUSTOMERS_OFFSET + customers.length),
  };
}

export function countOrderItems(order: Order): number {
  return order.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function countProductsInCategory(
  products: Product[],
  categoryName: string
): number {
  return products.filter(
    (p) => p.category.toLowerCase() === categoryName.toLowerCase()
  ).length;
}

export function validateCategoryName(
  name: string,
  existingCategories: Category[],
  editingId?: string
): { valid: boolean; error?: string } {
  const trimmed = name.trim();
  if (!trimmed) {
    return { valid: false, error: 'Category name is required.' };
  }
  const duplicate = existingCategories.some(
    (c) => c.id !== editingId && c.name.toLowerCase() === trimmed.toLowerCase()
  );
  if (duplicate) {
    return { valid: false, error: 'A category with this name already exists.' };
  }
  return { valid: true };
}
