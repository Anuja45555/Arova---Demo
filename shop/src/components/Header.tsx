import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import type { AppView } from '../types/store';

interface HeaderProps {
  currentPage: AppView['page'];
  cartCount: number;
  wishlistCount: number;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { label: string; view: AppView; activePages: AppView['page'][] }[] = [
  { label: 'Home', view: { page: 'home' }, activePages: ['home'] },
  { label: 'Shop', view: { page: 'shop' }, activePages: ['shop'] },
  { label: 'Men', view: { page: 'men' }, activePages: ['men'] },
  { label: 'Women', view: { page: 'women' }, activePages: ['women'] },
  { label: 'Kids', view: { page: 'kids' }, activePages: ['kids'] },
  { label: 'New Arrivals', view: { page: 'new' }, activePages: ['new'] },
  { label: 'Sale', view: { page: 'sale' }, activePages: ['sale'] },
  { label: 'Contact', view: { page: 'contact' }, activePages: ['contact'] },
];

export function Header({ currentPage, cartCount, wishlistCount, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleNavClick = (view: AppView) => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    onNavigate(view);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    onNavigate({ page: 'search', query: searchValue.trim() });
  };

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <div
        id="top"
        className="w-full bg-[#111111] px-4 py-2 text-center text-[11px] sm:text-xs font-medium leading-snug tracking-wide text-[#FAF8F5]"
      >
        <p>
          Free Delivery Over Rs. 5,000 <span className="mx-1.5 sm:mx-2 text-white/40">|</span> Cash
          on Delivery Available
        </p>
      </div>

      {/* 2. Sticky Navbar visible on EVERY page */}
      <header className="sticky top-0 z-40 border-b border-[#111111]/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo on left */}
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'home' })}
            className="font-display text-2xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            AROVA
          </button>

          {/* Desktop 8-link Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] font-medium text-[#524E48]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.activePages.includes(currentPage);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'font-semibold text-[#111111] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#111111]'
                      : item.label === 'Sale'
                        ? 'font-semibold text-[#B91C1C] hover:text-[#991B1B]'
                        : 'hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right side: Inline Search + Mobile Search toggle + Wishlist + Cart */}
          <div className="flex items-center gap-2 shrink-0">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center rounded-lg border border-[#111111]/15 bg-white px-2.5 focus-within:border-[#111111]"
              role="search"
              aria-label="Search store"
            >
              <input
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search..."
                aria-label="Search garments"
                className="h-9 w-28 xl:w-36 bg-transparent text-xs text-[#111111] placeholder:text-[#8E877E] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="inline-flex h-8 w-7 items-center justify-center text-[#111111] hover:opacity-70 cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => setMobileSearchOpen((open) => !open)}
              aria-label="Toggle search bar"
              aria-expanded={mobileSearchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/12 bg-white text-[#111111] transition-colors hover:bg-[#EFEAE2] md:hidden cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleNavClick({ page: 'wishlist' })}
              aria-current={currentPage === 'wishlist' ? 'page' : undefined}
              aria-label={`Open wishlist page (${wishlistCount} saved)`}
              className={`relative inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                currentPage === 'wishlist'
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
              onClick={() => handleNavClick({ page: 'cart' })}
              aria-current={currentPage === 'cart' ? 'page' : undefined}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#111111] px-3 sm:px-3.5 text-xs font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2B2927] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Cart</span>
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/12 bg-white text-[#111111] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="border-t border-[#111111]/10 bg-[#FAF8F5] px-4 py-3 md:hidden">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search sarees, tees, hoodies, kids..."
                aria-label="Search garments mobile"
                className="h-10 flex-1 rounded-lg border border-[#111111]/15 bg-white px-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 rounded-lg bg-[#111111] px-4 text-xs font-semibold text-[#FAF8F5] cursor-pointer"
              >
                Go
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#111111]/10 bg-[#FAF8F5] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = item.activePages.includes(currentPage);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.view)}
                    className={`min-h-[44px] rounded-lg px-3 text-left text-sm cursor-pointer ${
                      isActive
                        ? 'bg-[#111111] font-semibold text-[#FAF8F5]'
                        : item.label === 'Sale'
                          ? 'font-semibold text-[#B91C1C] hover:bg-[#EFEAE2]'
                          : 'font-medium text-[#111111] hover:bg-[#EFEAE2]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
