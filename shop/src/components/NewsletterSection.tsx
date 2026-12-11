import { ArrowRight, Check } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STORE_INFO } from '../data/catalog';
import { validateNewsletterEmail } from '../utils/storeLogic';

interface NewsletterSectionProps {
  appliedPromoCode: string | null;
  onApplyPromoCode: (code: string) => void;
}

export function NewsletterSection({
  appliedPromoCode,
  onApplyPromoCode,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Enter a valid email.');
      return;
    }
    setError(null);
    setSubscribed(true);
    onApplyPromoCode(STORE_INFO.promoCode);
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16"
    >
      <div className="rounded-2xl border border-[#111111]/10 bg-[#EFEAE2] p-7 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#5F5951]">Arova Drop List</p>
            <h2
              id="newsletter-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl [text-wrap:balance]"
            >
              Get 10% Off Your First Order
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4B4640]">
              Join the Colombo 03 insider list for early access to limited pastel drops, restocks,
              and an instant 10% welcome code.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div
                data-testid="newsletter-success"
                className="rounded-xl border border-[#111111]/15 bg-[#FAF8F5] p-5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#111111]">
                  <Check className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                  <span>You’re on the list! 10% off unlocked.</span>
                </div>
                <p className="mt-2 text-xs text-[#4B4640]">
                  Use code{' '}
                  <span className="rounded bg-[#DCE6DF] px-2 py-0.5 font-semibold text-[#111111]">
                    {STORE_INFO.promoCode}
                  </span>{' '}
                  {appliedPromoCode === STORE_INFO.promoCode
                    ? '— already applied to your shopping bag.'
                    : 'at checkout.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for 10% off your first order
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className="h-12 flex-1 rounded-lg border border-[#111111]/15 bg-white px-4 text-sm text-[#111111] placeholder:text-[#7B756D] focus:border-[#111111] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#111111] px-6 text-sm font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2B2927] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
