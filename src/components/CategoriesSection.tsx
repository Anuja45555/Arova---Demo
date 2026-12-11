import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/catalog';
import type { AppView } from '../types/store';

interface CategoriesSectionProps {
  onNavigate: (view: AppView) => void;
}

export function CategoriesSection({ onNavigate }: CategoriesSectionProps) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex items-end justify-between gap-4 pb-7">
        <div>
          <p className="text-xs font-medium text-[#6B655E]">Curated edits</p>
          <h2
            id="categories-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
          >
            Shop By Category
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {CATEGORY_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onNavigate({ page: card.id })}
            className={`group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#111111]/10 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#111111]/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${card.accentBg}`}
          >
            <img
              src={card.image}
              alt={`${card.title} — ${card.subtitle}`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-1 truncate text-[11px] font-medium text-white/85">
                  {card.subtitle}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
