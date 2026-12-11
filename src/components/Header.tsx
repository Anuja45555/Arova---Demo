import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import type { CategoryFilter } from '../types/store';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  wishlistFilterActive: boolean;
  onGoHome: () => void;
  onOpenCartPage: () => void;
  onOpenSizeGuide: () => void;
  onSelectCategoryAndScroll: (category: CategoryFilter) => void;
  onToggleWishlistFilter: () => void;
  onFocusSearch: () => void;
}

export function Header({
  cartCount,
  wishlistCount,
  wishlistFilterActive,
  onGoHome,
  onOpenCartPage,
  onOpenSizeGuide,
  onSelectCategoryAndScroll,
  onToggleWishlistFilter,
  onFocusSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: CategoryFilter) => {
    setMobileMenuOpen(false);
    onSelectCategoryAndScroll(category);
  };

  return (
    <>
      {/* 1. Top Bar Announcement */}
      <div
        id="top"
        className="w-full bg-[#111111] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#FAF8F5]"
      >
        <p className="truncate">
          Free Delivery Over Rs. 5,000 <span className="mx-2 text-white/40">|</span> Cash on
          Delivery Available
        </p>
      </div>

      {/* Main Sticky 3-Zone Header */}
      <header className="sticky top-0 z-40 border-b border-[#111111]/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={onGoHome}
            className="font-display text-2xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            AROVA
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524E48]"
          >
            <button
              type="button"
              onClick={() => handleNavClick('all')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('men')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('women')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('sale')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              Sale
            </button>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              Size Guide
            </button>
          </nav>

          {/* Zone 3: Search, Wishlist & Cart Page Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onFocusSearch}
              aria-label="Search clothing catalog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/12 bg-white text-[#111111] transition-colors hover:bg-[#EFEAE2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleWishlistFilter}
              aria-pressed={wishlistFilterActive}
              aria-label={`View wishlist (${wishlistCount} saved)`}
              className={`relative inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                wishlistFilterActive
                  ? 'border-[#111111] bg-[#F0D9D4] text-[#111111]'
                  : 'border-[#111111]/12 bg-white text-[#111111] hover:bg-[#EFEAE2]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${wishlistCount > 0 ? 'fill-[#111111]' : ''}`}
                aria-hidden="true"
              />
              <span data-testid="header-wishlist-count" className="tabular-nums">
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCartPage}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#111111] px-3.5 sm:px-4 text-xs font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2B2927] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Bag</span>
              <span
                data-testid="header-cart-count"
                className="tabular-nums rounded bg-[#FAF8F5]/18 px-1.5 py-0.5 text-[11px] leading-none"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/12 bg-white text-[#111111] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#111111]/10 bg-[#FAF8F5] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleNavClick('all')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-[#111111] hover:bg-[#EFEAE2]"
              >
                Shop All
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('men')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-[#111111] hover:bg-[#EFEAE2]"
              >
                Men
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('women')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-[#111111] hover:bg-[#EFEAE2]"
              >
                Women
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('new')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-[#111111] hover:bg-[#EFEAE2]"
              >
                New Arrivals
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('sale')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-[#111111] hover:bg-[#EFEAE2]"
              >
                Sale Up To 50% Off
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSizeGuide();
                }}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-[#111111] hover:bg-[#EFEAE2]"
              >
                Size Guide
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
