import {
  NotebookPen,
  FolderOpen,
  Receipt,
  MessagesSquare,
  X,
  Check,
} from 'lucide-react';

const rows = [
  {
    icon: NotebookPen,
    topic: 'Rent collection',
    before: 'Rent tracked in notebooks and spreadsheets. Follow-ups slip every month.',
    after: 'Automatic reminders and a live view of who has paid and who hasn’t.',
  },
  {
    icon: FolderOpen,
    topic: 'Tenant records',
    before: 'IDs, move-in dates and agreements scattered across chats and folders.',
    after: 'Every tenant’s profile, Aadhaar KYC and rent agreement in one place.',
  },
  {
    icon: Receipt,
    topic: 'Payments',
    before: 'Payment disputes with no receipts or history to refer to.',
    after: 'Instant digital receipts and a complete payment history per tenant.',
  },
  {
    icon: MessagesSquare,
    topic: 'Communication',
    before: 'Important notices lost in busy WhatsApp groups.',
    after: 'Notices and reminders sent to every tenant in a single tap.',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008080] mb-3">Why PG Ease</p>
          <h2 className="text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-slate-900 text-balance">
            Managing a PG shouldn&apos;t feel like a second job
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Notebooks, spreadsheets and WhatsApp groups were never built to run a PG. PG Ease replaces them with one
            dedicated system.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Without */}
          <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <X className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Without PG Ease</h3>
            </div>
            <ul className="divide-y divide-slate-100">
              {rows.map(({ icon: Icon, topic, before }) => (
                <li key={topic} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-slate-900">{topic}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{before}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* With */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#008080] to-[#005F5F] p-6 sm:p-8 text-white shadow-[0_20px_50px_-20px_rgba(0,128,128,0.6)]">
            <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="relative flex items-center gap-2.5 mb-6">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#008080]">
                <Check className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-50">With PG Ease</h3>
            </div>
            <ul className="relative divide-y divide-white/15">
              {rows.map(({ icon: Icon, topic, after }) => (
                <li key={topic} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold">{topic}</p>
                    <p className="mt-1 text-sm leading-relaxed text-teal-50/90">{after}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
