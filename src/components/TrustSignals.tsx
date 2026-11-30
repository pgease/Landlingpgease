import { Building2, ShieldCheck, Smartphone } from 'lucide-react';

const pillars = [
  {
    icon: Building2,
    value: 'PG & Hostel Specific',
    label: 'Built Only for PGs & Hostels',
    description: 'Designed around beds, rooms, rent cycles, and notice periods — not generic apartments.',
  },
  {
    icon: ShieldCheck,
    value: 'Aadhaar KYC & eSign',
    label: 'Paperless Onboarding',
    description: 'Verify tenants via DigiLocker Aadhaar KYC and sign digital rent agreements.',
  },
  {
    icon: Smartphone,
    value: 'Free for Tenants',
    label: 'Dedicated Tenant App',
    description: 'Tenants never pay PG Ease — they get receipts, dues, and complaints in one app.',
  },
];

export default function TrustSignals() {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-slate-100" aria-label="Platform highlights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-3">
                  <Icon className="h-6 w-6 text-brand-600" />
                </div>
                <p className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {item.value}
                </p>
                <p className="text-base font-semibold text-slate-700 mt-1">
                  {item.label}
                </p>
                <p className="text-sm text-slate-500 mt-0.5 max-w-xs">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
