import { useEffect, useState } from 'react';
import { AdminLayout } from './components/AdminLayout';
import { CategoriesView } from './components/CategoriesView';
import { CustomersView } from './components/CustomersView';
import { DashboardView } from './components/DashboardView';
import { LoginView } from './components/LoginView';
import { OrderDetailDrawer } from './components/OrderDetailDrawer';
import { OrdersView } from './components/OrdersView';
import { ProductFormModal } from './components/ProductFormModal';
import { ProductsView } from './components/ProductsView';
import { SettingsView } from './components/SettingsView';
import {
  INITIAL_CATEGORIES,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SALES_CHART,
  INITIAL_SETTINGS,
} from './data/seedData';
import type {
  Category,
  Customer,
  NavSection,
  Order,
  OrderStatus,
  Product,
  ShopSettings,
} from './types/store';

const STORAGE_KEYS = {
  auth: 'bn_admin_authenticated',
  products: 'bn_admin_products',
  orders: 'bn_admin_orders',
  categories: 'bn_admin_categories',
  settings: 'bn_admin_settings',
} as const;

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.auth) === 'true';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [products, setProducts] = useState<Product[]>(() =>
    loadStored<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadStored<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [customers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [categories, setCategories] = useState<Category[]>(() =>
    loadStored<Category[]>(STORAGE_KEYS.categories, INITIAL_CATEGORIES)
  );
  const [settings, setSettings] = useState<ShopSettings>(() =>
    loadStored<ShopSettings>(STORAGE_KEYS.settings, INITIAL_SETTINGS)
  );

  // Modals / Drawers
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.auth,
        isAuthenticated ? 'true' : 'false'
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [isAuthenticated]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.products,
        JSON.stringify(products)
      );
    } catch {
      // Ignore storage quota errors (e.g. large base64 uploads)
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.categories,
        JSON.stringify(categories)
      );
    } catch {
      // Ignore storage errors
    }
  }, [categories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.settings,
        JSON.stringify(settings)
      );
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setActiveSection('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setProductModalOpen(false);
    setSelectedOrderId(null);
  };

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductModalOpen(true);
  };

  const handleOpenEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductModalOpen(true);
  };

  const handleSaveProduct = (
    productData: Omit<Product, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      setProducts((prev) =>
        prev.map((p) => (p.id === existingId ? { ...productData, id: existingId } : p))
      );
    } else {
      const newProduct: Product = {
        ...productData,
        id: `prod-${Date.now()}`,
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleChangeOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleAddCategory = (name: string, description: string) => {
    const nextCat: Category = {
      id: `cat-${Date.now()}`,
      name,
      description,
    };
    setCategories((prev) => [...prev, nextCat]);
  };

  const handleUpdateCategory = (
    id: string,
    name: string,
    description: string
  ) => {
    const target = categories.find((c) => c.id === id);
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name, description } : c))
    );
    if (target && target.name !== name) {
      setProducts((prev) =>
        prev.map((p) =>
          p.category === target.name ? { ...p, category: name } : p
        )
      );
    }
  };

  const handleDeleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  if (!isAuthenticated) {
    return (
      <LoginView
        shopName={settings.shopName}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'Pending'
  ).length;
  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) ?? null;

  return (
    <>
      <AdminLayout
        shopName={settings.shopName}
        activeSection={activeSection}
        pendingOrdersCount={pendingOrdersCount}
        onNavigate={setActiveSection}
        onQuickAddProduct={handleOpenAddProduct}
        onLogout={handleLogout}
      >
        {activeSection === 'dashboard' && (
          <DashboardView
            products={products}
            orders={orders}
            customers={customers}
            salesChart={INITIAL_SALES_CHART}
            onNavigate={setActiveSection}
            onSelectOrder={(order) => setSelectedOrderId(order.id)}
            onEditProduct={handleOpenEditProduct}
          />
        )}

        {activeSection === 'products' && (
          <ProductsView
            products={products}
            categories={categories}
            onAddNew={handleOpenAddProduct}
            onEdit={handleOpenEditProduct}
            onDelete={handleDeleteProduct}
          />
        )}

        {activeSection === 'orders' && (
          <OrdersView
            orders={orders}
            onChangeStatus={handleChangeOrderStatus}
            onSelectOrder={(order) => setSelectedOrderId(order.id)}
          />
        )}

        {activeSection === 'customers' && (
          <CustomersView customers={customers} />
        )}

        {activeSection === 'categories' && (
          <CategoriesView
            categories={categories}
            products={products}
            onAddCategory={handleAddCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )}

        {activeSection === 'settings' && (
          <SettingsView
            settings={settings}
            onSaveSettings={(nextSettings) => setSettings(nextSettings)}
          />
        )}
      </AdminLayout>

      {productModalOpen && (
        <ProductFormModal
          initialProduct={editingProduct}
          categories={categories}
          onSave={handleSaveProduct}
          onClose={() => {
            setProductModalOpen(false);
            setEditingProduct(null);
          }}
        />
      )}

      {selectedOrder && (
        <OrderDetailDrawer
          order={selectedOrder}
          onChangeStatus={handleChangeOrderStatus}
          onClose={() => setSelectedOrderId(null)}
        />
      )}
    </>
  );
}
