import { ArrowRight } from 'lucide-react';
import { BRIDAL_BANNER_IMAGE } from '../data/catalog';
import type { AppView } from '../types/store';

interface CollectionBannerProps {
  onNavigate: (view: AppView) => void;
}

export function CollectionBanner({ onNavigate }: CollectionBannerProps) {
  return (
    <section
      aria-labelledby="collection-banner-heading"
      className="relative w-full overflow-hidden border-y border-[#111111]/10 bg-[#1F1C18]"
    >
      <img
        src={BRIDAL_BANNER_IMAGE}
        alt="New Bridal and Party Collection featuring silk and blush evening dresses"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[72%_22%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/45 to-transparent sm:via-[#111111]/30"
      />

      <div className="relative z-10 mx-auto flex min-h-[380px] max-w-7xl flex-col justify-center px-4 py-12 sm:min-h-[450px] sm:px-6 lg:px-8">
        <div className="max-w-lg text-white">
          <p className="inline-block rounded bg-white/15 px-2.5 py-1 text-xs font-semibold tracking-widest text-[#F5EFE6] backdrop-blur-sm">
            LIMITED EDITION · OCCASION EDIT
          </p>
          <h2
            id="collection-banner-heading"
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl [text-wrap:balance]"
          >
            New Bridal &amp; Party Collection
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#EFEAE2] sm:text-base">
            Champagne satin wrap dresses, soft pastel silhouettes, and reception-ready sets crafted
            for Sri Lankan celebrations.
          </p>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'women', subCategory: 'Bridal Lehenga' })}
            className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#111111] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FAF8F5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
