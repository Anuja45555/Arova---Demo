import { useState } from 'react';
import { Eye, Search } from 'lucide-react';
import type { Order, OrderStatus } from '../types/store';
import {
  countOrderItems,
  filterOrders,
  formatRs,
} from '../utils/storeLogic';

interface OrdersViewProps {
  orders: Order[];
  onChangeStatus: (orderId: string, status: OrderStatus) => void;
  onSelectOrder: (order: Order) => void;
}

const STATUS_TABS: (OrderStatus | 'All')[] = [
  'All',
  'Pending',
  'Confirmed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export function OrdersView({
  orders,
  onChangeStatus,
  onSelectOrder,
}: OrdersViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'All'>('All');

  const filtered = filterOrders(orders, searchQuery, statusFilter);

  return (
    <div className="space-y-5">
      {/* Search + Status Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Order ID, customer, phone, city..."
            aria-label="Search orders"
            className="w-full h-10 pl-10 pr-3.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg overflow-x-auto">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#111113] shadow-xs'
                    : 'text-zinc-600 hover:text-[#111113]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-sm font-semibold text-[#111113]">
              No matching orders
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Try a different order ID or clear the selected status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/70 text-xs font-medium text-zinc-500">
                  <th className="py-3 px-5 whitespace-nowrap">Order ID</th>
                  <th className="py-3 px-4 whitespace-nowrap">Customer Name</th>
                  <th className="py-3 px-4 whitespace-nowrap">Phone</th>
                  <th className="py-3 px-4 whitespace-nowrap">Address</th>
                  <th className="py-3 px-4 whitespace-nowrap">Items</th>
                  <th className="py-3 px-4 whitespace-nowrap text-right">Total</th>
                  <th className="py-3 px-4 whitespace-nowrap">Date</th>
                  <th className="py-3 px-4 whitespace-nowrap">Status</th>
                  <th className="py-3 px-5 whitespace-nowrap text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filtered.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => onSelectOrder(order)}
                    className="hover:bg-zinc-50/90 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-5 font-mono-num font-semibold text-[#111113] whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#111113] whitespace-nowrap">
                      {order.customerName}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-xs text-zinc-600 whitespace-nowrap">
                      {order.phone}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-600 max-w-[220px] truncate">
                      {order.address}, {order.city}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-zinc-600 whitespace-nowrap">
                      {countOrderItems(order)}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num font-medium text-[#111113] text-right whitespace-nowrap">
                      {formatRs(order.total)}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-xs text-zinc-500 whitespace-nowrap">
                      {order.date}
                    </td>
                    <td
                      className="py-3.5 px-4 whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <select
                        aria-label={`Status for order ${order.id}`}
                        value={order.status}
                        onChange={(e) =>
                          onChangeStatus(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className="h-8 px-2.5 text-xs font-medium bg-white border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 cursor-pointer"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectOrder(order);
                        }}
                        aria-label={`View details for order ${order.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-purple-700 hover:bg-purple-50 border border-purple-200 rounded-md cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
