import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/catalog';
import type { CategoryFilter } from '../types/store';

interface CategoriesSectionProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
}

export function CategoriesSection({ activeCategory, onSelectCategory }: CategoriesSectionProps) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="flex items-end justify-between gap-4 pb-6">
        <div>
          <p className="text-xs font-medium text-[#6B655E]">Browse by edit</p>
          <h2
            id="categories-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
          >
            Shop Categories
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {CATEGORY_CARDS.map((card) => {
          const isSelected = activeCategory === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.id)}
              className={`group flex flex-col justify-between rounded-xl border p-6 text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                card.accentBg
              } ${
                isSelected
                  ? 'border-[#111111] ring-1 ring-[#111111]'
                  : 'border-[#111111]/10 hover:border-[#111111]/35'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#111111]">{card.title}</h3>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#111111]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-6">
                <p className="text-sm text-[#4B4640]">{card.subtitle}</p>
                <span className="mt-3 inline-block text-xs font-semibold text-[#111111] underline decoration-[#111111]/30 underline-offset-4 group-hover:decoration-[#111111]">
                  {card.ctaText}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
