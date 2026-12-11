import { Banknote, RefreshCw, ShieldCheck, Star, Truck } from 'lucide-react';
import { REVIEWS } from '../data/catalog';

const WHY_US_ITEMS = [
  {
    id: 'cod',
    title: 'Cash on Delivery',
    description: 'Pay in cash right at your doorstep anywhere in Sri Lanka with zero upfront risk.',
    icon: Banknote,
    bg: 'bg-[#EFEAE2]',
  },
  {
    id: 'delivery',
    title: 'Islandwide Delivery in 2-3 Days',
    description: 'Fast doorstep dispatch within Colombo and 2–3 working days across every district.',
    icon: Truck,
    bg: 'bg-[#DCE6DF]',
  },
  {
    id: 'exchange',
    title: 'Easy Size Exchange',
    description: 'Simple 7-day size or style exchange in-store at Galle Road or via courier.',
    icon: RefreshCw,
    bg: 'bg-[#F0DFDB]',
  },
  {
    id: 'quality',
    title: 'Quality Guaranteed',
    description: 'Heavyweight combed cottons, denims, and satin pre-checked for lasting fit.',
    icon: ShieldCheck,
    bg: 'bg-[#F3E8CE]',
  },
];

export function WhyUsAndReviews() {
  return (
    <>
      {/* 7. Why Shop With Us */}
      <section
        aria-labelledby="why-us-heading"
        className="border-b border-[#111111]/10 bg-white py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#6B655E]">The Arova promise</p>
            <h2
              id="why-us-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
            >
              Why Shop With Us
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#111111]/10 bg-[#FAF8F5] p-6"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${item.bg} text-[#111111]`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B4640]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Testimonials with customer photos */}
      <section
        aria-labelledby="reviews-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#6B655E]">Verified Sri Lanka shoppers</p>
            <h2
              id="reviews-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
            >
              What Our Customers Say
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#111111] tabular-nums">
            5.0 / 5.0 average rating
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#111111] text-[#111111]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#2C2925]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#111111]/8 pt-4">
                <img
                  src={review.photo}
                  alt={`${review.name} from ${review.location}`}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 shrink-0 rounded-full border border-[#111111]/10 object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111111]">
                    {review.name}, {review.location}
                  </p>
                  <p className="truncate text-xs text-[#6B655E]">{review.purchasedItem}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
