import { ChevronRight } from 'lucide-react';
import type { AppView } from '../types/store';

export interface BreadcrumbItem {
  label: string;
  view?: AppView;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (view: AppView) => void;
}

export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B655E]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#9C958B]" aria-hidden="true" />}
              {!isLast && item.view ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.view!)}
                  className="font-medium text-[#5F5951] hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <span className={isLast ? 'font-semibold text-[#111111]' : 'font-medium'}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
