import { STORE_INFO } from '../data/catalog';
import type {
  CartItem,
  CategoryFilter,
  CheckoutFormDetails,
  ColorFilter,
  PriceRangeFilter,
  Product,
  SizeFilter,
} from '../types/store';

export interface FilterCriteria {
  category: CategoryFilter;
  priceRange: PriceRangeFilter;
  size: SizeFilter;
  color: ColorFilter;
  searchQuery: string;
  wishlistOnly?: boolean;
  wishlistIds?: string[];
}

export function formatLKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-US')}`;
}

export function calculateDiscountPercent(price: number, oldPrice: number): number {
  if (oldPrice <= price || oldPrice <= 0) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function filterProducts(products: Product[], criteria: FilterCriteria): Product[] {
  const query = criteria.searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    if (criteria.category === 'men' && product.gender !== 'men') return false;
    if (criteria.category === 'women' && product.gender !== 'women') return false;
    if (criteria.category === 'new' && !product.isNewArrival) return false;
    if (criteria.category === 'sale' && !product.isOnSale) return false;

    if (criteria.priceRange === 'under-4500' && product.price >= 4500) return false;
    if (criteria.priceRange === '4500-6000' && (product.price < 4500 || product.price > 6000)) {
      return false;
    }
    if (criteria.priceRange === 'over-6000' && product.price <= 6000) return false;

    if (criteria.size !== 'all' && !product.sizes.includes(criteria.size)) return false;

    if (criteria.color !== 'all' && !product.colors.includes(criteria.color)) return false;

    if (criteria.wishlistOnly && criteria.wishlistIds) {
      if (!criteria.wishlistIds.includes(product.id)) return false;
    }

    if (query.length > 0) {
      const searchable = `${product.name} ${product.categoryLabel} ${product.colors.join(' ')} ${product.description}`.toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });
}

export function getRelatedProducts(
  currentProduct: Product,
  allProducts: Product[],
  limit = 4
): Product[] {
  const others = allProducts.filter((p) => p.id !== currentProduct.id);
  const sameGender = others.filter((p) => p.gender === currentProduct.gender);
  const diffGender = others.filter((p) => p.gender !== currentProduct.gender);
  return [...sameGender, ...diffGender].slice(0, limit);
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  discountedSubtotal: number;
  deliveryFee: number;
  qualifiesForFreeDelivery: boolean;
  amountToFreeDelivery: number;
  total: number;
}

export function calculateCartTotals(
  items: CartItem[],
  appliedPromoCode: string | null
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const normalizedCode = appliedPromoCode ? appliedPromoCode.trim().toUpperCase() : '';
  const isPromoValid = normalizedCode === STORE_INFO.promoCode;
  const discount = isPromoValid ? Math.round(subtotal * STORE_INFO.promoDiscountRate) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      discountedSubtotal: 0,
      deliveryFee: 0,
      qualifiesForFreeDelivery: false,
      amountToFreeDelivery: STORE_INFO.freeDeliveryThreshold,
      total: 0,
    };
  }

  const qualifiesForFreeDelivery = discountedSubtotal >= STORE_INFO.freeDeliveryThreshold;
  const deliveryFee = qualifiesForFreeDelivery ? 0 : STORE_INFO.standardDeliveryFee;
  const amountToFreeDelivery = Math.max(0, STORE_INFO.freeDeliveryThreshold - discountedSubtotal);

  return {
    itemCount,
    subtotal,
    discount,
    discountedSubtotal,
    deliveryFee,
    qualifiesForFreeDelivery,
    amountToFreeDelivery,
    total: discountedSubtotal + deliveryFee,
  };
}

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateCheckoutForm(
  details: CheckoutFormDetails
): { valid: boolean; errors: Partial<Record<keyof CheckoutFormDetails, string>> } {
  const errors: Partial<Record<keyof CheckoutFormDetails, string>> = {};

  if (details.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  const cleanedPhone = details.phone.replace(/[\s\-()]/g, '');
  if (!/^(\+?94|0)?7\d{8}$|^(\+?94|0)?\d{9,10}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid Sri Lankan contact number (e.g. 077 456 7890).';
  }
  if (details.address.trim().length < 6) {
    errors.address = 'Enter your street address for delivery.';
  }
  if (details.city.trim().length < 2) {
    errors.city = 'Enter your city or district.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
