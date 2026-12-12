import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { supportWhatsAppUrl } from '../config/links';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Video,
  WifiOff,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CALCOM_LINK = (import.meta.env.VITE_CALCOM_LINK || 'pg-ease').replace(/^\/+|\/+$/g, '');
const CALCOM_NAMESPACE = 'pgease-demo';

declare global {
  interface Window {
    Cal?: any;
  }
}

export default function BookDemoPage() {
  const [searchParams] = useSearchParams();
  const embedContainerRef = useRef<HTMLDivElement | null>(null);
  const [embedStatus, setEmbedStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');

  const prefill = useMemo(
    () => ({
      name: searchParams.get('name')?.trim() || '',
      phone: searchParams.get('phone')?.replace(/\D/g, '').slice(-10) || '',
      pgName: searchParams.get('pg')?.trim() || '',
      city: searchParams.get('city')?.trim() || '',
    }),
    [searchParams],
  );

  const directCalUrl = useMemo(() => {
    const qs = new URLSearchParams();
    qs.set('timeZone', 'Asia/Kolkata');
    if (prefill.name) qs.set('name', prefill.name);
    if (prefill.phone) qs.set('whatsapp', prefill.phone);
    if (prefill.pgName) qs.set('pgName', prefill.pgName);
    if (prefill.city) qs.set('city', prefill.city);
    return `https://cal.com/${CALCOM_LINK}?${qs.toString()}`;
  }, [prefill]);

  const fallbackWhatsAppUrl = useMemo(() => {
    const parts = [
      'Hello PG Ease Team! I would like to book a FREE demo.',
      prefill.name ? `Name: ${prefill.name}` : '',
      prefill.phone ? `Phone: ${prefill.phone}` : '',
      prefill.pgName ? `PG Name: ${prefill.pgName}` : '',
      prefill.city ? `City: ${prefill.city}` : '',
    ].filter(Boolean);
    return supportWhatsAppUrl(parts.join('\n'));
  }, [prefill]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setEmbedStatus('fallback');
      return;
    }

    let cancelled = false;

    const mountCalInline = () => {
      if (cancelled || !embedContainerRef.current) return;
      try {
        (function (C: any, A: string, L: string) {
          const p = function (a: any, ar: any) {
            a.q.push(ar);
          };
          const d = C.document;
          C.Cal =
            C.Cal ||
            function () {
              const cal = C.Cal;
              // eslint-disable-next-line prefer-rest-params
              const ar = arguments;
              if (!cal.loaded) {
                cal.ns = {};
                cal.q = cal.q || [];
                const script = d.createElement('script');
                script.src = A;
                script.async = true;
                script.onerror = () => {
                  if (!cancelled) setEmbedStatus('fallback');
                };
                d.head.appendChild(script);
                cal.loaded = true;
              }
              if (ar[0] === L) {
                const api: any = function () {
                  // eslint-disable-next-line prefer-rest-params
                  p(api, arguments);
                };
                const namespace = ar[1];
                api.q = api.q || [];
                if (typeof namespace === 'string') {
                  cal.ns[namespace] = cal.ns[namespace] || api;
                  p(cal.ns[namespace], ar);
                  p(cal, ['initNamespace', namespace]);
                } else {
                  p(cal, ar);
                }
                return;
              }
              p(cal, ar);
            };
        })(window, 'https://app.cal.com/embed/embed.js', 'init');

        window.Cal('init', CALCOM_NAMESPACE, { origin: 'https://cal.com' });
        const ns = window.Cal.ns[CALCOM_NAMESPACE] || window.Cal;

        ns('inline', {
          elementOrSelector: embedContainerRef.current,
          calLink: CALCOM_LINK,
          layout: 'month_view',
          config: {
            layout: 'month_view',
            theme: 'light',
            timeZone: 'Asia/Kolkata',
            ...(prefill.name ? { name: prefill.name } : {}),
            ...(prefill.phone
              ? {
                  whatsapp: prefill.phone,
                  attendeePhoneNumber: `+91${prefill.phone}`,
                }
              : {}),
            ...(prefill.pgName ? { pgName: prefill.pgName } : {}),
            ...(prefill.city ? { city: prefill.city } : {}),
          },
        });

        ns('ui', {
          theme: 'light',
          styles: { branding: { brandColor: '#008080' } },
          hideEventTypeDetails: false,
          layout: 'month_view',
        });

        ns('on', {
          action: '__iframeReady',
          callback: () => {
            if (!cancelled) setEmbedStatus('ready');
          },
        });
      } catch {
        if (!cancelled) setEmbedStatus('fallback');
      }
    };

    mountCalInline();

    const fallbackTimer = window.setTimeout(() => {
      if (cancelled) return;
      const hasIframe = Boolean(embedContainerRef.current?.querySelector('iframe'));
      setEmbedStatus(hasIframe ? 'ready' : 'fallback');
    }, 5500);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [prefill]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Intro Panel (Top on phone, Left on desktop) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200 px-3.5 py-1.5 text-xs font-semibold text-[#008080]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Free Live Walkthrough</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Book a free demo of PG Ease
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Pick a convenient slot with our PG onboarding specialist. All slots are shown in{' '}
                <strong className="text-slate-800">IST (India Standard Time)</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700 pb-3 border-b border-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#008080]" />
                  20–30 min session
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Video className="h-4 w-4 text-[#008080]" />
                  Google Meet or Phone
                </span>
              </div>

              <h2 className="text-sm font-bold text-slate-900">What you&apos;ll see in this demo</h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#008080] shrink-0 mt-0.5" />
                  <span>
                    Setting up rooms, beds &amp; automated monthly rent dues with zero spreadsheet work.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#008080] shrink-0 mt-0.5" />
                  <span>
                    Instant tenant onboarding with DigiLocker Aadhaar e-KYC, e-Sign &amp; WhatsApp reminders.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#008080] shrink-0 mt-0.5" />
                  <span>
                    Direct bank settlements, payment approvals &amp; ₹29/bed/month transparent pricing.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900">Prefer quick chat instead?</p>
                <p className="text-[11.5px] text-slate-500">
                  Message our onboarding team directly on WhatsApp.
                </p>
              </div>
              <a
                href={fallbackWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right / Bottom Cal.com Inline Scheduler */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden min-h-[540px] flex flex-col">
              <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Calendar className="h-4 w-4 text-[#008080]" />
                  <span>Select Date &amp; Time (IST)</span>
                </div>
                <a
                  href={directCalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#008080] hover:underline"
                >
                  <span>Open in new tab</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {embedStatus === 'loading' && (
                <div className="px-6 pt-8 pb-2 space-y-3 animate-pulse">
                  <div className="h-6 w-48 rounded-lg bg-slate-200" />
                  <div className="h-64 rounded-xl bg-slate-100" />
                </div>
              )}

              {embedStatus === 'fallback' ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <WifiOff className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 max-w-md">
                    <h3 className="text-base font-bold text-slate-900">
                      Unable to load the inline calendar here
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Your browser or network may be blocking third-party embeds. You can open the
                      Cal.com booking page directly or confirm a slot with us on WhatsApp.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <a
                      href={directCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#008080] hover:bg-[#006B6B] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Open Cal.com Scheduler</span>
                    </a>
                    <a
                      href={fallbackWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-800 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" />
                      <span>Book via WhatsApp</span>
                    </a>
                  </div>
                  <Link to="/" className="text-xs text-slate-500 hover:underline pt-2">
                    ← Back to home
                  </Link>
                </div>
              ) : (
                <div
                  ref={embedContainerRef}
                  id="pgease-cal-inline"
                  className="w-full flex-1 min-h-[500px] overflow-auto"
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
