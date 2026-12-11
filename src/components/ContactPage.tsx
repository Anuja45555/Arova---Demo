import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import type { AppView } from '../types/store';
import { Breadcrumb } from './Breadcrumb';

interface ContactPageProps {
  onNavigate: (view: AppView) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div data-testid="contact-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumb
        items={[{ label: 'Home', view: { page: 'home' } }, { label: 'Contact' }]}
        onNavigate={onNavigate}
      />

      <div className="border-b border-[#111111]/10 pb-6">
        <p className="text-xs font-medium text-[#6B655E]">Flagship Boutique · Colombo 03</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
          Contact &amp; Visit AROVA
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5F5951]">
          Try on our latest drops, book a bridal styling session, or exchange sizes effortlessly at
          our Galle Road flagship store.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Details Column */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-[#111111]/10 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#111111]">Store Details</h2>
            <div className="mt-5 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE2] text-[#111111]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B655E]">Boutique Address</p>
                  <p className="mt-0.5 font-semibold text-[#111111]">{STORE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE2] text-[#111111]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B655E]">Phone / Order Hotline</p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="mt-0.5 inline-block font-semibold text-[#111111] tabular-nums hover:underline"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE2] text-[#111111]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-semibold text-[#6B655E]">Opening Hours</p>
                  <ul className="mt-1 space-y-1 text-xs sm:text-sm">
                    {STORE_INFO.openingHours.map((slot) => (
                      <li key={slot.days} className="flex justify-between gap-4 text-[#111111]">
                        <span className="font-medium text-[#4B4640]">{slot.days}</span>
                        <span className="font-semibold tabular-nums">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCE6DF] text-[#111111]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B655E]">Islandwide Delivery</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#4B4640]">
                    Cash on Delivery available across Sri Lanka in 2–3 working days. Free delivery
                    on orders over Rs. 5,000.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#111111]/10 pt-5">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-bold text-[#0E2214] whitespace-nowrap transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#111111]/20 bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-[#111111] whitespace-nowrap hover:bg-[#EFEAE2]"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Map Embed Column */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#111111]/10 bg-white">
            <div className="aspect-[16/10] w-full bg-[#EFEAE2]">
              <iframe
                title="AROVA Clothing Shop Location — No. 45/2, Galle Road, Colombo 03"
                src={STORE_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <p className="text-sm font-bold text-[#111111]">AROVA Flagship · Galle Road</p>
                <p className="text-xs text-[#6B655E]">{STORE_INFO.address}</p>
              </div>
              <span className="rounded-md bg-[#EFEAE2] px-3 py-1 text-xs font-semibold text-[#111111]">
                7-Day In-Store Size Exchange
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
