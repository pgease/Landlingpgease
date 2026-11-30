import { ArrowRight, Play, CheckCircle2, ShieldCheck, BellRing, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroProps {
  onBookDemo: () => void;
}

/* Decorative, illustrative UI chips around the mascot (example events, not statistics). */
function FloatingChip({
  icon: Icon,
  title,
  subtitle,
  tone,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  tone: string;
  className: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute z-20 flex items-center gap-2.5 rounded-xl bg-white/95 backdrop-blur px-3 py-2 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 ${className}`}
    >
      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[12px] font-semibold text-slate-900 whitespace-nowrap">{title}</span>
        <span className="block text-[11px] text-slate-500 whitespace-nowrap">{subtitle}</span>
      </span>
    </div>
  );
}

export default function Hero({ onBookDemo }: HeroProps) {
  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 lg:pb-24 hero-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left — copy */}
          <div className="lg:col-span-7 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm mb-6">
              <span className="rounded-full bg-[#008080] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">New</span>
              Built only for PGs &amp; hostels
            </div>

            {/* Fallback headline: "India's dedicated PG & hostel management software" */}
            <h1 className="text-[2rem] leading-[1.15] sm:text-5xl sm:leading-[1.1] lg:text-[3.25rem] font-bold tracking-[-0.025em] text-slate-900">
              India&apos;s first &amp; only <span className="text-[#008080]">dedicated</span>{' '}
              PG &amp; hostel management software
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Rent, tenants, Aadhaar KYC, agreements and beds in one place — designed around how PGs
              and hostels actually run.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#pricing"
                className="inline-flex justify-center items-center gap-2 rounded-xl bg-[#008080] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,128,128,0.55)] hover:bg-[#006B6B] transition-colors"
              >
                Get started
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex justify-center items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-slate-800 ring-1 ring-slate-200 hover:ring-slate-300 hover:bg-slate-50 transition-colors"
              >
                <Play className="h-4 w-4 text-[#008080]" />
                Book a free demo
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="inline-flex items-baseline gap-1.5">
                <span className="text-slate-400 line-through">₹49</span>
                <span className="text-lg font-bold text-slate-900">₹29</span>
                <span>per bed / month + GST</span>
              </span>
              <span className="hidden sm:block h-4 w-px bg-slate-200" />
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#008080]" />
                Free for tenants
              </span>
            </div>

            <Link
              to="/find-properties"
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-[#008080] transition-colors"
            >
              Looking for a PG? Find properties
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Right — Ease Buddy on a soft brand stage */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
              <div className="relative aspect-[4/4.3] rounded-[2rem] bg-gradient-to-br from-[#E3F4F3] via-[#EEF8F7] to-white ring-1 ring-teal-100 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle,#b6dedc_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
                />
                <div aria-hidden="true" className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 h-[70%] w-[70%] rounded-full bg-[#008080]/10 blur-2xl" />
                <img
                  src="/mascot/ease-buddy-hero.jpg"
                  alt="Ease Buddy, the PG Ease mascot"
                  width={864}
                  height={1152}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[96%] w-auto object-contain mix-blend-multiply select-none"
                />
              </div>

              <FloatingChip
                icon={IndianRupee}
                title="Rent received"
                subtitle="Room 204 · ₹12,500"
                tone="bg-emerald-50 text-emerald-600"
                className="left-0 sm:-left-6 top-[14%]"
              />
              <FloatingChip
                icon={ShieldCheck}
                title="Aadhaar KYC verified"
                subtitle="New tenant onboarded"
                tone="bg-violet-50 text-violet-600"
                className="right-0 sm:-right-4 top-[46%]"
              />
              <FloatingChip
                icon={BellRing}
                title="Rent reminder sent"
                subtitle="via WhatsApp"
                tone="bg-amber-50 text-amber-600"
                className="left-2 sm:-left-2 bottom-[10%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
