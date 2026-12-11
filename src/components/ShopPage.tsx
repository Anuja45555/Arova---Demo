import { ArrowRight, RotateCcw, Ruler, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type {
  AppView,
  CategoryFilter,
  ColorFilter,
  PriceRangeFilter,
  Product,
  ProductColor,
  ProductSize,
  SizeFilter,
  SortOption,
} from '../types/store';
import { filterProducts } from '../utils/storeLogic';
import { Breadcrumb } from './Breadcrumb';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
  onOpenSizeGuide: () => void;
  onNavigate: (view: AppView) => void;
}

const SHOP_CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Styles' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'sale', label: 'Sale' },
];

const PRICE_OPTIONS: { id: PriceRangeFilter; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-4500', label: 'Under Rs. 4,500' },
  { id: '4500-6000', label: 'Rs. 4,500 – Rs. 6,000' },
  { id: 'over-6000', label: 'Over Rs. 6,000' },
];

const SIZE_OPTIONS: SizeFilter[] = ['all', 'S', 'M', 'L', 'XL', 'XXL'];
const COLOR_OPTIONS: ColorFilter[] = ['all', 'Black', 'White', 'Beige', 'Blue'];
const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'popular', label: 'Most Popular' },
  { id: 'newest', label: 'Newest First' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

const PAGE_SIZE = 12;

export function ShopPage({
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
  onOpenSizeGuide,
  onNavigate,
}: ShopPageProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [sizeFilter, setSizeFilter] = useState<SizeFilter>('all');
  const [colorFilter, setColorFilter] = useState<ColorFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category,
        priceRange,
        size: sizeFilter,
        color: colorFilter,
        searchQuery: '',
        sortBy,
      }),
    [category, priceRange, sizeFilter, colorFilter, sortBy]
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleProducts = filteredProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const hasActiveFilters =
    category !== 'all' ||
    priceRange !== 'all' ||
    sizeFilter !== 'all' ||
    colorFilter !== 'all' ||
    sortBy !== 'popular';

  const handleResetFilters = () => {
    setCategory('all');
    setPriceRange('all');
    setSizeFilter('all');
    setColorFilter('all');
    setSortBy('popular');
    setCurrentPage(1);
  };

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#111111]/10 pb-3">
        <span className="text-xs font-bold tracking-wider text-[#111111] uppercase">Filters</span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F5951] hover:text-[#111111] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h2 className="text-xs font-bold tracking-wide text-[#111111] uppercase">Category</h2>
        <div className="mt-2.5 flex flex-col gap-1.5">
          {SHOP_CATEGORIES.map((opt) => {
            const active = category === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setCategory(opt.id);
                  setCurrentPage(1);
                }}
                aria-pressed={active}
                className={`flex min-h-[36px] items-center justify-between rounded-lg px-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'bg-[#FAF8F5] text-[#4B4640] hover:bg-[#EFEAE2] hover:text-[#111111]'
                }`}
              >
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h2 className="text-xs font-bold tracking-wide text-[#111111] uppercase">Price Range</h2>
        <div className="mt-2.5 flex flex-col gap-1.5">
          {PRICE_OPTIONS.map((opt) => {
            const active = priceRange === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPriceRange(opt.id);
                  setCurrentPage(1);
                }}
                aria-pressed={active}
                className={`flex min-h-[36px] items-center rounded-lg px-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'bg-[#FAF8F5] text-[#4B4640] hover:bg-[#EFEAE2] hover:text-[#111111]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold tracking-wide text-[#111111] uppercase">Size</h2>
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F5951] underline underline-offset-2 hover:text-[#111111] cursor-pointer"
          >
            <Ruler className="h-3 w-3" aria-hidden="true" />
            <span>Size Guide</span>
          </button>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {SIZE_OPTIONS.map((sz) => {
            const active = sizeFilter === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => {
                  setSizeFilter(sz);
                  setCurrentPage(1);
                }}
                aria-pressed={active}
                className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'border border-[#111111]/12 bg-white text-[#4B4640] hover:border-[#111111]'
                }`}
              >
                {sz === 'all' ? 'All' : sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colour Filter */}
      <div>
        <h2 className="text-xs font-bold tracking-wide text-[#111111] uppercase">Colour</h2>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {COLOR_OPTIONS.map((col) => {
            const active = colorFilter === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => {
                  setColorFilter(col);
                  setCurrentPage(1);
                }}
                aria-pressed={active}
                className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'border border-[#111111]/12 bg-white text-[#4B4640] hover:border-[#111111]'
                }`}
              >
                {col === 'all' ? 'All Colours' : col}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div data-testid="shop-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumb
        items={[{ label: 'Home', view: { page: 'home' } }, { label: 'Shop All' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title & Sort Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111111]/10 pb-6">
        <div>
          <p className="text-xs font-medium text-[#6B655E]">
            Full AROVA Studio Catalogue · Cash on Delivery
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            Shop All
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#111111]/15 bg-white px-4 text-xs font-semibold text-[#111111] lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filter Styles'}</span>
          </button>

          <label className="flex items-center gap-2 text-xs font-medium text-[#5F5951]">
            <span className="whitespace-nowrap">Sort by</span>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setCurrentPage(1);
              }}
              className="min-h-[42px] rounded-lg border border-[#111111]/15 bg-white px-3 text-xs font-semibold text-[#111111] focus:border-[#111111] focus:outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Main Split: Left Sidebar Filters + Product Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside
          aria-label="Shop filters"
          className={`lg:col-span-3 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}
        >
          <div className="rounded-2xl border border-[#111111]/10 bg-white p-5 lg:sticky lg:top-24">
            {sidebarContent}
          </div>
        </aside>

        {/* Right Product Grid (12 products per page) */}
        <div className="lg:col-span-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B655E]">
            <span data-testid="shop-results-count">
              Showing {visibleProducts.length} of {filteredProducts.length} styles
              {totalPages > 1 ? ` · Page ${safePage} of ${totalPages}` : ''}
            </span>
          </div>

          {visibleProducts.length > 0 ? (
            <>
              <div
                data-testid="shop-product-grid"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
              >
                {visibleProducts.map((product) => (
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

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2 border-t border-[#111111]/10 pt-6">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const active = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setCurrentPage(pageNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`inline-flex h-10 min-w-[40px] items-center justify-center rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#111111] text-[#FAF8F5]'
                            : 'border border-[#111111]/15 bg-white text-[#111111] hover:bg-[#EFEAE2]'
                        }`}
                      >
                        Page {pageNum}
                      </button>
                    );
                  })}
                  {safePage < totalPages && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#EFEAE2] px-4 text-xs font-semibold text-[#111111] hover:bg-[#E4DDD0] cursor-pointer"
                    >
                      <span>Next 10 Styles</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-[#111111]/10 bg-white px-6 py-16 text-center">
              <p className="font-display text-xl font-bold text-[#111111]">
                No matching pieces found
              </p>
              <p className="mt-2 text-sm text-[#5F5951]">
                Try resetting your category, size, or price filter.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
