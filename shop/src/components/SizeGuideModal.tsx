import { X } from 'lucide-react';
import { useState } from 'react';
import { SIZE_GUIDE_ROWS } from '../data/catalog';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [tab, setTab] = useState<'men' | 'women' | 'kids'>('men');

  if (!isOpen) return null;

  const rows = SIZE_GUIDE_ROWS[tab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#111111]/15 bg-[#FAF8F5] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#6B655E]">Arova Fit Reference</p>
            <h2
              id="size-guide-title"
              className="mt-0.5 font-display text-xl font-bold text-[#111111]"
            >
              Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Size Guide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#111111] hover:bg-[#EFEAE2] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 inline-flex rounded-lg bg-[#EFEAE2] p-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'men'}
            onClick={() => setTab('men')}
            className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'men' ? 'bg-[#111111] text-[#FAF8F5]' : 'text-[#4B4640] hover:text-[#111111]'
            }`}
          >
            Men’s Sizing
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'women'}
            onClick={() => setTab('women')}
            className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'women'
                ? 'bg-[#111111] text-[#FAF8F5]'
                : 'text-[#4B4640] hover:text-[#111111]'
            }`}
          >
            Women’s Sizing
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'kids'}
            onClick={() => setTab('kids')}
            className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'kids'
                ? 'bg-[#111111] text-[#FAF8F5]'
                : 'text-[#4B4640] hover:text-[#111111]'
            }`}
          >
            Kids Sizing
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-[#111111]/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#111111]/10 bg-[#EFEAE2]/70 text-xs font-semibold text-[#111111]">
              <tr>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Chest</th>
                <th className="px-4 py-3">Waist</th>
                <th className="px-4 py-3">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111111]/8 text-xs sm:text-sm tabular-nums">
              {rows.map((row) => (
                <tr key={row.size}>
                  <td className="px-4 py-3 font-bold text-[#111111]">{row.size}</td>
                  <td className="px-4 py-3 text-[#4B4640]">{row.chest}</td>
                  <td className="px-4 py-3 text-[#4B4640]">{row.waist}</td>
                  <td className="px-4 py-3 text-[#4B4640]">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#5F5951]">
          Fit tip: Oversized tees and hoodies are cut with a relaxed boxy shoulder. Pick your true
          size for the intended Gen-Z drape, or size down one for a closer fit.
        </p>
      </div>
    </div>
  );
}
