import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import Footer from '../components/Footer';

export default function DeleteAccountPage() {
  useEffect(() => {
    document.title = 'Delete Account | PG Ease';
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

      <main className="flex-1 max-w-[760px] w-full mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F4F4] text-[#008080] text-xs font-bold uppercase tracking-wider mb-4">
            <Trash2 className="h-3.5 w-3.5" />
            Account Deletion
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#18212B] mb-3">Delete Your PG Ease Account</h1>
          <p className="text-base text-slate-600">
            This page explains how PG Owners and Tenants can request deletion of their PG Ease account and associated personal data.
          </p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#18212B]">Option 1: In-App Deletion</h2>
          <p className="text-base text-slate-700">
            Open the PG Ease Owner or Tenant app and go to <strong>Menu → Profile → Delete account</strong> to submit a deletion request directly from your signed-in account.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#18212B]">Option 2: Email Request</h2>
          <p className="text-base text-slate-700">
            Write to{' '}
            <a href="mailto:support@pgease.in" className="font-semibold text-[#008080] hover:underline">
              support@pgease.in
            </a>{' '}
            from your registered email address or include your registered mobile number, and our team will verify and process your deletion request.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#18212B]">Data Retention &amp; Legal Records</h2>
          <p className="text-base text-slate-700">
            Personal data shall be retained only for as long as necessary to fulfill the purposes outlined in our Privacy Policies, including providing platform services, maintaining transactional records, and complying with statutory obligations. Account data is generally retained for the duration of active use of the platform. Transactional, billing, and tax-related records may be retained for up to eight (8) years in accordance with applicable Indian accounting and taxation laws. KYC and verification logs may be retained as required under applicable regulatory norms.
          </p>
          <p className="text-base text-slate-700">
            Upon termination of your account or upon request, we shall delete or anonymize personal data unless retention is required by law or for legitimate legal defense.
          </p>
          <div className="pt-2 flex flex-wrap gap-3 text-sm font-semibold">
            <Link to="/privacy-policy/owners" className="text-[#008080] hover:underline">
              Owner Privacy Policy →
            </Link>
            <Link to="/privacy-policy/tenants" className="text-[#008080] hover:underline">
              Tenant Privacy Policy →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
