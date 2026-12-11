import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import type { CategoryFilter } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: CategoryFilter) => void;
  onOpenSizeGuide: () => void;
}

export function Footer({ onSelectCategory, onOpenSizeGuide }: FooterProps) {
  return (
    <footer className="border-t border-[#111111]/15 bg-[#111111] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-bold tracking-tight text-white">AROVA</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#CFC9C0]">
              Contemporary Gen-Z streetwear, heavyweight essentials, and pastel wardrobe drops in
              the heart of Colombo 03.
            </p>

            <div className="mt-6 space-y-3 text-sm text-[#E7E2DA]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DCE6DF]" aria-hidden="true" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#DCE6DF]" aria-hidden="true" />
                <a
                  href={STORE_INFO.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-bold text-[#0E2214] whitespace-nowrap transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Store</span>
              </a>
            </div>
          </div>

          {/* Shop & Social Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#A9A298]">Shop</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E7E2DA]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('men')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Men
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('women')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Women
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('new')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    New Arrivals
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('sale')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Sale Up To 50%
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Size Guide
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#A9A298]">Follow Arova</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E7E2DA]">
                <li>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>TikTok</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>Google Business</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Google Map Embed / Flagship Location Card */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#1C1B19]">
              <div className="aspect-[16/10] w-full bg-[#262421]">
                <iframe
                  title="Arova Clothing Shop — No. 45/2, Galle Road, Colombo 03"
                  src={STORE_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    Arova Flagship · Colombo 03
                  </p>
                  <p className="truncate text-[11px] text-[#A9A298]">Open Daily 10:00 AM – 8:30 PM</p>
                </div>
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-md bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Open Map
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 pb-14 text-xs text-[#9C958B] sm:flex-row sm:items-center sm:pb-2 sm:pr-36">
          <p>© {new Date().getFullYear()} Arova Clothing Colombo. All rights reserved.</p>
          <p>Free Delivery Over Rs. 5,000 · Cash on Delivery Islandwide</p>
        </div>
      </div>
    </footer>
  );
}
