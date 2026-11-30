import { ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onBookDemo: () => void;
}

export default function FinalCTA({ onBookDemo }: FinalCTAProps) {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white p-1.5 mx-auto mb-5 shadow-lg">
          <img
            src="/mascot/ease-buddy-thumbsup.jpg"
            alt="Ease Buddy mascot"
            loading="lazy"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight text-balance">
          Run Your PG Business Like a Business,{' '}
          <span className="text-brand-400">Not a Headache.</span>
        </h2>

        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
          Just launched — built with PG owners, for PG owners. Switch from WhatsApp and notebooks to dedicated PG &amp; hostel software.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#pricing"
            className="inline-flex justify-center items-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-500 transition-all shadow-lg shadow-brand-600/30"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </a>
          <button
            onClick={onBookDemo}
            className="inline-flex justify-center items-center gap-2 bg-white/10 text-white px-8 py-4 rounded-xl text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm"
          >
            Book a FREE Demo
          </button>
        </div>
      </div>
    </section>
  );
}
