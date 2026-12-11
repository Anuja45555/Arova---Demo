import { Check, Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import type { Product, ProductColor, ProductSize } from '../types/store';
import { calculateDiscountPercent, formatLKR } from '../utils/storeLogic';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  preferSaleBadge?: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  preferSaleBadge = false,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL'>('M');
  const [justAdded, setJustAdded] = useState(false);

  const discountPct = calculateDiscountPercent(product.price, product.oldPrice);
  const showSaleStyle = (product.badge === 'Sale' || preferSaleBadge) && discountPct > 0;

  const handleAdd = () => {
    onAddToCart(product, selectedSize, product.defaultColor);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group flex flex-col justify-between rounded-xl border border-[#111111]/10 bg-white p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(17,17,17,0.06)]"
    >
      <div>
        {/* Clickable 3:4 Studio Media Container -> Opens Product Details Page */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#F1ECE4]">
          <button
            type="button"
            onClick={() => onOpenProduct(product.id)}
            aria-label={`View details for ${product.name}`}
            className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <ProductVisual
              product={product}
              color={product.defaultColor}
              viewMode="photo"
              className="transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>

          {/* Single subtle editorial corner tag */}
          <span
            className={`pointer-events-none absolute top-2.5 left-2.5 rounded px-2 py-1 text-[11px] font-semibold tracking-wide ${
              showSaleStyle
                ? 'bg-[#F0D9D4] text-[#111111]'
                : 'bg-[#111111] text-[#FAF8F5]'
            }`}
          >
            {showSaleStyle ? `${discountPct}% Off` : product.badge}
          </span>

          {/* Wishlist Heart Toggle */}
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-pressed={isWishlisted}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className="absolute top-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-sm backdrop-blur-sm transition-colors hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? 'fill-[#111111] text-[#111111]' : 'text-[#111111]'}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Product Details */}
        <div className="mt-3.5">
          <p className="text-xs text-[#6B655E]">{product.categoryLabel}</p>
          <h3 className="mt-1 text-base font-semibold leading-snug text-[#111111]">
            <button
              type="button"
              onClick={() => onOpenProduct(product.id)}
              className="text-left hover:underline underline-offset-4 cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[15px] font-bold text-[#111111]">
              {formatLKR(product.price)}
            </span>
            {product.oldPrice > product.price && (
              <span className="text-xs text-[#7B756D] line-through">
                {formatLKR(product.oldPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Size Buttons S/M/L/XL & Add to Cart */}
      <div className="mt-4 border-t border-[#111111]/8 pt-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#6B655E]">Size</span>
          <div
            className="grid grid-cols-4 gap-1.5"
            role="group"
            aria-label={`Select size for ${product.name}`}
          >
            {product.cardSizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={active}
                  aria-label={`Size ${size} for ${product.name}`}
                  className={`h-9 min-w-[36px] rounded-md text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] ${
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

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} size ${selectedSize} to cart`}
          className={`mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
            justAdded
              ? 'bg-[#DCE6DF] text-[#111111]'
              : 'bg-[#111111] text-[#FAF8F5] hover:bg-[#2B2927]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added ({selectedSize})</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
