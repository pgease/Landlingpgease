import {
  Home,
  Users,
  IndianRupee,
  BedDouble,
  ShieldCheck,
  FileSignature,
  Bell,
  Smartphone,
  TrendingUp,
} from 'lucide-react';

/**
 * "Built for desktop and mobile" — coded phone mockups (restored from the original
 * MobileApp.tsx "Your PG in Your Pocket" section, commit 6fc80cf and earlier),
 * restyled for the current design. All content is illustrative sample data.
 */

type Tab = 'home' | 'tenants' | 'rent' | 'rooms';

function PhoneMockup({
  title,
  subtitle,
  active,
  children,
}: {
  title: string;
  subtitle: string;
  active: Tab;
  children: React.ReactNode;
}) {
  const tabs: { key: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'home', label: 'Home', icon: Home },
    { key: 'tenants', label: 'Tenants', icon: Users },
    { key: 'rent', label: 'Rent', icon: IndianRupee },
    { key: 'rooms', label: 'Rooms', icon: BedDouble },
  ];
  return (
    <div
      role="img"
      aria-label={`PG Ease app — ${title} screen (illustrative)`}
      className="w-[248px] shrink-0 rounded-[2.4rem] bg-gradient-to-b from-slate-800 to-slate-950 p-[7px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/10"
    >
      <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2rem] bg-slate-50">
        {/* Status bar + notch */}
        <div className="relative flex items-center justify-between bg-[#008080] px-5 pt-2.5 pb-1 text-white">
          <span className="text-[10px] font-semibold">9:41</span>
          <span className="absolute left-1/2 top-2 h-[18px] w-20 -translate-x-1/2 rounded-full bg-slate-950" />
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-3 rounded-sm bg-white/90" />
          </span>
        </div>
        {/* App header */}
        <div className="bg-[#008080] px-4 pb-4 pt-2 text-white">
          <p className="text-[10px] font-medium text-teal-100">Demo PG</p>
          <p className="text-[15px] font-semibold leading-tight">{title}</p>
          <p className="text-[10px] text-teal-100/90">{subtitle}</p>
        </div>
        {/* Screen body */}
        <div className="-mt-2 flex-1 overflow-hidden rounded-t-2xl bg-slate-50 px-3 pt-3">{children}</div>
        {/* Bottom nav */}
        <div className="grid grid-cols-4 border-t border-slate-200 bg-white px-1 pb-3 pt-2">
          {tabs.map(({ key, label, icon: Icon }) => (
            <div key={key} className={`flex flex-col items-center gap-0.5 ${key === active ? 'text-[#008080]' : 'text-slate-400'}`}>
              <Icon className="h-4 w-4" />
              <span className="text-[8.5px] font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const rentRows = [
  { room: 'Room 204', name: 'Amit K.', amount: '₹12,500', status: 'Received', tone: 'bg-emerald-50 text-emerald-700' },
  { room: 'Room 101', name: 'Priya S.', amount: '₹8,000', status: 'Due 5 Dec', tone: 'bg-amber-50 text-amber-700' },
  { room: 'Room 305', name: 'Rahul V.', amount: '₹9,500', status: 'Received', tone: 'bg-emerald-50 text-emerald-700' },
  { room: 'Room 102', name: 'Neha G.', amount: '₹7,500', status: 'Reminded', tone: 'bg-sky-50 text-sky-700' },
];

const tenants = [
  { name: 'Amit Kumar', room: 'Room 204 · Bed A' },
  { name: 'Priya Singh', room: 'Room 101 · Bed B' },
  { name: 'Rahul Verma', room: 'Room 305 · Bed A' },
  { name: 'Neha Gupta', room: 'Room 102 · Bed C' },
];

const rooms = [
  { room: '101', beds: 3, occupied: 3, type: 'Triple sharing' },
  { room: '102', beds: 4, occupied: 2, type: '4 sharing' },
  { room: '204', beds: 2, occupied: 2, type: 'Double sharing' },
  { room: '305', beds: 3, occupied: 1, type: 'Triple sharing' },
];

const highlights = [
  { icon: Smartphone, title: 'Manage tenants on the go', description: 'Add, view and update tenants from your phone.' },
  { icon: TrendingUp, title: 'See rent status instantly', description: 'Know who has paid and who hasn’t, at a glance.' },
  { icon: BedDouble, title: 'Track every bed', description: 'See exactly which beds are vacant, room by room.' },
];

export default function ProductScreenshots() {
  return (
    <section id="screenshots" className="relative py-20 md:py-28 scroll-mt-20 overflow-hidden bg-slate-950">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(0,128,128,0.30),transparent_70%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300 mb-3">Product</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-white text-balance">
            Your PG in your pocket
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-300">
            Rent, tenants and rooms on the PG Ease owner app, plus a full web dashboard for your desk. Tenants get
            their own app, free.
          </p>
        </div>

        {/* Phones: one per view on small screens (swipe), three in a row from md up */}
        <div className="-mx-4 sm:-mx-6 lg:mx-0 flex snap-x snap-mandatory overflow-x-auto lg:overflow-visible lg:snap-none lg:justify-center lg:gap-12 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Rent */}
          <div className="flex w-full shrink-0 snap-center flex-col items-center lg:w-auto">
            <PhoneMockup title="Rent" subtitle="November 2026" active="rent">
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <IndianRupee className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-900">Room 204 · ₹12,500 received</p>
                    <p className="text-[9.5px] text-slate-500">Receipt sent on WhatsApp</p>
                  </div>
                </div>
              </div>
              <p className="mt-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">This month</p>
              <div className="space-y-1.5">
                {rentRows.map((r) => (
                  <div key={r.room} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 ring-1 ring-slate-100">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-800">{r.name}</p>
                      <p className="text-[9.5px] text-slate-500">{r.room} · {r.amount}</p>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${r.tone}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </PhoneMockup>
            <p className="mt-4 text-sm font-medium text-slate-200">Rent &amp; reminders</p>
          </div>

          {/* Tenants */}
          <div className="flex w-full shrink-0 snap-center flex-col items-center lg:w-auto">
            <PhoneMockup title="Tenants" subtitle="Profiles, KYC & agreements" active="tenants">
              <div className="space-y-1.5">
                {tenants.map((t, i) => (
                  <div key={t.name} className="rounded-lg bg-white px-2.5 py-2 ring-1 ring-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[9px] font-bold text-[#008080]">
                        {t.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold text-slate-800">{t.name}</p>
                        <p className="text-[9.5px] text-slate-500">{t.room}</p>
                      </div>
                    </div>
                    <div className="mt-1.5 flex gap-1 pl-9">
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-50 px-1.5 py-0.5 text-[8.5px] font-semibold text-violet-700">
                        <ShieldCheck className="h-2.5 w-2.5" /> {i === 3 ? 'KYC pending' : 'KYC verified'}
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-sky-50 px-1.5 py-0.5 text-[8.5px] font-semibold text-sky-700">
                        <FileSignature className="h-2.5 w-2.5" /> {i === 3 ? 'To sign' : 'Signed'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </PhoneMockup>
            <p className="mt-4 text-sm font-medium text-slate-200">Tenants &amp; Aadhaar KYC</p>
          </div>

          {/* Rooms */}
          <div className="flex w-full shrink-0 snap-center flex-col items-center lg:w-auto">
            <PhoneMockup title="Rooms & beds" subtitle="Live bed availability" active="rooms">
              <div className="space-y-1.5">
                {rooms.map((r) => (
                  <div key={r.room} className="rounded-lg bg-white p-2.5 ring-1 ring-slate-100">
                    <div className="mb-1.5 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-800">Room {r.room}</p>
                        <p className="text-[9.5px] text-slate-500">{r.type}</p>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                          r.occupied === r.beds ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {r.occupied === r.beds ? 'Full' : `${r.beds - r.occupied} vacant`}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: r.beds }).map((_, j) => (
                        <span key={j} className={`h-2 flex-1 rounded-sm ${j < r.occupied ? 'bg-[#008080]' : 'bg-slate-200'}`} />
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-2 text-[9.5px] font-medium text-amber-800">
                  <Bell className="h-3 w-3" /> Room 102 · move-out on 15 Dec
                </div>
              </div>
            </PhoneMockup>
            <p className="mt-4 text-sm font-medium text-slate-200">Rooms &amp; beds</p>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-slate-400 lg:hidden">Swipe to see more →</p>

        {/* Highlights (from the original section) */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3 max-w-4xl mx-auto">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div key={title} className="text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                <Icon className="h-5 w-5 text-teal-300" />
              </div>
              <h3 className="text-[15px] font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-slate-400">{description}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-slate-500">Screens shown with sample data for illustration.</p>
      </div>
    </section>
  );
}
