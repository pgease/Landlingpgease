import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, Users, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';

type HubType = 'privacy' | 'refund' | 'terms';

const HUB_CONFIG: Record<
  HubType,
  {
    title: string;
    subtitle: string;
    ownersPath: string;
    tenantsPath: string;
    ownersDesc: string;
    tenantsDesc: string;
    noindex?: boolean;
  }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Choose the policy that applies to your PG Ease account.',
    ownersPath: '/privacy-policy/owners',
    tenantsPath: '/privacy-policy/tenants',
    ownersDesc: 'For PG Owners & Property Managers using PG Ease Manager.',
    tenantsDesc: 'For Tenants & PG Seekers using the PG Ease Tenant App.',
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    subtitle: 'Choose the refund policy that applies to your PG Ease account.',
    ownersPath: '/refund-policy/owners',
    tenantsPath: '/refund-policy/tenants',
    ownersDesc: 'Subscription fees, credit packs, and duplicate/failed charge refunds.',
    tenantsDesc: 'Rent payments to your PG Owner, cancellations, and security deposits.',
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Terms & Conditions are currently under legal review.',
    ownersPath: '/terms/owners',
    tenantsPath: '/terms/tenants',
    ownersDesc: 'Terms of Service for PG Owners & Property Managers.',
    tenantsDesc: 'Terms of Use for Tenants & PG Seekers.',
    noindex: true,
  },
};

export default function LegalHubPage({ type }: { type: HubType }) {
  const cfg = HUB_CONFIG[type];

  useEffect(() => {
    document.title = `${cfg.title} | PG Ease`;
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = cfg.noindex ? 'noindex, nofollow' : 'index, follow';
  }, [cfg]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#18212B] flex flex-col">
      <header className="bg-white border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src="/assets/logo.png" alt="PG Ease" className="h-8 w-auto" />
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#18212B]">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-14">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8F4F4] text-[#008080] text-xs font-bold uppercase tracking-wider mb-4">
          Legal
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#18212B] mb-2">{cfg.title}</h1>
        <p className="text-base text-slate-600 mb-8">{cfg.subtitle}</p>

        <div className="grid sm:grid-cols-2 gap-5">
          <Link
            to={cfg.ownersPath}
            className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#008080] hover:shadow-md transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-[#E8F4F4] text-[#008080] flex items-center justify-center mb-4">
              <Building2 className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#18212B] mb-1.5">For PG Owners</h2>
            <p className="text-sm text-slate-600 mb-4">{cfg.ownersDesc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#008080] group-hover:underline">
              Read Owner Policy <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            to={cfg.tenantsPath}
            className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#008080] hover:shadow-md transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-[#E8F4F4] text-[#008080] flex items-center justify-center mb-4">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#18212B] mb-1.5">For Tenants &amp; PG seekers</h2>
            <p className="text-sm text-slate-600 mb-4">{cfg.tenantsDesc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#008080] group-hover:underline">
              Read Tenant Policy <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
