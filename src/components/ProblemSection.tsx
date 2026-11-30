import { AlarmClock, FileWarning, CircleDollarSign, MessageSquareOff, CheckCircle2 } from 'lucide-react';

const problems = [
  {
    icon: AlarmClock,
    emoji: '😰',
    title: 'Manual rent tracking',
    problem: 'Chasing rent in Excel & notebooks leads to missed follow-ups every month.',
    solution: 'Auto rent reminders & live dues',
    border: 'border-rose-200/80 hover:border-rose-300',
    badge: 'bg-rose-50 text-rose-700',
    iconBg: 'bg-rose-100 text-rose-600',
  },
  {
    icon: FileWarning,
    emoji: '📂',
    title: 'Tenant record chaos',
    problem: 'IDs, move-in dates, and agreements scattered across chats and folders.',
    solution: 'All tenants, KYC & agreements in one place',
    border: 'border-orange-200/80 hover:border-orange-300',
    badge: 'bg-orange-50 text-orange-700',
    iconBg: 'bg-orange-100 text-orange-600',
  },
  {
    icon: CircleDollarSign,
    emoji: '💸',
    title: 'Payment confusion',
    problem: '"Did they pay?" arguments with zero proof or receipt history.',
    solution: 'Instant receipts & clear payment history',
    border: 'border-amber-200/80 hover:border-amber-300',
    badge: 'bg-amber-50 text-amber-700',
    iconBg: 'bg-amber-100 text-amber-600',
  },
  {
    icon: MessageSquareOff,
    emoji: '🔕',
    title: 'Communication issues',
    problem: 'Important PG notices and updates buried in noisy WhatsApp groups.',
    solution: 'Notices & WhatsApp reminders in one tap',
    border: 'border-indigo-200/80 hover:border-indigo-300',
    badge: 'bg-indigo-50 text-indigo-700',
    iconBg: 'bg-indigo-100 text-indigo-600',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#008080] font-semibold text-sm uppercase tracking-wider mb-2">
            Why PG Ease
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 text-balance">
            Managing a PG Shouldn&apos;t Feel Like a Second Job
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Replace daily operational stress with one dedicated PG &amp; hostel system.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={index}
                className={`bg-white rounded-2xl p-6 shadow-sm border ${item.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`rounded-xl w-11 h-11 flex items-center justify-center ${item.iconBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${item.badge}`}>
                      <span>{item.emoji}</span>
                      <span>Problem</span>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.problem}</p>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 px-3 py-2.5 text-xs font-semibold text-emerald-800 flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-bold">With PG Ease:</strong> {item.solution}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
