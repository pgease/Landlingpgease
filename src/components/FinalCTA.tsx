import { ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onBookDemo: () => void;
}

export default function FinalCTA({ onBookDemo }: FinalCTAProps) {
  return (
    <section id="get-started" className="relative overflow-hidden bg-slate-950 py-24 md:py-32 scroll-mt-24">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(0,128,128,0.35),transparent_70%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300 mb-4">Get started today</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white text-balance">
          Run your PG business like a business,{' '}
          <span className="text-teal-300">not a headache.</span>
        </h2>
        <p className="mt-6 text-base md:text-lg text-slate-300 max-w-xl mx-auto">
          Move from WhatsApp groups and notebooks to one dedicated system for your PG or hostel.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#pricing"
            className="inline-flex justify-center items-center gap-2 rounded-xl bg-[#008080] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,128,128,0.7)] hover:bg-[#009494] transition-colors"
          >
            Get started
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex justify-center items-center gap-2 rounded-xl bg-white/5 px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/20 hover:bg-white/10 transition-colors"
          >
            Book a free demo
          </button>
        </div>
        <p className="mt-6 text-sm text-slate-400">₹29 per bed / month + GST · Free for tenants</p>
      </div>
    </section>
  );
}
