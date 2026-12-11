import { Heart, Ruler, Search, X } from 'lucide-react';
import type { RefObject } from 'react';
import type {
  CategoryFilter,
  ColorFilter,
  PriceRangeFilter,
  Product,
  ProductColor,
  ProductSize,
  SizeFilter,
} from '../types/store';
import { ProductCard } from './ProductCard';

interface ShopSectionProps {
  products: Product[];
  totalCatalogCount: number;
  category: CategoryFilter;
  priceRange: PriceRangeFilter;
  sizeFilter: SizeFilter;
  colorFilter: ColorFilter;
  searchQuery: string;
  wishlistOnly: boolean;
  wishlistIds: string[];
  searchInputRef: RefObject<HTMLInputElement | null>;
  onCategoryChange: (category: CategoryFilter) => void;
  onPriceRangeChange: (priceRange: PriceRangeFilter) => void;
  onSizeFilterChange: (size: SizeFilter) => void;
  onColorFilterChange: (color: ColorFilter) => void;
  onSearchChange: (query: string) => void;
  onToggleWishlistOnly: () => void;
  onResetFilters: () => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
  onOpenSizeGuide: () => void;
}

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'sale', label: 'Sale' },
];

export function ShopSection({
  products,
  totalCatalogCount,
  category,
  priceRange,
  sizeFilter,
  colorFilter,
  searchQuery,
  wishlistOnly,
  wishlistIds,
  searchInputRef,
  onCategoryChange,
  onPriceRangeChange,
  onSizeFilterChange,
  onColorFilterChange,
  onSearchChange,
  onToggleWishlistOnly,
  onResetFilters,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
  onOpenSizeGuide,
}: ShopSectionProps) {
  const hasActiveFilters =
    category !== 'all' ||
    priceRange !== 'all' ||
    sizeFilter !== 'all' ||
    colorFilter !== 'all' ||
    wishlistOnly ||
    searchQuery.trim() !== '';

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="flex flex-col gap-4 border-b border-[#111111]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#6B655E]">
            Showing <span className="tabular-nums font-semibold text-[#111111]">{products.length}</span>{' '}
            of <span className="tabular-nums">{totalCatalogCount}</span> styles · Click any photo for
            full details
          </p>
          <h2
            id="shop-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
          >
            The Arova Collection
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleWishlistOnly}
            aria-pressed={wishlistOnly}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              wishlistOnly
                ? 'border-[#111111] bg-[#F0D9D4] text-[#111111]'
                : 'border-[#111111]/15 bg-white text-[#111111] hover:bg-[#EFEAE2]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${wishlistOnly ? 'fill-[#111111]' : ''}`}
              aria-hidden="true"
            />
            <span>Saved ({wishlistIds.length})</span>
          </button>

          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#111111]/15 bg-white px-4 py-2 text-xs font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEAE2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span>Size Guide</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar: Men/Women, Price, Size, Colour, Search */}
      <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EFEAE2] p-1.5"
          role="group"
          aria-label="Filter by category"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onCategoryChange(tab.id)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'text-[#4B4640] hover:bg-white/60 hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search, Price, Size, and Colour Filters */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
          <div className="relative sm:col-span-2 lg:w-56">
            <label htmlFor="catalog-search" className="sr-only">
              Search clothing products
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B655E]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tees, linen..."
              className="h-11 w-full rounded-lg border border-[#111111]/15 bg-white pr-9 pl-9 text-sm text-[#111111] placeholder:text-[#7B756D] focus:border-[#111111] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#6B655E] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div>
            <label htmlFor="price-filter" className="sr-only">
              Filter by price
            </label>
            <select
              id="price-filter"
              value={priceRange}
              onChange={(e) => onPriceRangeChange(e.target.value as PriceRangeFilter)}
              className="h-11 w-full rounded-lg border border-[#111111]/15 bg-white px-3 text-sm font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="all">All Prices</option>
              <option value="under-4500">Under Rs. 4,500</option>
              <option value="4500-6000">Rs. 4,500 – Rs. 6,000</option>
              <option value="over-6000">Over Rs. 6,000</option>
            </select>
          </div>

          <div>
            <label htmlFor="size-filter" className="sr-only">
              Filter by size
            </label>
            <select
              id="size-filter"
              value={sizeFilter}
              onChange={(e) => onSizeFilterChange(e.target.value as SizeFilter)}
              className="h-11 w-full rounded-lg border border-[#111111]/15 bg-white px-3 text-sm font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="all">All Sizes</option>
              <option value="S">Size S</option>
              <option value="M">Size M</option>
              <option value="L">Size L</option>
              <option value="XL">Size XL</option>
              <option value="XXL">Size XXL</option>
            </select>
          </div>

          <div>
            <label htmlFor="color-filter" className="sr-only">
              Filter by colour
            </label>
            <select
              id="color-filter"
              value={colorFilter}
              onChange={(e) => onColorFilterChange(e.target.value as ColorFilter)}
              className="h-11 w-full rounded-lg border border-[#111111]/15 bg-white px-3 text-sm font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="all">All Colours</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
              <option value="Beige">Beige</option>
              <option value="Blue">Blue</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {products.length > 0 ? (
        <div
          data-testid="product-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7"
        >
          {products.map((product) => (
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
        <div className="mt-10 rounded-2xl border border-[#111111]/10 bg-[#EFEAE2] p-10 text-center">
          <p className="font-display text-xl font-bold text-[#111111]">No matching styles found</p>
          <p className="mt-2 text-sm text-[#4B4640]">
            Try clearing your filters or saving styles to your wishlist.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#2B2927] cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </section>
  );
}
