import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartPage } from './components/CartPage';
import { CategoriesSection } from './components/CategoriesSection';
import { CheckoutPage, OrderConfirmedPage } from './components/CheckoutPage';
import { CollectionBanner } from './components/CollectionBanner';
import { CollectionPage } from './components/CollectionPage';
import { ContactPage } from './components/ContactPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeBestSellers } from './components/HomeBestSellers';
import { NewsletterSection } from './components/NewsletterSection';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { SearchPage, WishlistPage } from './components/SearchWishlistPages';
import { ShopPage } from './components/ShopPage';
import { SizeGuideModal } from './components/SizeGuideModal';
import { WhyUsAndReviews } from './components/WhyUsAndReviews';
import { PRODUCTS } from './data/catalog';
import type {
  AppView,
  CartItem,
  OrderConfirmation,
  Product,
  ProductColor,
  ProductSize,
} from './types/store';
import { buildPathFromView, parseRouteFromLocation } from './utils/router';

// Hash routes (#/shop) so refresh and shared links work on GitHub Pages.
function parseRouteFromHash(hash: string): AppView {
  const [path, query = ''] = hash.replace(/^#/, '').split('?');
  return parseRouteFromLocation(path, query);
}

const CART_STORAGE_KEY = 'arova_cart_v2';
const WISHLIST_STORAGE_KEY = 'arova_wishlist_v1';

export default function App() {
  const [view, setView] = useState<AppView>(() =>
    parseRouteFromHash(window.location.hash)
  );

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

  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setView(parseRouteFromHash(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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

  const navigate = useCallback((nextView: AppView) => {
    const targetUrl = `#${buildPathFromView(nextView)}`;
    const currentUrl = window.location.hash;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleOpenProduct = useCallback(
    (productId: string) => {
      navigate({ page: 'product', productId });
    },
    [navigate]
  );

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
    navigate({ page: 'checkout' });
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

  const handlePlaceOrder = (confirmation: OrderConfirmation) => {
    setCartItems([]);
    setAppliedPromoCode(null);
    setView({ page: 'order-confirmed', confirmation });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeProduct =
    view.page === 'product'
      ? PRODUCTS.find((p) => p.id === view.productId) ?? PRODUCTS[0]
      : null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111111]">
      <Header
        currentPage={view.page}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onNavigate={navigate}
      />

      <main>
        {view.page === 'home' && (
          <>
            <Hero onNavigate={navigate} />

            <CategoriesSection onNavigate={navigate} />

            <HomeBestSellers
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onOpenProduct={handleOpenProduct}
              onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
              onNavigate={navigate}
            />

            <CollectionBanner onNavigate={navigate} />

            <WhyUsAndReviews />

            <NewsletterSection
              appliedPromoCode={appliedPromoCode}
              onApplyPromoCode={(code) => setAppliedPromoCode(code)}
            />
          </>
        )}

        {view.page === 'shop' && (
          <ShopPage
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
            onOpenSizeGuide={() => setSizeGuideOpen(true)}
            onNavigate={navigate}
          />
        )}

        {(view.page === 'men' ||
          view.page === 'women' ||
          view.page === 'kids' ||
          view.page === 'new' ||
          view.page === 'sale') && (
          <CollectionPage
            kind={view.page}
            subCategory={'subCategory' in view ? view.subCategory : undefined}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
            onOpenSizeGuide={() => setSizeGuideOpen(true)}
            onNavigate={navigate}
          />
        )}

        {view.page === 'search' && (
          <SearchPage
            query={view.query}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
            onNavigate={navigate}
          />
        )}

        {view.page === 'wishlist' && (
          <WishlistPage
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
            onNavigate={navigate}
          />
        )}

        {view.page === 'product' && activeProduct && (
          <ProductDetailsPage
            product={activeProduct}
            wishlistIds={wishlistIds}
            onBackToShop={() => navigate({ page: 'shop' })}
            onNavigate={navigate}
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
            onBackToShop={() => navigate({ page: 'shop' })}
            onOpenProduct={handleOpenProduct}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromoCode={setAppliedPromoCode}
            onProceedToCheckout={() => navigate({ page: 'checkout' })}
          />
        )}

        {view.page === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            appliedPromoCode={appliedPromoCode}
            onBackToCart={() => navigate({ page: 'cart' })}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {view.page === 'order-confirmed' && (
          <OrderConfirmedPage
            confirmation={view.confirmation}
            onContinueShopping={() => navigate({ page: 'shop' })}
          />
        )}

        {view.page === 'contact' && <ContactPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} onOpenSizeGuide={() => setSizeGuideOpen(true)} />

      <FloatingWhatsApp />

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
