import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
} from 'lucide-react';
import type {
  Customer,
  NavSection,
  Order,
  Product,
  SalesDay,
} from '../types/store';
import {
  computeDashboardMetrics,
  countOrderItems,
  formatRs,
  getLowStockProducts,
} from '../utils/storeLogic';
import { ProductThumbnail } from './ProductThumbnail';
import { OrderStatusIndicator } from './StatusIndicator';

interface DashboardViewProps {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  salesChart: SalesDay[];
  onNavigate: (section: NavSection) => void;
  onSelectOrder: (order: Order) => void;
  onEditProduct: (product: Product) => void;
}

export function DashboardView({
  products,
  orders,
  customers,
  salesChart,
  onNavigate,
  onSelectOrder,
  onEditProduct,
}: DashboardViewProps) {
  const [activeDayIndex, setActiveDayIndex] = useState<number>(
    salesChart.length - 1
  );

  const metrics = computeDashboardMetrics(products, orders, customers);
  const lowStockProducts = getLowStockProducts(products);
  const recentOrders = orders.slice(0, 5);

  const maxDailySales = Math.max(...salesChart.map((d) => d.sales), 1);
  const activeDay = salesChart[activeDayIndex] ?? salesChart[0];
  const weeklySalesTotal = salesChart.reduce((sum, d) => sum + d.sales, 0);

  const kpiCards = [
    {
      label: 'Total Sales',
      value: formatRs(metrics.totalSales),
      context: 'Store revenue to date',
      Icon: TrendingUp,
    },
    {
      label: 'Total Orders',
      value: String(metrics.totalOrders),
      context: `${orders.filter((o) => o.status === 'Pending').length} pending fulfillment`,
      Icon: ShoppingCart,
    },
    {
      label: 'Total Products',
      value: String(metrics.totalProducts),
      context: `${lowStockProducts.length} low stock alert${lowStockProducts.length === 1 ? '' : 's'}`,
      Icon: Package,
    },
    {
      label: 'Total Customers',
      value: String(metrics.totalCustomers),
      context: 'Registered shop buyers',
      Icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards */}
      <section aria-label="Store Key Metrics">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpiCards.map(({ label, value, context, Icon }) => (
            <div
              key={label}
              className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-500">
                  {label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-semibold tracking-tight text-[#111113]">
                  {value}
                </p>
                <p className="text-xs text-zinc-500 mt-1">{context}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sales Chart (7 Days) + Low Stock Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 7-Day Sales Chart */}
        <section
          aria-label="Last 7 Days Sales Chart"
          className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 mb-6">
            <div>
              <h2 className="font-display text-base font-semibold text-[#111113]">
                Sales Over Last 7 Days
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                7-day total:{' '}
                <span className="font-mono-num font-medium text-[#111113]">
                  {formatRs(weeklySalesTotal)}
                </span>
              </p>
            </div>
            {activeDay && (
              <div className="text-left sm:text-right">
                <p className="text-xs text-zinc-500">
                  {activeDay.day}, {activeDay.dateLabel}
                </p>
                <p className="font-mono-num text-sm font-semibold text-purple-700">
                  {formatRs(activeDay.sales)} · {activeDay.orders} orders
                </p>
              </div>
            )}
          </div>

          {/* Interactive Bar Chart */}
          <div className="flex-1 flex flex-col justify-end">
            <div className="relative h-52 pt-4 pb-2 border-b border-zinc-200">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-6 bottom-2 flex flex-col justify-between pointer-events-none"
              >
                <div className="border-t border-dashed border-zinc-100 w-full" />
                <div className="border-t border-dashed border-zinc-100 w-full" />
                <div className="border-t border-dashed border-zinc-100 w-full" />
              </div>
              <div className="relative z-10 grid grid-cols-7 gap-2 sm:gap-4 items-end h-full">
                {salesChart.map((dayItem, idx) => {
                  const heightPct = Math.max(
                    16,
                    Math.round((dayItem.sales / maxDailySales) * 100)
                  );
                  const isSelected = idx === activeDayIndex;
                  return (
                    <button
                      key={dayItem.dateLabel}
                      type="button"
                      onMouseEnter={() => setActiveDayIndex(idx)}
                      onFocus={() => setActiveDayIndex(idx)}
                      onClick={() => setActiveDayIndex(idx)}
                      aria-label={`${dayItem.day} ${dayItem.dateLabel}: ${formatRs(dayItem.sales)} across ${dayItem.orders} orders`}
                      className="group h-full flex flex-col items-center justify-end gap-2 cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`font-mono-num text-[10px] sm:text-xs transition-colors ${
                          isSelected
                            ? 'font-semibold text-purple-700'
                            : 'text-zinc-400 group-hover:text-[#111113]'
                        }`}
                      >
                        {Math.round(dayItem.sales / 1000)}k
                      </span>
                      <div className="w-full max-w-[44px] flex-1 flex items-end">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-md transition-colors ${
                            isSelected
                              ? 'bg-[#7C3AED]'
                              : 'bg-zinc-900/85 group-hover:bg-purple-500'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 sm:gap-4 pt-2.5">
              {salesChart.map((dayItem, idx) => (
                <div
                  key={dayItem.dateLabel}
                  className={`text-center text-xs ${
                    idx === activeDayIndex
                      ? 'font-semibold text-[#111113]'
                      : 'text-zinc-500'
                  }`}
                >
                  {dayItem.day}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Low Stock Alert (< 5 stock) */}
        <section
          aria-label="Low Stock Alert"
          className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-5 sm:p-6 flex flex-col"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle
                className="w-4 h-4 text-amber-600 shrink-0"
                aria-hidden="true"
              />
              <h2 className="font-display text-base font-semibold text-[#111113]">
                Low Stock Alert
              </h2>
            </div>
            <span className="text-xs font-medium text-zinc-500">
              Under 5 units
            </span>
          </div>

          {lowStockProducts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
              <p className="text-sm font-medium text-[#111113]">
                All stock levels healthy
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                No products have fewer than 5 units remaining.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 flex-1">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ProductThumbnail product={product} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#111113] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-zinc-500 truncate">
                        {product.category} · {product.colour}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`font-mono-num text-xs font-semibold ${
                        product.stock === 0 ? 'text-rose-700' : 'text-amber-700'
                      }`}
                    >
                      {product.stock} left
                    </span>
                    <button
                      type="button"
                      onClick={() => onEditProduct(product)}
                      className="px-2.5 py-1.5 text-xs font-medium text-purple-700 hover:bg-purple-50 border border-purple-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Restock
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recent Orders Table */}
      <section
        aria-label="Recent Orders"
        className="bg-white border border-zinc-200 rounded-xl overflow-hidden"
      >
        <div className="px-5 sm:px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-[#111113]">
              Recent Orders
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Click any order to view full fulfillment details
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:text-purple-900 whitespace-nowrap cursor-pointer"
          >
            <span>View all orders</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70 text-xs font-medium text-zinc-500">
                <th className="py-3 px-5 whitespace-nowrap">Order ID</th>
                <th className="py-3 px-4 whitespace-nowrap">Customer</th>
                <th className="py-3 px-4 whitespace-nowrap">Items</th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Total</th>
                <th className="py-3 px-5 whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm">
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => onSelectOrder(order)}
                  className="hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <td className="py-3.5 px-5 font-mono-num font-medium text-[#111113] whitespace-nowrap">
                    {order.id}
                  </td>
                  <td className="py-3.5 px-4 text-[#111113] whitespace-nowrap">
                    {order.customerName}
                  </td>
                  <td className="py-3.5 px-4 font-mono-num text-zinc-600 whitespace-nowrap">
                    {countOrderItems(order)} item
                    {countOrderItems(order) === 1 ? '' : 's'}
                  </td>
                  <td className="py-3.5 px-4 font-mono-num font-medium text-[#111113] text-right whitespace-nowrap">
                    {formatRs(order.total)}
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <OrderStatusIndicator status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
