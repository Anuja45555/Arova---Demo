import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PackageCheck,
  Truck,
  XCircle,
} from 'lucide-react';
import type { OrderStatus, ProductStatus } from '../types/store';

interface OrderStatusIndicatorProps {
  status: OrderStatus;
}

export function OrderStatusIndicator({ status }: OrderStatusIndicatorProps) {
  const config: Record<
    OrderStatus,
    { color: string; Icon: typeof Clock }
  > = {
    Pending: { color: 'text-amber-700', Icon: Clock },
    Confirmed: { color: 'text-purple-700', Icon: CheckCircle2 },
    Shipped: { color: 'text-sky-700', Icon: Truck },
    Delivered: { color: 'text-emerald-700', Icon: PackageCheck },
    Cancelled: { color: 'text-rose-700', Icon: XCircle },
  };

  const { color, Icon } = config[status];

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${color}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

interface ProductStatusIndicatorProps {
  status: ProductStatus;
}

export function ProductStatusIndicator({ status }: ProductStatusIndicatorProps) {
  const color =
    status === 'Active'
      ? 'text-emerald-700'
      : status === 'Low Stock'
        ? 'text-amber-700'
        : 'text-rose-700';

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${color}`}>
      {status === 'Active' ? (
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : status === 'Low Stock' ? (
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}
