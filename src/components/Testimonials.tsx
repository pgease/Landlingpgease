import { Sparkles, ArrowRight } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="early-access" className="py-20 md:py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          Early Access
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 text-balance">
          Just launched — built with PG owners, for PG owners.
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Be one of our first PG owners. No fake reviews or inflated numbers — we work directly with early PG &amp; hostel operators to keep operations simple and reliable.
        </p>
        <a
          href="https://app.pgease.com/signup"
          className="inline-flex items-center gap-2 bg-brand-600 text-white px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-brand-700 transition-colors shadow-md"
        >
          <span>Get Started at ₹29/bed</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
