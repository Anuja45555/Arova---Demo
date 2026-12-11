import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/catalog';
import type { AppView } from '../types/store';

interface HeroProps {
  onNavigate: (view: AppView) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Hero campaign"
      className="w-full border-b border-[#111111]/10 bg-[#EFEAE2]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:col-span-6 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="inline-block rounded-md bg-white/80 px-3 py-1 text-xs font-bold tracking-widest text-[#111111]">
              NEW DROP 2026 · OUT NOW
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-[#111111] [text-wrap:balance]">
              Wear Your Vibe.
              <span className="mt-1 block text-2xl font-bold text-[#3E3A34] sm:text-3xl">
                New Drop Out Now.
              </span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#3E3A34] sm:text-lg">
              Trendy Oversized Tees, Denim, Dresses &amp; Hoodies — Starting from Rs. 1,990
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'men' })}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#111111] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#2A2825] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>Shop Men</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'women' })}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#111111]/20 bg-white px-6 py-3 text-sm font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FAF8F5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>Shop Women</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#111111]/10 pt-5 text-xs font-medium text-[#5F5951]">
              <span>No. 45/2, Galle Road, Colombo 03</span>
              <span aria-hidden="true">·</span>
              <span>Free Shipping Over Rs. 5,000</span>
              <span aria-hidden="true">·</span>
              <span>Cash on Delivery Islandwide</span>
            </div>
          </div>
        </div>

        {/* Right Full-Bleed Model Photography Column */}
        <div className="relative h-[340px] sm:h-[460px] lg:col-span-6 lg:h-auto lg:min-h-[540px]">
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="Arova New Drop 2026 lookbook featuring model in oversized streetwear"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#DCE6DF] via-[#EFEAE2] to-[#F0D9D4] p-8 text-center">
              <div>
                <p className="font-display text-3xl font-bold text-[#111111]">NEW DROP 2026</p>
                <p className="mt-2 text-sm text-[#4B4640]">Arova Colombo Flagship Lookbook</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
