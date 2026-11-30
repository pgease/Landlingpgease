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
    description: 'Track monthly dues, record UPI and cash payments, and send automatic WhatsApp reminders.',
    iconClass: 'bg-teal-100 text-teal-700',
    hoverClass: 'hover:ring-teal-300 hover:bg-teal-50/40',
  },
  {
    icon: Users,
    title: 'Tenant management & digital onboarding',
    description: 'Complete tenant profiles, move-in and move-out dates, and emergency contacts in one place.',
    iconClass: 'bg-orange-100 text-orange-700',
    hoverClass: 'hover:ring-orange-300 hover:bg-orange-50/40',
  },
  {
    icon: ShieldCheck,
    title: 'Aadhaar verification (KYC)',
    description: 'Verify tenant identity through DigiLocker Aadhaar KYC, right from your dashboard.',
    iconClass: 'bg-purple-100 text-purple-700',
    hoverClass: 'hover:ring-purple-300 hover:bg-purple-50/40',
  },
  {
    icon: FileSignature,
    title: 'Digital rent agreement',
    description: 'Generate leave and licence agreements and sign them with Aadhaar eSign — no paperwork.',
    iconClass: 'bg-blue-100 text-blue-700',
    hoverClass: 'hover:ring-blue-300 hover:bg-blue-50/40',
  },
  {
    icon: BedDouble,
    title: 'Rooms & bed occupancy',
    description: 'Bed-level availability across floors and sharing types, so a bed is never double-booked.',
    iconClass: 'bg-emerald-100 text-emerald-700',
    hoverClass: 'hover:ring-emerald-300 hover:bg-emerald-50/40',
  },
  {
    icon: Receipt,
    title: 'Expenses & reports',
    description: 'Log expenses, compare collections against dues, and export monthly reports.',
    iconClass: 'bg-pink-100 text-pink-700',
    hoverClass: 'hover:ring-pink-300 hover:bg-pink-50/40',
  },
  {
    icon: MessageSquareWarning,
    title: 'Complaints & notices',
    description: 'Tenants raise maintenance requests; you broadcast notices to the whole PG.',
    iconClass: 'bg-amber-100 text-amber-700',
    hoverClass: 'hover:ring-amber-300 hover:bg-amber-50/40',
  },
  {
    icon: Smartphone,
    title: 'Tenant app, free for tenants',
    description: 'Tenants never pay PG Ease. They view dues, download receipts, complete KYC and raise requests.',
    iconClass: 'bg-indigo-100 text-indigo-700',
    hoverClass: 'hover:ring-indigo-300 hover:bg-indigo-50/40',
  },
];

export default function SolutionSection() {
  return (
    <section id="features" className="relative py-20 md:py-28 bg-white scroll-mt-20 overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 right-0 w-[480px] h-[480px] bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008080] mb-3">Features</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-slate-900 text-balance">
            Everything you need to run a PG or hostel
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Eight essential tools, built dedicatedly for PGs and hostels.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`group rounded-2xl bg-white p-6 ring-1 ring-slate-200 ${item.hoverClass} transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(15,23,42,0.18)]`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl mb-5 ${item.iconClass}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-[15px] font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
