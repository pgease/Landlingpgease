import { Monitor, Smartphone } from 'lucide-react';

/**
 * "Built for desktop and mobile" — real screenshots from the PG Ease apps.
 * owner-dashboard.png is a wide 1920×596 capture, so the browser frame keeps its
 * exact aspect ratio (nothing is cropped or covered). Both phones share one
 * screen size and sit on a common baseline beside the browser.
 */

function PhoneFrame({ src, alt, label, fit }: { src: string; alt: string; label: string; fit: 'contain' | 'cover' }) {
  return (
    <figure className="min-w-0">
      <div className="relative rounded-[1.6rem] sm:rounded-[2rem] bg-slate-950 p-[5px] sm:p-[6px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
        <span className="absolute top-[9px] sm:top-[11px] left-1/2 -translate-x-1/2 z-10 h-[5px] w-10 sm:w-12 rounded-full bg-slate-800" />
        <div className="relative rounded-[1.3rem] sm:rounded-[1.65rem] overflow-hidden bg-white aspect-[500/640] pt-3 sm:pt-4">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            width={500}
            height={640}
            className={`w-full h-full ${fit === 'cover' ? 'object-cover object-center' : 'object-contain object-top'}`}
          />
          {fit === 'contain' && (
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent" />
          )}
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-300">
        <Smartphone className="h-3.5 w-3.5 text-teal-300 shrink-0" />
        {label}
      </figcaption>
    </figure>
  );
}

const chips = ['Rent & dues', 'Tenants & Aadhaar KYC', 'Rooms & beds', 'Reports'];

export default function ProductScreenshots() {
  return (
    <section id="screenshots" className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden bg-slate-950">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(0,128,128,0.32),transparent_70%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300 mb-3">Product</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-white text-balance">
            Built for desktop and mobile
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-300">
            A full web dashboard for your desk and an owner app for on the go. Your tenants get their own app at no
            cost.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Browser */}
          <figure className="lg:col-span-7 min-w-0">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[1.75rem] bg-teal-400/15 blur-2xl" aria-hidden="true" />
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-100 border-b border-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 sm:ml-4 flex-1 max-w-xs truncate rounded-md bg-white border border-slate-200 px-3 py-0.5 text-[10px] sm:text-xs text-slate-500">
                    app.pgease.com
                  </span>
                </div>
                <img
                  src="/screenshots/owner-dashboard.png"
                  alt="PG Ease owner web dashboard showing monthly collections, pending dues, occupancy and complaints"
                  loading="lazy"
                  width={1920}
                  height={596}
                  className="block w-full h-auto"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-300">
              <Monitor className="h-3.5 w-3.5 text-teal-300 shrink-0" />
              Owner web dashboard
            </figcaption>
          </figure>

          {/* Phones — same size, common baseline */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6 items-end max-w-[420px] sm:max-w-[480px] lg:max-w-none w-full mx-auto">
            <PhoneFrame
              src="/screenshots/owner-mobile.png"
              alt="PG Ease owner app home screen with occupied beds and monthly overview"
              label="Owner app"
              fit="contain"
            />
            <PhoneFrame
              src="/screenshots/tenant-mobile.png"
              alt="PG Ease tenant app home screen"
              label="Tenant app · free"
              fit="cover"
            />
          </div>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-2">
          {chips.map((t) => (
            <li key={t} className="rounded-full bg-white/5 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-200 ring-1 ring-white/10">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
