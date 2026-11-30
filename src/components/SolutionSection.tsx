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
  },
  {
    icon: Users,
    title: 'Tenant management & digital onboarding',
    description: 'Maintain complete resident profiles, move-in/move-out dates, and emergency contacts in one place.',
  },
  {
    icon: ShieldCheck,
    title: 'Aadhaar verification (KYC)',
    description: 'Verify resident identity digitally via DigiLocker Aadhaar KYC directly from your dashboard.',
  },
  {
    icon: FileSignature,
    title: 'Digital rent agreement',
    description: 'Generate PG Leave & Licence agreements and complete paperless Aadhaar eSign.',
  },
  {
    icon: BedDouble,
    title: 'Rooms & bed occupancy',
    description: 'Live bed-level availability across floors and sharing types so you never double-book a bed.',
  },
  {
    icon: Receipt,
    title: 'Expenses & reports',
    description: 'Log property expenses, track collections vs dues, and export clean monthly reports.',
  },
  {
    icon: MessageSquareWarning,
    title: 'Complaints & notices',
    description: 'Let tenants raise maintenance tickets and stay updated with broadcast PG notices.',
  },
  {
    icon: Smartphone,
    title: 'Tenant app (free for tenants)',
    description: 'Tenants never pay PG Ease — they get dues, payment receipts, KYC, and complaints in one app.',
  },
];

export default function SolutionSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Core Features
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 text-balance">
            Everything a PG &amp; Hostel Owner Needs
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Run your PG business like a business, not a headache — all in one dedicated system.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={index}
                className="bg-slate-50/70 rounded-2xl p-6 border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all group"
              >
                <div className="bg-brand-100 rounded-xl w-11 h-11 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-brand-700" />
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
