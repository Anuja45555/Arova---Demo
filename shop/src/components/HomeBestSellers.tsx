import { Check, Heart, ShoppingBag } from 'lucide-react';
import { HOME_BEST_SELLER_IDS, PRODUCTS } from '../data/catalog';
import type { AppView, Product, ProductColor, ProductSize } from '../types/store';
import { ProductCard } from './ProductCard';

interface HomeBestSellersProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
  onNavigate: (view: AppView) => void;
}

export function HomeBestSellers({
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
  onNavigate,
}: HomeBestSellersProps) {
  const bestSellers = HOME_BEST_SELLER_IDS.map((id) =>
    PRODUCTS.find((product) => product.id === id)
  ).filter((p): p is Product => Boolean(p));

  return (
    <section
      id="best-sellers"
      aria-labelledby="best-sellers-heading"
      className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8 lg:pb-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111111]/10 pb-6">
        <div>
          <p className="text-xs font-medium text-[#6B655E]">Colombo 03 Weekly Edit</p>
          <h2
            id="best-sellers-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
          >
            Best Sellers This Week
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop' })}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#111111]/15 bg-white px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Shop All ({PRODUCTS.length} Styles)</span>
        </button>
      </div>

      <div
        data-testid="home-bestsellers-grid"
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isWishlisted={wishlistIds.includes(product.id)}
            onToggleWishlist={onToggleWishlist}
            onOpenProduct={onOpenProduct}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#111111]/10 bg-[#EFEAE2]/60 px-5 py-4 text-xs text-[#4B4640]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            220 GSM Premium Fabrics
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            Click any product photo for 4 colours &amp; size chart
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop' })}
          className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer"
        >
          Explore full catalogue →
        </button>
      </div>
    </section>
  );
}
