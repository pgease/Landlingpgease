import { Monitor, Smartphone } from 'lucide-react';

export default function ProductScreenshots() {
  return (
    <section id="screenshots" className="relative py-16 md:py-24 bg-slate-50/70 scroll-mt-20 overflow-hidden">
      {/* Subtle teal gradient blob */}
      <div
        aria-hidden="true"
        className="absolute inset-0 m-auto w-[420px] h-[420px] rounded-full bg-teal-200/25 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#008080] font-semibold text-sm uppercase tracking-wider mb-2">
            Inside PG Ease
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 text-balance">
            Built for Desktop &amp; Mobile
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Manage rooms, rent, Aadhaar KYC, and digital rent agreements from the Owner Web Dashboard or Mobile App — while tenants use their free app.
          </p>
        </div>

        {/* Desktop: Browser left (~60%) + 2 Phones right (~40%); Tablet/Mobile: Browser on top, 2 Phones side by side */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Owner Web Dashboard Browser Frame */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl overflow-hidden transition-transform duration-500 hover:-translate-y-1">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border-b border-slate-700">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium truncate">
                  <Monitor className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                  app.pgease.com — Owner Dashboard
                </span>
              </div>
              <div className="w-full aspect-[1920/596] bg-white">
                <img
                  src="/screenshots/owner-dashboard.png"
                  alt="PG Ease Owner Web Dashboard showing rooms, bed occupancy, and rent collection"
                  loading="lazy"
                  className="w-full h-full object-contain object-top-left"
                />
              </div>
            </div>
          </div>

          {/* 2 Mobile App Phone Frames */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-5 items-end min-w-0">
            <div className="rounded-[1.5rem] sm:rounded-[2rem] border-4 border-slate-900 bg-slate-900 shadow-xl overflow-hidden transition-transform duration-500 hover:-translate-y-1">
              <div className="py-1.5 px-2 bg-slate-900 text-center text-[10px] sm:text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1">
                <Smartphone className="h-3 w-3 text-teal-400 shrink-0" />
                <span>Owner App</span>
              </div>
              <div className="w-full aspect-[500/561] bg-white">
                <img
                  src="/screenshots/owner-mobile.png"
                  alt="PG Ease Owner Mobile App home screen"
                  loading="lazy"
                  className="w-full h-full object-contain object-top"
                />
              </div>
            </div>

            <div className="rounded-[1.5rem] sm:rounded-[2rem] border-4 border-slate-900 bg-slate-900 shadow-xl overflow-hidden lg:-ml-4 lg:translate-y-2 transition-transform duration-500 hover:-translate-y-1">
              <div className="py-1.5 px-2 bg-slate-900 text-center text-[10px] sm:text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1">
                <Smartphone className="h-3 w-3 text-teal-400 shrink-0" />
                <span>Tenant App</span>
              </div>
              <div className="w-full aspect-[500/671] bg-white">
                <img
                  src="/screenshots/tenant-mobile.png"
                  alt="PG Ease Tenant Mobile App home screen"
                  loading="lazy"
                  className="w-full h-full object-contain object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
