import { MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export function FloatingWhatsApp() {
  return (
    <a
      href={STORE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Arova on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-[#111111] px-4 text-xs font-semibold text-[#FAF8F5] shadow-[0_8px_24px_rgba(17,17,17,0.22)] ring-1 ring-white/15 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-[#0E2214] sm:right-6 sm:bottom-6 sm:h-12 sm:px-5"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
