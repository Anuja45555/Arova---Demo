import { ArrowLeft, Banknote, Building2, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STORE_INFO } from '../data/catalog';
import type {
  CartItem,
  CheckoutFormDetails,
  OrderConfirmation,
  PaymentMethod,
} from '../types/store';
import { calculateCartTotals, formatLKR, validateCheckoutForm } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

interface CheckoutPageProps {
  items: CartItem[];
  appliedPromoCode: string | null;
  onBackToCart: () => void;
  onPlaceOrder: (confirmation: OrderConfirmation) => void;
}

export function CheckoutPage({
  items,
  appliedPromoCode,
  onBackToCart,
  onPlaceOrder,
}: CheckoutPageProps) {
  const [form, setForm] = useState<CheckoutFormDetails>({
    fullName: '',
    phone: '',
    address: '',
    city: 'Colombo 03',
    paymentMethod: 'cod',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormDetails, string>>>({});

  const totals = calculateCartTotals(items, appliedPromoCode);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateCheckoutForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});

    const confirmation: OrderConfirmation = {
      orderNumber: `ARV-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      paymentMethod: form.paymentMethod,
      items: [...items],
      subtotal: totals.subtotal,
      discount: totals.discount,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
    };
    onPlaceOrder(confirmation);
  };

  return (
    <div data-testid="checkout-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 border-b border-[#111111]/10 pb-5">
        <button
          type="button"
          onClick={onBackToCart}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F5951] hover:text-[#111111] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Bag</span>
        </button>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111]">
          Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Shipping & Payment Form */}
        <form
          id="arova-checkout-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-2xl border border-[#111111]/10 bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-xl font-bold text-[#111111]">Delivery Information</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#111111]">
                Full Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Kavindi Perera"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#111111]/15 bg-[#FAF8F5] px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#9B2C2C]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-phone" className="block text-xs font-semibold text-[#111111]">
                Phone Number *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="077 456 7890"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#111111]/15 bg-[#FAF8F5] px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#111111]">
              Delivery Address *
            </label>
            <input
              id="checkout-address"
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="No. 45/2, Galle Road"
              className="mt-1.5 h-11 w-full rounded-lg border border-[#111111]/15 bg-[#FAF8F5] px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
            />
            {errors.address && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-city" className="block text-xs font-semibold text-[#111111]">
                City / District *
              </label>
              <input
                id="checkout-city"
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Colombo 03"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#111111]/15 bg-[#FAF8F5] px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
              {errors.city && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-xs font-semibold text-[#111111]">
                Order Notes (Optional)
              </label>
              <input
                id="checkout-notes"
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Call on arrival"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#111111]/15 bg-[#FAF8F5] px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Method: Cash on Delivery / Bank Transfer */}
          <div className="border-t border-[#111111]/10 pt-6">
            <h2 className="font-display text-lg font-bold text-[#111111]">Payment Method</h2>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(['cod', 'bank-transfer'] as PaymentMethod[]).map((method) => {
                const selected = form.paymentMethod === method;
                const isCod = method === 'cod';
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setForm({ ...form, paymentMethod: method })}
                    aria-pressed={selected}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-100 cursor-pointer ${
                      selected
                        ? 'border-[#111111] bg-[#EFEAE2] ring-1 ring-[#111111]'
                        : 'border-[#111111]/15 bg-[#FAF8F5] hover:border-[#111111]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {isCod ? (
                        <Banknote className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" aria-hidden="true" />
                      ) : (
                        <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" aria-hidden="true" />
                      )}
                      <div>
                        <p className="text-sm font-bold text-[#111111]">
                          {isCod ? 'Cash on Delivery' : 'Bank Transfer'}
                        </p>
                        <p className="mt-0.5 text-xs text-[#4B4640]">
                          {isCod
                            ? 'Pay cash to courier upon arrival.'
                            : 'Transfer via CEFTS / online banking.'}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${
                        selected
                          ? 'border-[5px] border-[#111111] bg-white'
                          : 'border-[#111111]/30 bg-white'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {form.paymentMethod === 'bank-transfer' && (
              <div
                data-testid="bank-transfer-info"
                className="mt-4 rounded-xl border border-[#111111]/10 bg-[#FAF8F5] p-4 text-xs text-[#4B4640]"
              >
                <p className="font-bold text-[#111111]">AROVA Bank Transfer Details</p>
                <p className="mt-1">{STORE_INFO.bankDetails.bankName}</p>
                <p>Account Name: {STORE_INFO.bankDetails.accountName}</p>
                <p className="tabular-nums font-semibold text-[#111111]">
                  Account No: {STORE_INFO.bankDetails.accountNumber}
                </p>
                <p className="mt-1.5 text-[11px] text-[#6B655E]">
                  Share your transfer slip on WhatsApp ({STORE_INFO.phoneDisplay}) with your Order
                  Number after placing order.
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#111111] px-6 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2B2927] cursor-pointer"
          >
            Place Order ({formatLKR(totals.total)})
          </button>
        </form>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#111111]/10 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              Items in Order ({totals.itemCount})
            </h2>

            <ul className="mt-4 divide-y divide-[#111111]/8">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex items-center gap-3.5 py-3"
                >
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#EFEAE2]">
                    <ProductVisual
                      product={item.product}
                      color={item.color}
                      viewMode="photo"
                      compact={true}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#111111]">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#6B655E]">
                      Size {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#111111] tabular-nums">
                    {formatLKR(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#111111]/10 pt-4 text-sm tabular-nums">
              <div className="flex justify-between text-[#4B4640]">
                <span>Subtotal</span>
                <span>{formatLKR(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-[#2E5939]">
                  <span>Discount (AROVA10)</span>
                  <span>−{formatLKR(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#4B4640]">
                <span>Delivery</span>
                <span>{totals.deliveryFee === 0 ? 'Free' : formatLKR(totals.deliveryFee)}</span>
              </div>
              <div className="flex justify-between border-t border-[#111111]/10 pt-3 text-base font-bold text-[#111111]">
                <span>Total</span>
                <span>{formatLKR(totals.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface OrderConfirmedPageProps {
  confirmation: OrderConfirmation;
  onContinueShopping: () => void;
}

export function OrderConfirmedPage({
  confirmation,
  onContinueShopping,
}: OrderConfirmedPageProps) {
  return (
    <div
      data-testid="order-confirmation"
      className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="rounded-2xl border border-[#111111]/10 bg-white p-7 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#DCE6DF] px-3.5 py-2 text-xs font-bold text-[#111111]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Order #{confirmation.orderNumber} Confirmed</span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold text-[#111111] sm:text-3xl">
          Thank you, {confirmation.customerName}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4B4640]">
          Your parcel is being packed at our Galle Road, Colombo 03 studio and will arrive in 2–3
          days via Islandwide Courier.
        </p>

        <div className="mt-6 rounded-xl bg-[#FAF8F5] p-5 text-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#6B655E]">Shipping To</p>
              <p className="mt-1 font-semibold text-[#111111]">{confirmation.address}</p>
              <p className="text-[#4B4640]">{confirmation.city}</p>
              <p className="mt-1 tabular-nums text-[#4B4640]">{confirmation.phone}</p>
            </div>
            <div>
              <p className="text-xs text-[#6B655E]">Payment Method</p>
              <p className="mt-1 font-semibold text-[#111111]">
                {confirmation.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
              </p>
              <p className="mt-3 text-xs text-[#6B655E]">Total Amount</p>
              <p className="font-bold text-[#111111] tabular-nums">
                {formatLKR(confirmation.total)}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onContinueShopping}
          className="mt-8 min-h-[46px] w-full rounded-lg bg-[#111111] px-6 text-sm font-semibold text-[#FAF8F5] hover:bg-[#2B2927] cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
