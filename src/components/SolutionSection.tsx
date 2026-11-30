import {
  IndianRupee,
  Users,
  ShieldCheck,
  FileSignature,
  BedDouble,
  Receipt,
  MessageSquareWarning,
  Smartphone,
} from 'lucide-react';

const features = [
  {
    icon: IndianRupee,
    title: 'Rent collection & automatic reminders',
    description: 'Track monthly dues, collect UPI/manual payments, and send automated WhatsApp rent reminders.',
    iconClass: 'bg-teal-100 text-teal-700',
    hoverClass: 'hover:border-teal-300 hover:bg-teal-50/40',
  },
  {
    icon: Users,
    title: 'Tenant management & digital onboarding',
    description: 'Maintain complete resident profiles, move-in/move-out dates, and emergency contacts in one place.',
    iconClass: 'bg-orange-100 text-orange-700',
    hoverClass: 'hover:border-orange-300 hover:bg-orange-50/40',
  },
  {
    icon: ShieldCheck,
    title: 'Aadhaar verification (KYC)',
    description: 'Verify resident identity digitally via DigiLocker Aadhaar KYC directly from your dashboard.',
    iconClass: 'bg-purple-100 text-purple-700',
    hoverClass: 'hover:border-purple-300 hover:bg-purple-50/40',
  },
  {
    icon: FileSignature,
    title: 'Digital rent agreement',
    description: 'Generate PG Leave & Licence agreements and complete paperless Aadhaar eSign.',
    iconClass: 'bg-blue-100 text-blue-700',
    hoverClass: 'hover:border-blue-300 hover:bg-blue-50/40',
  },
  {
    icon: BedDouble,
    title: 'Rooms & bed occupancy',
    description: 'Live bed-level availability across floors and sharing types so you never double-book a bed.',
    iconClass: 'bg-emerald-100 text-emerald-700',
    hoverClass: 'hover:border-emerald-300 hover:bg-emerald-50/40',
  },
  {
    icon: Receipt,
    title: 'Expenses & reports',
    description: 'Log property expenses, track collections vs dues, and export clean monthly reports.',
    iconClass: 'bg-pink-100 text-pink-700',
    hoverClass: 'hover:border-pink-300 hover:bg-pink-50/40',
  },
  {
    icon: MessageSquareWarning,
    title: 'Complaints & notices',
    description: 'Let tenants raise maintenance tickets and stay updated with broadcast PG notices.',
    iconClass: 'bg-amber-100 text-amber-700',
    hoverClass: 'hover:border-amber-300 hover:bg-amber-50/40',
  },
  {
    icon: Smartphone,
    title: 'Tenant app (free for tenants)',
    description: 'Tenants never pay PG Ease — they get dues, payment receipts, KYC, and complaints in one app.',
    iconClass: 'bg-indigo-100 text-indigo-700',
    hoverClass: 'hover:border-indigo-300 hover:bg-indigo-50/40',
  },
];

export default function SolutionSection() {
  return (
    <section
      id="features"
      className="relative py-16 md:py-24 bg-white scroll-mt-20 overflow-hidden"
    >
      {/* Soft dotted grid + gradient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-12 right-0 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
          <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
            <p className="text-[#008080] font-semibold text-sm uppercase tracking-wider mb-2">
              Core Features
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 text-balance">
              Everything a PG &amp; Hostel Owner Needs
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Run your PG business like a business, not a headache — with one system built dedicatedly for PGs &amp; hostels.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0 rounded-2xl bg-teal-50/60 border border-teal-100 px-4 py-2.5">
            <img
              src="/mascot/ease-buddy-thumbsup.jpg"
              alt="Ease Buddy giving a thumbs up"
              loading="lazy"
              className="w-20 h-20 object-contain mix-blend-multiply"
            />
            <div className="text-xs font-semibold text-slate-700 max-w-[160px]">
              8 core tools built specifically for PGs &amp; hostels.
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={index}
                className={`bg-white/95 rounded-2xl p-6 border border-slate-200/80 ${item.hoverClass} transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className={`rounded-full w-11 h-11 flex items-center justify-center mb-4 ${item.iconClass}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
