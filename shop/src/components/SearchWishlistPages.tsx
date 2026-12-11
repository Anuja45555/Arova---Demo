import { Heart, Search, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { AppView, Product, ProductColor, ProductSize } from '../types/store';
import { filterProducts } from '../utils/storeLogic';
import { Breadcrumb } from './Breadcrumb';
import { ProductCard } from './ProductCard';

interface SearchPageProps {
  query: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
  onNavigate: (view: AppView) => void;
}

export function SearchPage({
  query,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
  onNavigate,
}: SearchPageProps) {
  const [draftQuery, setDraftQuery] = useState(query);

  const results = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: 'all',
        priceRange: 'all',
        size: 'all',
        color: 'all',
        searchQuery: query,
      }),
    [query]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ page: 'search', query: draftQuery });
  };

  return (
    <div data-testid="search-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumb
        items={[{ label: 'Home', view: { page: 'home' } }, { label: 'Search Results' }]}
        onNavigate={onNavigate}
      />

      <div className="rounded-2xl border border-[#111111]/10 bg-white p-6 sm:p-8">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
          {query.trim() ? `Search Results for “${query.trim()}”` : 'Search AROVA Catalogue'}
        </h1>
        <p className="mt-1.5 text-sm text-[#5F5951]">
          {results.length} matching {results.length === 1 ? 'style' : 'styles'} found across Men,
          Women &amp; Kids.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex max-w-xl gap-2.5">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B655E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={draftQuery}
              onChange={(e) => setDraftQuery(e.target.value)}
              placeholder="Search hoodies, sarees, linen shirts, kids..."
              aria-label="Search clothing catalog"
              className="h-11 w-full rounded-lg border border-[#111111]/15 bg-[#FAF8F5] pr-4 pl-10 text-sm text-[#111111] placeholder:text-[#8E877E] focus:border-[#111111] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-lg bg-[#111111] px-5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#2B2927] cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {results.length > 0 ? (
        <div
          data-testid="search-results-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {results.map((product) => (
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
      ) : (
        <div className="mt-8 rounded-2xl border border-[#111111]/10 bg-white px-6 py-14 text-center">
          <p className="font-display text-xl font-bold text-[#111111]">
            No garments match “{query}”
          </p>
          <p className="mt-2 text-sm text-[#5F5951]">
            Try searching for saree, hoodie, denim, linen, lehenga, or kids.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop' })}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Browse Shop All</span>
          </button>
        </div>
      )}
    </div>
  );
}

interface WishlistPageProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
  onNavigate: (view: AppView) => void;
}

export function WishlistPage({
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
  onNavigate,
}: WishlistPageProps) {
  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  return (
    <div data-testid="wishlist-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumb
        items={[{ label: 'Home', view: { page: 'home' } }, { label: 'Wishlist' }]}
        onNavigate={onNavigate}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111111]/10 pb-6">
        <div>
          <p className="text-xs font-medium text-[#6B655E]">Your Saved Pieces</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#111111]">
            Wishlist ({savedProducts.length})
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop' })}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#111111]/15 bg-white px-4 text-xs font-semibold text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
        >
          <span>Continue Shopping</span>
        </button>
      </div>

      {savedProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={true}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[#111111]/10 bg-white px-6 py-16 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F0D9D4] text-[#111111]">
            <Heart className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-[#111111]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[#5F5951]">
            Tap the heart icon on any piece to bookmark it for later.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop' })}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111111] px-6 py-2.5 text-xs font-semibold text-[#FAF8F5] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Explore Shop All</span>
          </button>
        </div>
      )}
    </div>
  );
}
