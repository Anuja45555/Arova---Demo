import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/catalog';
import type { CategoryFilter } from '../types/store';

interface HeroProps {
  onShopGender: (gender: Extract<CategoryFilter, 'men' | 'women'>) => void;
}

export function Hero({ onShopGender }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Hero campaign"
      className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-10 lg:pb-14"
    >
      <div className="grid grid-cols-1 items-stretch gap-4 overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#EFEAE2] lg:grid-cols-12 lg:gap-6">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:p-12">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#5F5951]">
              Colombo 03 · Drop 04
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[1.04] tracking-tight text-[#111111] [text-wrap:balance] sm:mt-4">
              Wear Your Vibe. New Drop Out Now.
            </h1>
            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[#4B4640] sm:mt-5 sm:text-base">
              Relaxed heavyweight tees, pastel fleece, and breathable Colombo linen crafted for
              everyday wear. Delivered islandwide with Cash on Delivery.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <button
                type="button"
                onClick={() => onShopGender('men')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111111] px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2A2825] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:min-h-[46px] sm:px-6 sm:py-3"
              >
                <span>Shop Men</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onShopGender('women')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#111111]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E2DDEA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:min-h-[46px] sm:px-6 sm:py-3"
              >
                <span>Shop Women</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#111111]/10 pt-4 text-xs font-medium text-[#5F5951] sm:mt-10 sm:gap-x-3 sm:pt-5">
            <span>No. 45/2, Galle Road</span>
            <span aria-hidden="true">·</span>
            <span>Free Shipping Over Rs. 5,000</span>
            <span aria-hidden="true">·</span>
            <span>7-Day Easy Exchange</span>
          </div>
        </div>

        {/* Right Campaign Photography Column */}
        <div className="relative h-[280px] sm:h-[400px] lg:col-span-7 lg:h-auto lg:min-h-[520px]">
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="Arova Drop 04 campaign lookbook featuring oversized cream hoodie and sage cropped jacket"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#DCE6DF] via-[#EFEAE2] to-[#F0D9D4] p-8 text-center">
              <div>
                <p className="font-display text-3xl font-bold text-[#111111]">AROVA DROP 04</p>
                <p className="mt-2 text-sm text-[#4B4640]">Colombo 03 Flagship Lookbook</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
