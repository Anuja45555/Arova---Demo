import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  Ruler,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  COLOR_SWATCHES,
  GALLERY_VIEWS,
  PRODUCTS,
  SIZE_GUIDE_ROWS,
} from '../data/catalog';
import type { AppView, Product, ProductColor, ProductSize } from '../types/store';
import {
  calculateDiscountPercent,
  formatLKR,
  getRelatedProducts,
} from '../utils/storeLogic';
import { Breadcrumb } from './Breadcrumb';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface ProductDetailsPageProps {
  product: Product;
  wishlistIds: string[];
  onBackToShop: () => void;
  onNavigate: (view: AppView) => void;
  onOpenProduct: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: Product,
    size: ProductSize,
    color: ProductColor,
    quantity: number
  ) => void;
  onBuyNow: (
    product: Product,
    size: ProductSize,
    color: ProductColor,
    quantity: number
  ) => void;
  onOpenSizeGuide: () => void;
}

type DetailTab = 'description' | 'material' | 'care' | 'size-fit' | 'reviews';

const DETAIL_TABS: { id: DetailTab; label: string }[] = [
  { id: 'description', label: 'Description' },
  { id: 'material', label: 'Material & Details' },
  { id: 'care', label: 'Care Instructions' },
  { id: 'size-fit', label: 'Size & Fit' },
  { id: 'reviews', label: 'Reviews with Photos' },
];

export function ProductDetailsPage({
  product,
  wishlistIds,
  onBackToShop,
  onNavigate,
  onOpenProduct,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onOpenSizeGuide,
}: ProductDetailsPageProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.defaultColor);
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('description');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedColor(product.defaultColor);
    setSelectedSize('M');
    setActiveThumbIndex(0);
    setQuantity(1);
    setActiveTab('description');
    setJustAdded(false);
  }, [product]);

  const activeView = GALLERY_VIEWS[activeThumbIndex] ?? GALLERY_VIEWS[0];
  const discountPct = calculateDiscountPercent(product.price, product.oldPrice);
  const isWishlisted = wishlistIds.includes(product.id);
  const relatedProducts = getRelatedProducts(product, PRODUCTS, 4);
  const sizeChartRows = SIZE_GUIDE_ROWS[product.gender];
  const genderLabel =
    product.gender === 'men' ? 'Men' : product.gender === 'women' ? 'Women' : 'Kids';

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleColorSelect = (color: ProductColor) => {
    setSelectedColor(color);
    setActiveThumbIndex(0);
  };

  return (
    <div data-testid="product-details-page" className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
      {/* Multi-page Breadcrumb + Back to Shop */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="[&>nav]:mb-0">
          <Breadcrumb
            items={[
              { label: 'Home', view: { page: 'home' } },
              { label: genderLabel, view: { page: product.gender } },
              {
                label: product.subCategory,
                view: { page: product.gender, subCategory: product.subCategory },
              },
              { label: product.name },
            ]}
            onNavigate={onNavigate}
          />
        </div>

        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#111111]/15 bg-white px-3 text-xs font-semibold text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Shop</span>
        </button>
      </div>

      {/* Main Contiguous Purchase Module */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Big Product Image + 4 Thumbnails */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-20 space-y-3">
            <div
              data-testid="pdp-main-visual"
              data-active-color={selectedColor}
              data-active-view={activeView.id}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#EFEAE2] lg:aspect-auto lg:h-[455px]"
            >
              <ProductVisual
                product={product}
                color={selectedColor}
                viewMode={activeView.mode}
                showColorTag={false}
              />

              <span
                className={`absolute top-4 left-4 rounded px-2.5 py-1 text-xs font-semibold ${
                  product.badge === 'Sale'
                    ? 'bg-[#F0D9D4] text-[#111111]'
                    : 'bg-[#111111] text-[#FAF8F5]'
                }`}
              >
                {product.badge === 'Sale' && discountPct > 0
                  ? `Sale -${discountPct}%`
                  : product.badge}
              </span>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-pressed={isWishlisted}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-sm transition-colors hover:bg-white cursor-pointer"
              >
                <Heart
                  className={`h-5 w-5 ${isWishlisted ? 'fill-[#111111]' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* 4 Thumbnail Buttons - Fully visible at bottom without clipping or truncated labels */}
            <div
              data-testid="pdp-thumbnails"
              className="grid grid-cols-4 gap-2.5 sm:gap-3"
              role="group"
              aria-label="Product gallery thumbnails"
            >
              {GALLERY_VIEWS.map((view, idx) => {
                const active = idx === activeThumbIndex;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveThumbIndex(idx)}
                    aria-pressed={active}
                    aria-label={`View thumbnail ${idx + 1}: ${view.label}`}
                    className="group flex flex-col items-center gap-1.5 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <div
                      className={`h-20 w-full overflow-hidden rounded-xl border bg-[#EFEAE2] transition-all sm:h-24 ${
                        active
                          ? 'border-[#111111] ring-2 ring-[#111111]'
                          : 'border-[#111111]/15 opacity-85 group-hover:opacity-100'
                      }`}
                    >
                      <ProductVisual
                        product={product}
                        color={selectedColor}
                        viewMode={view.mode}
                        compact={true}
                      />
                    </div>
                    <span
                      className={`text-[11px] leading-none whitespace-nowrap ${
                        active ? 'font-bold text-[#111111]' : 'font-medium text-[#5F5951]'
                      }`}
                    >
                      {view.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Product Info & Purchase Controls */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 rounded-2xl border border-[#111111]/10 bg-white p-6 sm:p-8">
            <p className="text-xs font-medium text-[#6B655E]">{product.categoryLabel}</p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
              {product.name}
            </h1>

            {/* Rating + Reviews Count */}
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-0.5" aria-label={`${product.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#111111] text-[#111111]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('reviews');
                  document.getElementById('pdp-tabs')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-semibold text-[#4B4640] underline underline-offset-4 hover:text-[#111111] cursor-pointer tabular-nums"
              >
                {product.rating.toFixed(1)} ({product.reviewCount} Reviews)
              </button>
            </div>

            {/* Price + Old Price + Discount % */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-b border-[#111111]/10 pb-5 tabular-nums">
              <span className="text-2xl font-bold text-[#111111]">{formatLKR(product.price)}</span>
              {product.oldPrice > product.price && (
                <>
                  <span className="text-base text-[#7B756D] line-through">
                    {formatLKR(product.oldPrice)}
                  </span>
                  <span className="rounded bg-[#F0D9D4] px-2 py-0.5 text-xs font-bold text-[#111111]">
                    {discountPct}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
              <PackageCheck className="h-4 w-4 text-[#111111]" aria-hidden="true" />
              <span
                className={
                  product.stockStatus === 'Only 3 Left' ? 'text-[#9B2C2C]' : 'text-[#2E5939]'
                }
              >
                {product.stockStatus}
              </span>
              <span aria-hidden="true" className="text-[#9C958B]">
                ·
              </span>
              <span className="text-[#5F5951]">Ready to ship from Colombo 03</span>
            </div>

            {/* Colour Selector: Black / White / Beige / Blue */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#111111]">
                  Colour: <span data-testid="pdp-selected-color">{selectedColor}</span>
                </span>
              </div>

              <div
                className="mt-2.5 flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Select product colour"
              >
                {product.colors.map((color) => {
                  const swatch = COLOR_SWATCHES[color];
                  const active = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleColorSelect(color)}
                      aria-pressed={active}
                      aria-label={`Colour ${color}`}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-100 cursor-pointer ${
                        active
                          ? 'border-[#111111] bg-[#EFEAE2] text-[#111111] ring-1 ring-[#111111]'
                          : 'border-[#111111]/15 bg-white text-[#4B4640] hover:border-[#111111]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border"
                        style={{ backgroundColor: swatch.hex, borderColor: swatch.borderHex }}
                        aria-hidden="true"
                      />
                      <span>{color}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector: S / M / L / XL / XXL + Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#111111]">
                  Size: <span data-testid="pdp-selected-size">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div
                className="mt-2.5 grid grid-cols-5 gap-2"
                role="group"
                aria-label="Select product size"
              >
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`h-11 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-[#FAF8F5]'
                          : 'border border-[#111111]/15 bg-[#FAF8F5] text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart + Buy Now */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 items-center rounded-lg border border-[#111111]/15 bg-[#FAF8F5]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-12 w-11 items-center justify-center text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="w-8 text-center text-sm font-bold tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="inline-flex h-12 w-11 items-center justify-center text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors cursor-pointer ${
                    justAdded
                      ? 'bg-[#DCE6DF] text-[#111111]'
                      : 'bg-[#111111] text-[#FAF8F5] hover:bg-[#2B2927]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => onBuyNow(product, selectedSize, selectedColor, quantity)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#111111] bg-[#EFEAE2] px-5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#E4DDD0] cursor-pointer"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>Buy Now — Fast Checkout</span>
              </button>
            </div>

            {/* Delivery Info */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#111111]/10 bg-[#FAF8F5] p-4">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#4B4640]">
                <p className="font-semibold text-[#111111]">
                  Islandwide Delivery in 2-3 Days, Cash on Delivery
                </p>
                <p className="mt-0.5">
                  Free shipping on orders over Rs. 5,000 · 7-day easy exchange at Galle Road,
                  Colombo 03.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Below: 5 Details Tabs */}
      <section id="pdp-tabs" aria-label="Product details tabs" className="mt-14">
        <div
          className="flex flex-wrap gap-1.5 border-b border-[#111111]/12 pb-3"
          role="tablist"
          aria-label="Product specifications and reviews"
        >
          {DETAIL_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#FAF8F5]'
                    : 'bg-[#EFEAE2]/70 text-[#4B4640] hover:bg-[#EFEAE2] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#111111]/10 bg-white p-6 sm:p-8">
          {activeTab === 'description' && (
            <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-[#3D3934]">
              <h2 className="font-display text-lg font-bold text-[#111111]">About This Piece</h2>
              <p>{product.description}</p>
              <p>
                Designed in-house by AROVA Colombo 03 for effortless layering across tropical days
                and cool evenings. Available in Black, White, Beige, and Blue from sizes S to XXL.
              </p>
            </div>
          )}

          {activeTab === 'material' && (
            <div>
              <h2 className="font-display text-lg font-bold text-[#111111]">Material & Details</h2>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <dt className="text-xs text-[#6B655E]">Material</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#111111]">
                    {product.specs.material}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <dt className="text-xs text-[#6B655E]">Fabric</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#111111]">
                    {product.specs.fabric}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <dt className="text-xs text-[#6B655E]">Fit</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#111111]">
                    {product.specs.fit}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <dt className="text-xs text-[#6B655E]">Stretch</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#111111]">
                    {product.specs.stretch}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <dt className="text-xs text-[#6B655E]">Thickness</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#111111]">
                    {product.specs.thickness}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <dt className="text-xs text-[#6B655E]">Transparency</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#111111]">
                    {product.specs.transparency}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {activeTab === 'care' && (
            <div>
              <h2 className="font-display text-lg font-bold text-[#111111]">Care Instructions</h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {product.careInstructions.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-center gap-2.5 rounded-xl bg-[#FAF8F5] p-4 text-sm font-semibold text-[#111111]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'size-fit' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#111111]">Size & Fit</h2>
                <p className="rounded-lg bg-[#EFEAE2] px-3 py-1.5 text-xs font-semibold text-[#111111]">
                  {product.modelFitNote}
                </p>
              </div>
              <div className="overflow-x-auto rounded-xl border border-[#111111]/10">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#111111]/10 bg-[#FAF8F5] text-xs font-semibold text-[#111111]">
                    <tr>
                      <th className="px-4 py-3">Size</th>
                      <th className="px-4 py-3">Chest</th>
                      <th className="px-4 py-3">Waist</th>
                      <th className="px-4 py-3">Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111111]/8 tabular-nums">
                    {sizeChartRows.map((row) => (
                      <tr key={row.size}>
                        <td className="px-4 py-3 font-bold text-[#111111]">{row.size}</td>
                        <td className="px-4 py-3 text-[#4B4640]">{row.chest}</td>
                        <td className="px-4 py-3 text-[#4B4640]">{row.waist}</td>
                        <td className="px-4 py-3 text-[#4B4640]">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#111111]">
                  Customer Reviews ({product.reviewCount})
                </h2>
                <span className="text-sm font-semibold text-[#111111] tabular-nums">
                  {product.rating.toFixed(1)} / 5.0 Verified Buyers
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {product.reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#111111]/10 bg-[#FAF8F5] p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-3.5 w-3.5 fill-[#111111] text-[#111111]"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-[#6B655E]">{rev.date}</span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#2C2925]">{rev.comment}</p>

                      {rev.photo && (
                        <div className="mt-3">
                          <img
                            src={rev.photo}
                            alt={`Customer look photo by ${rev.author}`}
                            referrerPolicy="no-referrer"
                            className="h-20 w-20 rounded-lg border border-[#111111]/10 object-cover object-top"
                          />
                        </div>
                      )}
                    </div>

                    <div className="border-t border-[#111111]/8 pt-3 text-xs text-[#5F5951]">
                      <strong className="text-[#111111]">{rev.author}</strong> · {rev.location} ·
                      Size {rev.sizePurchased} ({rev.colorPurchased})
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Below: "You May Also Like" - 4 Related Products */}
      <section aria-labelledby="related-heading" className="mt-16">
        <div className="flex items-end justify-between gap-4 pb-6">
          <div>
            <p className="text-xs font-medium text-[#6B655E]">Complete your fit</p>
            <h2
              id="related-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111111]"
            >
              You May Also Like
            </h2>
          </div>
        </div>

        <div
          data-testid="related-products-grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {relatedProducts.map((related) => (
            <ProductCard
              key={related.id}
              product={related}
              isWishlisted={wishlistIds.includes(related.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onAddToCart={(p, size, color) => onAddToCart(p, size, color, 1)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
