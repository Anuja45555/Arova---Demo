import { STORE_INFO } from '../data/catalog';
import type {
  CartItem,
  CategoryFilter,
  CheckoutFormDetails,
  ColorFilter,
  PriceRangeFilter,
  Product,
  SizeFilter,
  SortOption,
} from '../types/store';

export interface ProductFilterCriteria {
  category: CategoryFilter;
  subCategory?: string;
  priceRange: PriceRangeFilter;
  size: SizeFilter;
  color: ColorFilter;
  searchQuery: string;
  wishlistOnly?: boolean;
  wishlistIds?: string[];
  sortBy?: SortOption;
}

export function formatLKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-US')}`;
}

export function calculateDiscountPercent(price: number, oldPrice: number): number {
  if (oldPrice <= price || oldPrice <= 0) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function sortProducts(products: Product[], sortBy: SortOption = 'popular'): Product[] {
  const list = [...products];
  switch (sortBy) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'newest':
      return list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    case 'popular':
    default:
      return list.sort((a, b) => b.popularityScore - a.popularityScore);
  }
}

export function filterProducts(products: Product[], criteria: ProductFilterCriteria): Product[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (criteria.wishlistOnly && criteria.wishlistIds && !criteria.wishlistIds.includes(product.id)) {
      return false;
    }

    if (criteria.category === 'men' && product.gender !== 'men') return false;
    if (criteria.category === 'women' && product.gender !== 'women') return false;
    if (criteria.category === 'kids' && product.gender !== 'kids') return false;
    if (criteria.category === 'new' && !product.isNewArrival) return false;
    if (criteria.category === 'sale' && !product.isOnSale) return false;

    if (
      criteria.subCategory &&
      criteria.subCategory !== 'All' &&
      product.subCategory.toLowerCase() !== criteria.subCategory.toLowerCase()
    ) {
      return false;
    }

    if (criteria.priceRange === 'under-4500' && product.price >= 4500) return false;
    if (criteria.priceRange === '4500-6000' && (product.price < 4500 || product.price > 6000)) {
      return false;
    }
    if (criteria.priceRange === 'over-6000' && product.price <= 6000) return false;

    if (criteria.size !== 'all' && !product.sizes.includes(criteria.size)) return false;

    if (criteria.color !== 'all' && !product.colors.includes(criteria.color)) return false;

    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.categoryLabel,
        product.subCategory,
        product.gender,
        product.description,
        ...product.colors,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }

    return true;
  });

  return sortProducts(filtered, criteria.sortBy ?? 'popular');
}

export function getRelatedProducts(current: Product, allProducts: Product[], count = 4): Product[] {
  const sameGender = allProducts.filter(
    (p) => p.id !== current.id && p.gender === current.gender
  );
  const others = allProducts.filter(
    (p) => p.id !== current.id && p.gender !== current.gender
  );
  return [...sameGender, ...others].slice(0, count);
}

export interface CartTotalsSummary {
  itemCount: number;
  subtotal: number;
  discount: number;
  discountedSubtotal: number;
  deliveryFee: number;
  total: number;
  qualifiesForFreeDelivery: boolean;
  amountToFreeDelivery: number;
  promoApplied: boolean;
}

export function calculateCartTotals(
  items: CartItem[],
  appliedPromoCode: string | null
): CartTotalsSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const promoApplied =
    Boolean(appliedPromoCode) &&
    appliedPromoCode?.trim().toUpperCase() === STORE_INFO.promoCode;

  const discount = promoApplied ? Math.round(subtotal * STORE_INFO.promoDiscountRate) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  const qualifiesForFreeDelivery =
    subtotal === 0 || discountedSubtotal >= STORE_INFO.freeDeliveryThreshold;
  const deliveryFee =
    subtotal === 0 || qualifiesForFreeDelivery ? 0 : STORE_INFO.standardDeliveryFee;

  const amountToFreeDelivery = Math.max(0, STORE_INFO.freeDeliveryThreshold - discountedSubtotal);

  return {
    itemCount,
    subtotal,
    discount,
    discountedSubtotal,
    deliveryFee,
    total: discountedSubtotal + deliveryFee,
    qualifiesForFreeDelivery,
    amountToFreeDelivery,
    promoApplied,
  };
}

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormDetails, string>>;
}

export function validateCheckoutForm(form: CheckoutFormDetails): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormDetails, string>> = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 12) {
    errors.phone = 'Enter a valid Sri Lankan contact number (e.g. 077 456 7890).';
  }

  if (!form.address.trim() || form.address.trim().length < 6) {
    errors.address = 'Please enter your complete street address.';
  }

  if (!form.city.trim() || form.city.trim().length < 2) {
    errors.city = 'Please enter your city or district.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
