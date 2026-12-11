import { useEffect, useMemo, useRef, useState } from 'react';
import { CartPage } from './components/CartPage';
import { CategoriesSection } from './components/CategoriesSection';
import { CheckoutPage, OrderConfirmedPage } from './components/CheckoutPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewsletterSection } from './components/NewsletterSection';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { ShopSection } from './components/ShopSection';
import { SizeGuideModal } from './components/SizeGuideModal';
import { WhyUsAndReviews } from './components/WhyUsAndReviews';
import { PRODUCTS } from './data/catalog';
import type {
  AppView,
  CartItem,
  CategoryFilter,
  ColorFilter,
  OrderConfirmation,
  PriceRangeFilter,
  Product,
  ProductColor,
  ProductSize,
  SizeFilter,
} from './types/store';
import { filterProducts } from './utils/storeLogic';

const CART_STORAGE_KEY = 'arova_cart_v2';
const WISHLIST_STORAGE_KEY = 'arova_wishlist_v1';

export default function App() {
  const [view, setView] = useState<AppView>({ page: 'home' });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [category, setCategory] = useState<CategoryFilter>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [sizeFilter, setSizeFilter] = useState<SizeFilter>('all');
  const [colorFilter, setColorFilter] = useState<ColorFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage write errors
    }
  }, [wishlistIds]);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category,
        priceRange,
        size: sizeFilter,
        color: colorFilter,
        searchQuery,
        wishlistOnly,
        wishlistIds,
      }),
    [category, priceRange, sizeFilter, colorFilter, searchQuery, wishlistOnly, wishlistIds]
  );

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToShop = () => {
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleGoHome = () => {
    setView({ page: 'home' });
    scrollToTop();
  };

  const handleOpenProduct = (productId: string) => {
    setView({ page: 'pdp', productId });
    scrollToTop();
  };

  const handleOpenCartPage = () => {
    setView({ page: 'cart' });
    scrollToTop();
  };

  const handleOpenCheckoutPage = () => {
    setView({ page: 'checkout' });
    scrollToTop();
  };

  const handleSelectCategoryAndScroll = (selected: CategoryFilter) => {
    setCategory(selected);
    setWishlistOnly(false);
    setView({ page: 'home' });
    scrollToShop();
  };

  const handleFocusSearch = () => {
    setView({ page: 'home' });
    scrollToShop();
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 260);
  };

  const handleToggleWishlistFilter = () => {
    setView({ page: 'home' });
    setWishlistOnly((prev) => !prev);
    scrollToShop();
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    size: ProductSize,
    color: ProductColor,
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.size === size && item.color === color
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { product, size, color, quantity }];
    });
  };

  const handleBuyNow = (
    product: Product,
    size: ProductSize,
    color: ProductColor,
    quantity: number
  ) => {
    handleAddToCart(product, size, color, quantity);
    handleOpenCheckoutPage();
  };

  const handleUpdateQuantity = (
    productId: string,
    size: ProductSize,
    color: ProductColor,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: ProductSize, color: ProductColor) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.size === size && item.color === color)
      )
    );
  };

  const handleResetFilters = () => {
    setCategory('all');
    setPriceRange('all');
    setSizeFilter('all');
    setColorFilter('all');
    setSearchQuery('');
    setWishlistOnly(false);
  };

  const handlePlaceOrder = (confirmation: OrderConfirmation) => {
    setCartItems([]);
    setAppliedPromoCode(null);
    setView({ page: 'order-confirmed', confirmation });
    scrollToTop();
  };

  const activeProduct =
    view.page === 'pdp'
      ? PRODUCTS.find((p) => p.id === view.productId) ?? PRODUCTS[0]
      : null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111111]">
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        wishlistFilterActive={wishlistOnly}
        onGoHome={handleGoHome}
        onOpenCartPage={handleOpenCartPage}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
        onToggleWishlistFilter={handleToggleWishlistFilter}
        onFocusSearch={handleFocusSearch}
      />

      <main>
        {view.page === 'home' && (
          <>
            <Hero onShopGender={handleSelectCategoryAndScroll} />

            <CategoriesSection
              activeCategory={category}
              onSelectCategory={handleSelectCategoryAndScroll}
            />

            <ShopSection
              products={filteredProducts}
              totalCatalogCount={PRODUCTS.length}
              category={category}
              priceRange={priceRange}
              sizeFilter={sizeFilter}
              colorFilter={colorFilter}
              searchQuery={searchQuery}
              wishlistOnly={wishlistOnly}
              wishlistIds={wishlistIds}
              searchInputRef={searchInputRef}
              onCategoryChange={setCategory}
              onPriceRangeChange={setPriceRange}
              onSizeFilterChange={setSizeFilter}
              onColorFilterChange={setColorFilter}
              onSearchChange={setSearchQuery}
              onToggleWishlistOnly={() => setWishlistOnly((prev) => !prev)}
              onResetFilters={handleResetFilters}
              onToggleWishlist={handleToggleWishlist}
              onOpenProduct={handleOpenProduct}
              onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />

            <WhyUsAndReviews />

            <NewsletterSection
              appliedPromoCode={appliedPromoCode}
              onApplyPromoCode={(code) => setAppliedPromoCode(code)}
            />
          </>
        )}

        {view.page === 'pdp' && activeProduct && (
          <ProductDetailsPage
            product={activeProduct}
            wishlistIds={wishlistIds}
            onBackToShop={handleGoHome}
            onOpenProduct={handleOpenProduct}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenSizeGuide={() => setSizeGuideOpen(true)}
          />
        )}

        {view.page === 'cart' && (
          <CartPage
            items={cartItems}
            appliedPromoCode={appliedPromoCode}
            onBackToShop={handleGoHome}
            onOpenProduct={handleOpenProduct}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromoCode={setAppliedPromoCode}
            onProceedToCheckout={handleOpenCheckoutPage}
          />
        )}

        {view.page === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            appliedPromoCode={appliedPromoCode}
            onBackToCart={handleOpenCartPage}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {view.page === 'order-confirmed' && (
          <OrderConfirmedPage
            confirmation={view.confirmation}
            onContinueShopping={handleGoHome}
          />
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategoryAndScroll}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      <FloatingWhatsApp />

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
