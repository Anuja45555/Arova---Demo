import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STORE_INFO } from '../data/catalog';
import type { CartItem, ProductColor, ProductSize } from '../types/store';
import { calculateCartTotals, formatLKR } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

interface CartPageProps {
  items: CartItem[];
  appliedPromoCode: string | null;
  onBackToShop: () => void;
  onOpenProduct: (productId: string) => void;
  onUpdateQuantity: (
    productId: string,
    size: ProductSize,
    color: ProductColor,
    delta: number
  ) => void;
  onRemoveItem: (productId: string, size: ProductSize, color: ProductColor) => void;
  onApplyPromoCode: (code: string | null) => void;
  onProceedToCheckout: () => void;
}

export function CartPage({
  items,
  appliedPromoCode,
  onBackToShop,
  onOpenProduct,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromoCode,
  onProceedToCheckout,
}: CartPageProps) {
  const [promoInput, setPromoInput] = useState(appliedPromoCode ?? '');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const totals = calculateCartTotals(items, appliedPromoCode);
  const progressPercent = Math.min(
    100,
    Math.round((totals.discountedSubtotal / STORE_INFO.freeDeliveryThreshold) * 100)
  );

  const handlePromoApply = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromoCode(null);
      setPromoFeedback(null);
      return;
    }
    if (cleaned === STORE_INFO.promoCode) {
      onApplyPromoCode(cleaned);
      setPromoFeedback('AROVA10 applied — 10% off your order.');
    } else {
      setPromoFeedback('Try code AROVA10 for 10% off.');
    }
  };

  return (
    <div data-testid="cart-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/10 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F5951] hover:text-[#111111] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Continue Shopping</span>
          </button>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111]">
            Your Shopping Bag ({totals.itemCount})
          </h1>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-[#111111]/10 bg-white p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#9C958B]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#111111]">
            Your shopping bag is empty
          </h2>
          <p className="mt-2 text-sm text-[#6B655E]">
            Explore Drop 04 and add pieces over Rs. 5,000 for free islandwide delivery.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-6 inline-flex min-h-[46px] items-center rounded-lg bg-[#111111] px-6 text-xs font-semibold text-[#FAF8F5] hover:bg-[#2B2927] cursor-pointer"
          >
            Shop New Drop
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Itemized Cart Table/Cards */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-xl border border-[#111111]/10 bg-white p-4">
              <p className="text-xs font-medium text-[#111111]">
                {totals.qualifiesForFreeDelivery ? (
                  <span>You unlocked Free Islandwide Delivery!</span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatLKR(totals.amountToFreeDelivery)}</strong>{' '}
                    more for Free Delivery
                  </span>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAE2]">
                <div
                  className="h-full bg-[#111111] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex flex-col gap-4 rounded-2xl border border-[#111111]/10 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(item.product.id)}
                    className="h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-[#EFEAE2] cursor-pointer"
                  >
                    <ProductVisual
                      product={item.product}
                      color={item.color}
                      viewMode="photo"
                      compact={true}
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#6B655E]">{item.product.categoryLabel}</p>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(item.product.id)}
                          className="mt-0.5 text-left font-display text-lg font-bold text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          {item.product.name}
                        </button>
                        <p className="mt-1 text-xs text-[#4B4640]">
                          Size <strong className="text-[#111111]">{item.size}</strong>{' '}
                          <span aria-hidden="true">·</span> Colour{' '}
                          <strong className="text-[#111111]">{item.color}</strong>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size, item.color)}
                        aria-label={`Remove ${item.product.name}`}
                        className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-[#6B655E] hover:bg-[#FAF8F5] hover:text-[#111111] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#111111]/8">
                      <div className="inline-flex items-center rounded-lg border border-[#111111]/15 bg-[#FAF8F5]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, item.color, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, item.color, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-base font-bold text-[#111111]">
                          {formatLKR(item.product.price * item.quantity)}
                        </p>
                        <p className="text-xs text-[#6B655E]">
                          {formatLKR(item.product.price)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#111111]/10 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#111111]">Order Summary</h2>

              <form onSubmit={handlePromoApply} className="mt-4 space-y-1.5">
                <label htmlFor="cart-promo" className="text-xs font-medium text-[#4B4640]">
                  Promo code (AROVA10 for 10% off)
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="AROVA10"
                    className="h-10 flex-1 rounded-lg border border-[#111111]/15 bg-[#FAF8F5] px-3 text-xs uppercase text-[#111111] focus:border-[#111111] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-lg border border-[#111111]/20 bg-white px-4 text-xs font-semibold text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && <p className="text-xs text-[#4B4640]">{promoFeedback}</p>}
              </form>

              <div className="mt-6 space-y-2.5 border-t border-[#111111]/10 pt-4 text-sm tabular-nums">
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

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#111111] px-5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2B2927] cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
