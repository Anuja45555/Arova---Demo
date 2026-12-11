import { Ruler } from 'lucide-react';
import { useMemo } from 'react';
import {
  KIDS_SUBCATEGORIES,
  MEN_SUBCATEGORIES,
  PAGE_BANNERS,
  PRODUCTS,
  WOMEN_SUBCATEGORIES,
} from '../data/catalog';
import type {
  AppView,
  CategoryFilter,
  Product,
  ProductColor,
  ProductSize,
} from '../types/store';
import { filterProducts } from '../utils/storeLogic';
import { Breadcrumb } from './Breadcrumb';
import { ProductCard } from './ProductCard';

type CollectionKind = 'men' | 'women' | 'kids' | 'new' | 'sale';

interface CollectionPageProps {
  kind: CollectionKind;
  subCategory?: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: ProductSize, color: ProductColor) => void;
  onOpenSizeGuide: () => void;
  onNavigate: (view: AppView) => void;
}

const COLLECTION_META: Record<
  CollectionKind,
  {
    breadcrumbLabel: string;
    title: string;
    eyebrow: string;
    description: string;
    bannerImage?: string;
    bannerAlt?: string;
    subCategories?: string[];
  }
> = {
  men: {
    breadcrumbLabel: 'Men',
    title: "Men's Collection",
    eyebrow: 'COLOMBO 03 · MENSWEAR EDIT',
    description:
      'Oversized boxy tees, resort linen shirts, washed denim, tailored cargos, and heavyweight 220 GSM hoodies.',
    bannerImage: PAGE_BANNERS.men,
    bannerAlt: "Arova Men's Collection featuring casual streetwear and linen looks",
    subCategories: MEN_SUBCATEGORIES,
  },
  women: {
    breadcrumbLabel: 'Women',
    title: "Women's Collection",
    eyebrow: 'COLOMBO 03 · WOMENSWEAR & OCCASION',
    description:
      'Pastel dresses, linen tops, wide-leg denim, silk sarees, ribbed skirts, and bridal lehenga ensembles.',
    bannerImage: PAGE_BANNERS.women,
    bannerAlt: "Arova Women's Collection featuring pastel dresses and Sri Lankan occasion wear",
    subCategories: WOMEN_SUBCATEGORIES,
  },
  kids: {
    breadcrumbLabel: 'Kids',
    title: 'Kids Collection',
    eyebrow: 'SOFT COTTON · BOYS, GIRLS & BABY',
    description:
      'Breathable everyday co-ords, party dresses, relaxed boys denim, and newborn organic cotton gift sets.',
    bannerImage: PAGE_BANNERS.kids,
    bannerAlt: 'Arova Kids Collection studio lookbook for boys, girls, and babies',
    subCategories: KIDS_SUBCATEGORIES,
  },
  new: {
    breadcrumbLabel: 'New Arrivals',
    title: 'New Arrivals',
    eyebrow: 'DROP 2026 · JUST LANDED',
    description:
      'Every freshly released style with a New drop badge—limited Colombo 03 studio quantities.',
  },
  sale: {
    breadcrumbLabel: 'Sale',
    title: 'Up To 50% Off',
    eyebrow: 'SEASONAL ARCHIVE & DROP DEALS',
    description:
      'Exclusive markdowns across oversized tees, shirts, denim, dresses, and festive favourites.',
  },
};

export function CollectionPage({
  kind,
  subCategory = 'All',
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart,
  onOpenSizeGuide,
  onNavigate,
}: CollectionPageProps) {
  const meta = COLLECTION_META[kind];

  const items = useMemo(() => {
    if (kind === 'new') {
      return PRODUCTS.filter((p) => p.badge === 'New' || p.isNewArrival);
    }
    return filterProducts(PRODUCTS, {
      category: kind as CategoryFilter,
      subCategory: meta.subCategories ? subCategory : undefined,
      priceRange: 'all',
      size: 'all',
      color: 'all',
      searchQuery: '',
    });
  }, [kind, subCategory, meta.subCategories]);

  const breadcrumbItems = [
    { label: 'Home', view: { page: 'home' as const } },
    ...(subCategory && subCategory !== 'All' && (kind === 'men' || kind === 'women' || kind === 'kids')
      ? [
          { label: meta.breadcrumbLabel, view: { page: kind } as AppView },
          { label: subCategory },
        ]
      : [{ label: meta.breadcrumbLabel }]),
  ];

  const handleSelectSubCategory = (nextSub: string) => {
    if (kind === 'men' || kind === 'women' || kind === 'kids') {
      onNavigate({
        page: kind,
        subCategory: nextSub === 'All' ? undefined : nextSub,
      });
    }
  };

  return (
    <div
      data-testid={`collection-page-${kind}`}
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <Breadcrumb items={breadcrumbItems} onNavigate={onNavigate} />

      {/* Hero / Page Banner */}
      {kind === 'sale' ? (
        <div
          data-testid="sale-banner"
          className="relative overflow-hidden rounded-2xl bg-[#B91C1C] px-6 py-10 text-white sm:px-10 sm:py-14"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded bg-white/15 px-3 py-1 text-xs font-bold tracking-widest uppercase">
              {meta.eyebrow}
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {meta.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
              {meta.description}
            </p>
          </div>
        </div>
      ) : meta.bannerImage ? (
        <div className="relative overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#1B1917] text-white">
          <img
            src={meta.bannerImage}
            alt={meta.bannerAlt}
            referrerPolicy="no-referrer"
            className="h-[260px] w-full object-cover object-[center_25%] sm:h-[320px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/50 to-transparent"
          />
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold tracking-widest text-[#EFEAE2] uppercase">
                {meta.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                {meta.title}
              </h1>
              <p className="mt-3 text-xs leading-relaxed text-[#EFEAE2] sm:text-sm">
                {meta.description}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#111111]/10 bg-[#EFEAE2] px-6 py-10 sm:px-10">
          <p className="text-[11px] font-bold tracking-widest text-[#6B655E] uppercase">
            {meta.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4B4640]">{meta.description}</p>
        </div>
      )}

      {/* Sub-category filter bar (for Men / Women / Kids) + Count & Size Guide */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/10 pb-5">
        {meta.subCategories ? (
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={`${meta.title} sub-categories`}
          >
            {meta.subCategories.map((sub) => {
              const active = sub.toLowerCase() === (subCategory || 'All').toLowerCase();
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => handleSelectSubCategory(sub)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-[#FAF8F5]'
                      : 'border border-[#111111]/15 bg-white text-[#4B4640] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs font-semibold text-[#5F5951]">
            Showing {items.length} curated pieces
          </p>
        )}

        <div className="flex items-center gap-4">
          <span data-testid="collection-count" className="text-xs font-semibold text-[#6B655E]">
            {items.length} {items.length === 1 ? 'Product' : 'Products'}
          </span>
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#111111]/15 bg-white px-3.5 text-xs font-semibold text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
          >
            <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Size Guide</span>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div
        data-testid="collection-product-grid"
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isWishlisted={wishlistIds.includes(product.id)}
            preferSaleBadge={kind === 'sale'}
            onToggleWishlist={onToggleWishlist}
            onOpenProduct={onOpenProduct}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
