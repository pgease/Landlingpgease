import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Who is PG Ease built for?',
    answer: 'PG Ease is built dedicatedly for PG and hostel owners — not for rentals, apartments, hotels or guest houses. It covers rent collection, tenant onboarding, Aadhaar verification (KYC), digital rent agreements, rooms and bed occupancy, expenses and complaints.',
  },
  {
    question: 'How do I manage PG rent digitally?',
    answer: 'Collect rent by UPI, send automatic WhatsApp reminders, track dues on your dashboard and generate receipts instantly. Every payment is recorded in one place, so there is no need for spreadsheets or notebooks.',
  },
  {
    question: 'Is PG Ease suitable for small PG owners?',
    answer: 'Yes. PG Ease is priced per bed, so you only pay for the beds you manage, with monthly or yearly billing. Collect rent through direct UPI or an online payment gateway. GST at 18% is extra.',
  },
  {
    question: 'What does PG Ease automate?',
    answer: 'Rent reminders on WhatsApp, rent receipts, late-fee calculation, complaint assignment to staff and monthly reports. Your dashboard shows occupancy and dues at a glance, so there is less manual work and fewer errors.',
  },
  {
    question: 'Is PG Ease free for tenants?',
    answer: 'Yes. Tenants never pay PG Ease. They get a dedicated app to view dues, download payment receipts, complete Aadhaar verification (KYC), sign digital rent agreements, and raise complaints.',
  },
  {
    question: 'What is included in the yearly plan?',
    answer: 'The yearly plan includes 2 months free, priority support and a dedicated account manager.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008080] mb-3">FAQ</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-slate-900">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-100/50 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-teal-600 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-0">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
