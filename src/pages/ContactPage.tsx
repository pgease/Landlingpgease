import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Footer from '../components/Footer';
import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_TEL } from '../config/links';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us | PG Ease';
  }, []);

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
          Contact &amp; Grievance
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#18212B] mb-3">Contact PG Ease</h1>
        <p className="text-base text-slate-600 mb-8">
          Official business, support, and grievance contact details for PG Ease.
        </p>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <Building2 className="h-5 w-5 text-[#008080] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Legal Entity</p>
              <p className="text-base font-semibold text-[#18212B]">
                PG EASE SOLUTIONS, a sole proprietorship concern of Mr. Kavyansh Gupta
              </p>
              <p className="text-sm text-slate-600">GSTIN: 09DNXPG0017E1Z1</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-[#008080] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Registered Office</p>
              <p className="text-base text-[#18212B]">
                4/173, G.F., Shri Radha City 167, Mathura, Uttar Pradesh – 281004
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-[#008080] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</p>
              <a href="mailto:support@pgease.in" className="text-base font-semibold text-[#008080] hover:underline">
                support@pgease.in
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-[#008080] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone / WhatsApp</p>
              <a href={SUPPORT_PHONE_TEL} className="text-base font-semibold text-[#008080] hover:underline">
                {SUPPORT_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-[#008080] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Working Hours</p>
              <p className="text-base text-[#18212B]">Monday–Saturday, 10:00 AM – 6:00 PM IST</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
