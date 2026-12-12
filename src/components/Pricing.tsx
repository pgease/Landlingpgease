import { useState, useEffect } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { plansApi, ProPlanCatalog } from '../services/plansApi';
import { supportWhatsAppUrl } from '../config/links';

interface PricingProps {
  onBookDemo?: () => void;
}

const SIGNUP_URL = 'https://app.pgease.com/signup';

const CORE_FEATURES = [
  'Rent collection & automatic reminders',
  'Tenant management & digital onboarding',
  'Aadhaar verification (KYC)',
  'Digital rent agreement',
  'Rooms & bed occupancy',
  'Expenses & reports',
  'Complaints & notices',
  'Tenant app (free for tenants)',
];

const YEARLY_BENEFITS = [
  '2 months free on yearly plan',
  'Priority customer support',
  'Dedicated account manager',
];

const DEFAULT_CATALOG: ProPlanCatalog = {
  name: 'PG Ease Pro',
  gstPercent: 18,
  offer: { enabled: true, badge: 'Launch Price' },
  features: CORE_FEATURES,
  cycles: [
    {
      cycle: 'monthly',
      label: 'Monthly',
      pricePerBed: 29,
      strikePerBed: 49,
      period: 'per bed / month',
    },
    {
      cycle: 'yearly',
      label: 'Yearly',
      pricePerBed: 290,
      strikePerBed: 490,
      period: 'per bed / year',
      note: '2 months free on yearly plan',
    },
  ],
};

export default function Pricing({ onBookDemo }: PricingProps = {}) {
  const [catalog, setCatalog] = useState<ProPlanCatalog>(DEFAULT_CATALOG);
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');

  useEffect(() => {
    let mounted = true;
    plansApi
      .getCatalog()
      .then((next) => {
        if (mounted && next) {
          setCatalog({
            ...next,
            features: CORE_FEATURES,
            cycles: next.cycles.map((c) =>
              c.cycle === 'monthly'
                ? { ...c, pricePerBed: c.pricePerBed || 29, strikePerBed: 49 }
                : { ...c, strikePerBed: 490, note: '2 months free on yearly plan' },
            ),
          });
        }
      })
      .catch(() => {
        // fallback to DEFAULT_CATALOG
      });
    return () => {
      mounted = false;
    };
  }, []);

  const selected = catalog.cycles.find((item) => item.cycle === cycle) || catalog.cycles[0];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-slate-50 border-t border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008080] mb-3">Pricing</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-slate-900 text-balance">Simple, transparent pricing</h2>
          <p className="mt-4 text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            One plan for PG and hostel owners, priced per bed. Tenants never pay.
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {(['monthly', 'yearly'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCycle(key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  cycle === key ? 'bg-[#008080] text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {key === 'monthly' ? 'Monthly' : 'Yearly · 2 months free'}
              </button>
            ))}
          </div>
        </div>

        <article className="relative max-w-xl mx-auto rounded-3xl bg-white p-8 sm:p-10 ring-2 ring-[#008080] shadow-[0_24px_60px_-24px_rgba(0,128,128,0.45)]">
          {catalog.offer.enabled && catalog.offer.badge && (
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-[11px] font-extrabold px-4 py-1 rounded-full shadow-md">
              {catalog.offer.badge}
            </div>
          )}
          <h3 className="text-2xl font-bold text-slate-900">{catalog.name}</h3>
          <div className="mt-3 flex items-baseline gap-3">
            {selected.strikePerBed != null && (
              <span className="text-2xl text-slate-400 line-through">₹{selected.strikePerBed}</span>
            )}
            <span className="text-5xl font-extrabold text-slate-900">₹{selected.pricePerBed}</span>
            <span className="text-sm text-slate-500">{selected.period}</span>
          </div>
          <p className="mt-2 text-sm text-slate-500">+ {catalog.gstPercent}% GST at checkout</p>

          {cycle === 'yearly' && (
            <div className="mt-4 rounded-2xl bg-brand-50 border border-brand-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-2">
                Yearly Plan Benefits
              </p>
              <ul className="space-y-1.5">
                {YEARLY_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                    <Check className="h-4 w-4 text-brand-700 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
            {CORE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                <Check className="h-4 w-4 text-brand-700 mt-0.5 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-slate-500 text-center">
            Fees are non-refundable except duplicate or failed charges. See{' '}
            <a href="/refund-policy/owners" className="text-[#008080] font-semibold underline">
              Refund Policy
            </a>
            .
          </p>
          <a
            href={SIGNUP_URL}
            className="mt-3 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#008080] text-white text-[15px] font-semibold hover:bg-[#006B6B] transition-colors"
          >
            Get started
            <ArrowRight className="h-4 w-4" />
          </a>
        </article>

        <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-slate-900 ring-1 ring-slate-800 p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold">Need a branded app for your PG or hostel?</h4>
            <p className="text-sm text-slate-300 max-w-xl mt-1">
              White-label apps on your own domain are available for larger PG and hostel operators.
            </p>
          </div>
          {onBookDemo ? (
            <button type="button" onClick={onBookDemo} className="shrink-0 px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-sm">
              Talk to us
            </button>
          ) : (
            <a
              href={supportWhatsAppUrl('Hi, I am interested in a white-label app')}
              className="shrink-0 px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-sm"
            >
              Talk to us
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
