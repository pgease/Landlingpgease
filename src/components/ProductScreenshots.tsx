import { useState } from 'react';
import { Monitor, Smartphone, Image as ImageIcon } from 'lucide-react';

function ScreenshotImage({
  src,
  alt,
  placeholderPath,
  placeholderTitle,
}: {
  src: string;
  alt: string;
  placeholderPath: string;
  placeholderTitle: string;
}) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-100 text-slate-600 h-full min-h-[240px]">
        <ImageIcon className="h-8 w-8 text-slate-400 mb-2" />
        <p className="text-sm font-semibold text-slate-800">{placeholderTitle}</p>
        <p className="text-xs text-slate-500 mt-1">
          Screenshot placeholder — add real capture at <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200">{placeholderPath}</code>
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setMissing(true)}
      className="w-full h-full object-cover object-top"
    />
  );
}

export default function ProductScreenshots() {
  return (
    <section id="screenshots" className="py-20 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Inside PG Ease
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 text-balance">
            Built for Desktop &amp; Mobile
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Manage rooms, rent, Aadhaar KYC, and digital rent agreements from the Owner Web Dashboard or Mobile App — while tenants use their free app.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Owner Web Dashboard Frame */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-900 shadow-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                <Monitor className="h-3.5 w-3.5 text-brand-400" />
                app.pgease.com — Owner Dashboard
              </span>
            </div>
            <div className="aspect-[16/10] bg-slate-50">
              <ScreenshotImage
                src="/screenshots/owner-dashboard.png"
                alt="PG Ease Owner Web Dashboard showing rooms, bed occupancy, and rent collection"
                placeholderPath="/public/screenshots/owner-dashboard.png"
                placeholderTitle="Owner Web Dashboard"
              />
            </div>
          </div>

          {/* Mobile App Frames */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-[2rem] border-4 border-slate-900 bg-slate-900 shadow-xl overflow-hidden">
              <div className="py-2 px-3 bg-slate-900 text-center text-[11px] font-semibold text-slate-300 flex items-center justify-center gap-1">
                <Smartphone className="h-3 w-3 text-brand-400" />
                Owner App
              </div>
              <div className="aspect-[9/17] bg-slate-50">
                <ScreenshotImage
                  src="/screenshots/owner-mobile.png"
                  alt="PG Ease Owner Mobile App"
                  placeholderPath="/public/screenshots/owner-mobile.png"
                  placeholderTitle="Owner Mobile App"
                />
              </div>
            </div>

            <div className="rounded-[2rem] border-4 border-slate-900 bg-slate-900 shadow-xl overflow-hidden">
              <div className="py-2 px-3 bg-slate-900 text-center text-[11px] font-semibold text-slate-300 flex items-center justify-center gap-1">
                <Smartphone className="h-3 w-3 text-brand-400" />
                Tenant App
              </div>
              <div className="aspect-[9/17] bg-slate-50">
                <ScreenshotImage
                  src="/screenshots/tenant-mobile.png"
                  alt="PG Ease Tenant Mobile App (Free for Tenants)"
                  placeholderPath="/public/screenshots/tenant-mobile.png"
                  placeholderTitle="Tenant Mobile App"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
