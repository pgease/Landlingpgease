import { Monitor, Smartphone, CheckCircle2 } from 'lucide-react';

/**
 * "Built for Desktop & Mobile" — real screenshots from the PG Ease apps.
 * owner-dashboard.png is a wide 1920×596 capture, so the browser frame keeps
 * that exact aspect ratio (nothing is cropped). Phones share one screen size
 * so both frames have the same height.
 */

function PhoneFrame({
  src,
  alt,
  label,
  fit,
  className = '',
}: {
  src: string;
  alt: string;
  label: string;
  fit: 'contain' | 'cover';
  className?: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="relative rounded-[1.6rem] sm:rounded-[2.1rem] bg-slate-950 p-[5px] sm:p-[7px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
        {/* notch */}
        <span className="absolute top-[9px] sm:top-[12px] left-1/2 -translate-x-1/2 z-10 h-[5px] sm:h-[6px] w-10 sm:w-14 rounded-full bg-slate-800" />
        <div className="relative rounded-[1.25rem] sm:rounded-[1.7rem] overflow-hidden bg-white aspect-[500/640] pt-3 sm:pt-4">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            width={500}
            height={640}
            className={`w-full h-full ${fit === 'cover' ? 'object-cover object-center' : 'object-contain object-top'}`}
          />
          {fit === 'contain' && (
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
          )}
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-teal-100/90">
        <Smartphone className="h-3.5 w-3.5 text-teal-300 shrink-0" />
        {label}
      </figcaption>
    </figure>
  );
}

export default function ProductScreenshots() {
  return (
    <section
      id="screenshots"
      className="relative py-16 md:py-24 scroll-mt-20 overflow-hidden bg-gradient-to-b from-slate-950 via-[#06302f] to-slate-950"
    >
      {/* Teal glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-teal-500/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-emerald-400/10 blur-[120px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-teal-300 font-semibold text-sm uppercase tracking-wider mb-2">Inside PG Ease</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 text-balance">
            Built for Desktop &amp; Mobile
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Run your PG from the Owner Web Dashboard or the Owner App — your tenants get their own app, free.
          </p>
        </div>

        {/* Composition */}
        <div className="relative lg:pb-44">
          {/* Browser frame */}
          <figure className="relative lg:w-[74%] min-w-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-teal-400/20 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
              <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-100 border-b border-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 sm:ml-4 flex-1 max-w-xs truncate rounded-md bg-white border border-slate-200 px-3 py-0.5 text-[10px] sm:text-xs text-slate-500 font-medium">
                  app.pgease.com
                </span>
              </div>
              <img
                src="/screenshots/owner-dashboard.png"
                alt="PG Ease Owner Web Dashboard showing monthly rent collection, pending dues, occupancy and complaints"
                loading="lazy"
                width={1920}
                height={596}
                className="block w-full h-auto"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-teal-100/90 justify-center lg:justify-start">
              <Monitor className="h-3.5 w-3.5 text-teal-300 shrink-0" />
              Owner Web Dashboard
            </figcaption>
          </figure>

          {/* Phones: overlap browser's bottom-right corner on desktop; side by side below on tablet/mobile */}
          <div className="relative mt-8 lg:mt-0 lg:absolute lg:right-0 lg:top-[110px] xl:top-[120px] grid grid-cols-2 gap-4 sm:gap-6 max-w-[420px] sm:max-w-[520px] mx-auto lg:mr-0 lg:w-[40%] lg:max-w-none">
            <PhoneFrame
              src="/screenshots/owner-mobile.png"
              alt="PG Ease Owner App home screen with occupied beds and monthly overview"
              label="Owner App"
              fit="contain"
            />
            <PhoneFrame
              src="/screenshots/tenant-mobile.png"
              alt="PG Ease Tenant App home screen to find PGs and manage stay"
              label="Tenant App (free)"
              fit="cover"
              className="translate-y-6"
            />
          </div>
        </div>

        <div className="mt-14 lg:-mt-32 lg:max-w-[58%] xl:max-w-[52%] flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 text-xs sm:text-sm">
          {['Rent & dues', 'Tenants & Aadhaar KYC', 'Rooms & beds', 'Reports'].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-200">
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
