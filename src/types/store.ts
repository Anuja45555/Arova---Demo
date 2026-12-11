export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type ProductColor = 'Black' | 'White' | 'Beige' | 'Blue';

export type ProductGender = 'men' | 'women' | 'kids';

export type CategoryFilter = 'all' | 'men' | 'women' | 'kids' | 'new' | 'sale';

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

export type PriceRangeFilter = 'all' | 'under-4500' | '4500-6000' | 'over-6000';

export type SizeFilter = 'all' | ProductSize;

export type ColorFilter = 'all' | ProductColor;

export type ProductBadge = 'New' | 'Sale';

export type GarmentArtworkId = 'lavender-crew' | 'sand-trouser' | 'butter-vest';

export type PaymentMethod = 'cod' | 'bank-transfer';

export type AppView =
  | { page: 'home' }
  | { page: 'shop' }
  | { page: 'men'; subCategory?: string }
  | { page: 'women'; subCategory?: string }
  | { page: 'kids'; subCategory?: string }
  | { page: 'new' }
  | { page: 'sale' }
  | { page: 'product'; productId: string }
  | { page: 'search'; query: string }
  | { page: 'wishlist' }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'order-confirmed'; confirmation: OrderConfirmation }
  | { page: 'contact' };

export interface ProductGalleryView {
  id: string;
  label: string;
  mode: 'photo' | 'zoom' | 'back-svg' | 'fabric-svg';
}

export interface ProductSpecs {
  material: string;
  fabric: string;
  fit: string;
  stretch: string;
  thickness: string;
  transparency: string;
}

export interface ProductReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  sizePurchased: ProductSize;
  colorPurchased: ProductColor;
  comment: string;
  photo?: string;
}

export interface Product {
  id: string;
  name: string;
  gender: ProductGender;
  subCategory: string;
  categoryLabel: string;
  price: number;
  oldPrice: number;
  badge: ProductBadge;
  isNewArrival: boolean;
  isOnSale: boolean;
  popularityScore: number;
  defaultColor: ProductColor;
  colors: ProductColor[];
  pastelAccent: string;
  image?: string;
  colorImages?: Partial<Record<ProductColor, string>>;
  artworkId?: GarmentArtworkId;
  description: string;
  cardSizes: ('S' | 'M' | 'L' | 'XL')[];
  sizes: ProductSize[];
  stockStatus: 'In Stock' | 'Only 3 Left';
  rating: number;
  reviewCount: number;
  modelFitNote: string;
  specs: ProductSpecs;
  careInstructions: string[];
  reviews: ProductReviewItem[];
}

export interface CartItem {
  product: Product;
  size: ProductSize;
  color: ProductColor;
  quantity: number;
}

export interface CheckoutFormDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: PaymentMethod;
  notes: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  purchasedItem: string;
  rating: number;
  quote: string;
  photo: string;
}
