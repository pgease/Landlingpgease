import { Mail, Instagram, Linkedin, Phone, MapPin, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUPPORT_PHONE_DISPLAY, supportWhatsAppUrl } from '../config/links';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={props.className}
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.284 1.48 4.961 1.482 5.485 0 9.948-4.461 9.951-9.94.001-2.653-1.02-5.148-2.877-7.005C16.868 1.833 14.379.81 11.722.81c-5.486 0-9.948 4.463-9.952 9.943-.001 1.902.501 3.753 1.456 5.375L2.2 22.2l6.108-1.603z" />
    <path d="M17.962 14.397c-.327-.164-1.936-.957-2.235-1.066-.299-.108-.517-.164-.735.164-.218.327-.844 1.066-1.035 1.284-.19.218-.38.245-.707.081-.327-.164-1.381-.508-2.63-1.622-.972-.867-1.628-1.938-1.819-2.265-.19-.327-.02-.504.143-.666.147-.146.327-.382.49-.573.163-.19.218-.327.327-.546.109-.218.055-.409-.027-.573-.082-.164-.735-1.771-1.007-2.428-.266-.641-.53-.553-.735-.563-.19-.01-.409-.012-.627-.012-.218 0-.572.082-.871.409-.3.327-1.145 1.118-1.145 2.727s1.173 3.164 1.336 3.382c.164.218 2.307 3.524 5.59 4.943.78.337 1.39.539 1.864.69.784.249 1.497.214 2.061.129.629-.094 1.936-.791 2.208-1.518.272-.727.272-1.353.19-1.48-.082-.127-.299-.218-.626-.382z" />
  </svg>
);

const socialLinks = [
  {
    icon: Instagram,
    href: 'https://instagram.com/pgease.in',
    label: 'Instagram',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/company/pg-ease-solutions/',
    label: 'LinkedIn',
  },
  {
    icon: WhatsAppIcon,
    href: supportWhatsAppUrl(),
    label: 'WhatsApp Us',
  },
];

const linkGroups: { title: string; links: { label: string; to?: string; href?: string; external?: boolean; highlight?: boolean }[] }[] = [
  {
    title: 'Explore PGs',
    links: [
      { label: 'Find Properties', to: '/find-properties' },
      { label: 'PGs in Noida', to: '/find-properties?city=Noida' },
      { label: 'PGs in Gurugram', to: '/find-properties?city=Gurgaon' },
      { label: 'PGs in Delhi', to: '/find-properties?city=Delhi' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Pricing', href: '/#pricing' },
      { label: 'Interactive Demo', to: '/demo' },
      { label: 'List Your Property', to: '/list-your-property', highlight: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Careers', to: '/careers' },
      { label: 'Blog', to: '/blog' },
      { label: 'Owner Login', href: 'https://app.pgease.com/', external: true },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Refund & Cancellation', to: '/refund-policy' },
      { label: 'Delete Account', to: '/delete-account' },
    ],
  },
];

export default function Footer() {
  const linkClass = (highlight?: boolean) =>
    highlight
      ? 'text-brand-400 hover:text-brand-300 font-medium transition-colors'
      : 'text-slate-400 hover:text-white transition-colors';

  return (
    <footer className="bg-slate-900 text-white pt-14 md:pt-16 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top: brand + link columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="PG Ease Home">
              <img
                src="/assets/pgease-full-brand-logo.png"
                alt="PG Ease"
                className="h-9 lg:h-10 w-auto"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              India&apos;s dedicated PG &amp; hostel management software, made only for PG and hostel owners.
            </p>
            <div className="flex gap-2.5 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-slate-800 hover:bg-[#008080] rounded-lg flex items-center justify-center text-slate-300 hover:text-white transition-all"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-semibold text-white text-sm mb-4">{group.title}</h3>
                <ul className="space-y-2.5 text-sm">
                  {group.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to} className={linkClass(l.highlight)}>
                          {l.label}
                        </Link>
                      ) : (
                        <a
                          href={l.href}
                          className={linkClass(l.highlight)}
                          {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact row — spans full width so both sides stay balanced */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-10">
          <div className="flex items-start gap-3 rounded-xl bg-slate-800/50 border border-slate-800 px-4 py-3">
            <MapPin className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">PG Ease Solutions</span>
              <br />
              4/173, G.F., Shri Radha City 167, Mathura, Uttar Pradesh – 281004
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-slate-800/50 border border-slate-800 px-4 py-3">
            <FileText className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">GSTIN</span>
              <br />
              09DNXPG0017E1Z1
            </p>
          </div>
          <a
            href="mailto:support@pgease.in"
            className="flex items-start gap-3 rounded-xl bg-slate-800/50 border border-slate-800 hover:border-brand-500/60 px-4 py-3 transition-colors"
          >
            <Mail className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">Email us</span>
              <br />
              support@pgease.in
            </p>
          </a>
          <a
            href={supportWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-xl bg-slate-800/50 border border-slate-800 hover:border-emerald-500/60 px-4 py-3 transition-colors"
          >
            <Phone className="h-4 w-4 mt-0.5 text-emerald-400 shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">Call / WhatsApp</span>
              <br />
              {SUPPORT_PHONE_DISPLAY}
            </p>
          </a>
        </div>
      </div>

      {/* Slim bottom bar */}
      <div className="border-t border-slate-800 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-slate-500 text-xs text-center">
          <p>&copy; {new Date().getFullYear()} PG Ease Solutions. All rights reserved.</p>
          <p>Built dedicatedly for Indian PG &amp; hostel owners.</p>
        </div>
      </div>
    </footer>
  );
}
