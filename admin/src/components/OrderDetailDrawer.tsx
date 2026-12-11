import { MapPin, Phone, User, X } from 'lucide-react';
import type { Order, OrderStatus } from '../types/store';
import { formatRs } from '../utils/storeLogic';
import { OrderStatusIndicator } from './StatusIndicator';

interface OrderDetailDrawerProps {
  order: Order;
  onChangeStatus: (orderId: string, status: OrderStatus) => void;
  onClose: () => void;
}

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export function OrderDetailDrawer({
  order,
  onChangeStatus,
  onClose,
}: OrderDetailDrawerProps) {
  const itemsSubtotal = order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-detail-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg bg-white h-full border-l border-zinc-200 flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-3">
              <h2
                id="order-detail-title"
                className="font-display text-lg font-semibold text-[#111113] font-mono-num"
              >
                Order {order.id}
              </h2>
              <OrderStatusIndicator status={order.status} />
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">
              Placed on {order.date} · {order.paymentMethod}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order details"
            className="p-2 text-zinc-400 hover:text-[#111113] rounded-lg hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Status Update */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-zinc-500">
                Fulfillment Status
              </p>
              <p className="text-sm font-medium text-[#111113] mt-0.5">
                Update order progress
              </p>
            </div>
            <select
              aria-label={`Change status for order ${order.id}`}
              value={order.status}
              onChange={(e) =>
                onChangeStatus(order.id, e.target.value as OrderStatus)
              }
              className="h-9 px-3 text-sm font-medium bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            >
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Customer Details */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">
              Customer & Delivery Address
            </h3>
            <div className="border border-zinc-200 rounded-xl p-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-[#111113] font-medium">
                <User className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                <span>{order.customerName}</span>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-600 font-mono-num text-xs">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                <span>{order.phone}</span>
              </div>
              <div className="flex items-start gap-2.5 text-zinc-600">
                <MapPin
                  className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {order.address}, {order.city}
                </span>
              </div>
              {order.notes && (
                <p className="pt-2 border-t border-zinc-100 text-xs text-zinc-500">
                  Note: {order.notes}
                </p>
              )}
            </div>
          </div>

          {/* Order Line Items */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 mb-3">
              Items ({order.items.reduce((sum, i) => sum + i.quantity, 0)})
            </h3>
            <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-100">
              {order.items.map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#111113]">
                      {item.productName}
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Size {item.size} · {item.colour} · Qty{' '}
                      <span className="font-mono-num">{item.quantity}</span> ×{' '}
                      <span className="font-mono-num">
                        {formatRs(item.unitPrice)}
                      </span>
                    </p>
                  </div>
                  <p className="font-mono-num text-sm font-semibold text-[#111113] shrink-0">
                    {formatRs(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="border border-zinc-200 rounded-xl p-4 space-y-2 text-sm">
            <div className="flex items-center justify-between text-zinc-600">
              <span>Subtotal</span>
              <span className="font-mono-num">{formatRs(itemsSubtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-zinc-600">
              <span>Delivery Charge</span>
              <span className="font-mono-num">
                {order.deliveryCharge === 0
                  ? 'Free'
                  : formatRs(order.deliveryCharge)}
              </span>
            </div>
            <div className="pt-2 border-t border-zinc-200 flex items-center justify-between font-semibold text-[#111113]">
              <span>Total</span>
              <span className="font-mono-num text-base">
                {formatRs(order.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-zinc-200 bg-zinc-50 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#111113] hover:bg-zinc-800 rounded-lg cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
