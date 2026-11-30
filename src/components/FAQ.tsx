import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Who is PG Ease built for?',
    answer: 'PG Ease is built exclusively for PG and hostel owners — not for rentals, apartments, hotels or guest houses. It covers rent collection, tenant onboarding, Aadhaar verification (KYC), digital rent agreements, rooms & bed occupancy, expenses, and complaints.',
  },
  {
    question: 'How to manage PG rent digitally?',
    answer: 'With PG Ease you can manage PG rent digitally by collecting payments via UPI, sending WhatsApp rent reminders, tracking dues in the dashboard and auto-generating rent receipts. No more Excel or cash—everything is recorded and visible in one place.',
  },
  {
    question: 'Is PG Ease suitable for small PG owners?',
    answer: 'Yes. PG Ease Pro is transparently priced per bed with flexible monthly and yearly billing options. You can collect rent via manual UPI (zero transaction fees) or an automated payment gateway. GST is 18% extra.',
  },
  {
    question: 'How does PG Ease help automate PG operations?',
    answer: 'PG Ease automates rent collection (UPI), rent reminders (WhatsApp), late fee calculation, rent receipts, complaint assignment to staff, and reporting. You get a real-time dashboard for occupancy and dues, reducing manual work and errors.',
  },
  {
    question: 'Is PG Ease free for tenants?',
    answer: 'Yes. Tenants never pay PG Ease. They get a dedicated app to view dues, download payment receipts, complete Aadhaar verification (KYC), sign digital rent agreements, and raise complaints.',
  },
  {
    question: 'What is included in the yearly plan?',
    answer: 'With the yearly plan, you get 2 months free, priority customer support, and a dedicated account manager.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Common questions about PG Ease and PG management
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
