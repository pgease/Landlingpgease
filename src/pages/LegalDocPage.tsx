import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import Footer from '../components/Footer';

import privacyOwnersMd from '../../content/legal/privacy-owners.md?raw';
import privacyTenantsMd from '../../content/legal/privacy-tenants.md?raw';
import refundOwnersMd from '../../content/legal/refund-owners.md?raw';
import refundTenantsMd from '../../content/legal/refund-tenants.md?raw';
import termsOwnersMd from '../../content/legal/terms-owners.md?raw';
import termsTenantsMd from '../../content/legal/terms-tenants.md?raw';

export const EFFECTIVE_DATE = '17 December 2026';

export type LegalDocKey =
  | 'privacy-owners'
  | 'privacy-tenants'
  | 'refund-owners'
  | 'refund-tenants'
  | 'terms-owners'
  | 'terms-tenants';

interface DocMeta {
  title: string;
  audience: 'For PG Owners' | 'For Tenants';
  audienceKey: 'owners' | 'tenants';
  canonicalPath: string;
  otherVersionPath: string;
  otherVersionLabel: string;
  description: string;
  markdown: string;
  noindex?: boolean;
}

const DOCS: Record<LegalDocKey, DocMeta> = {
  'privacy-owners': {
    title: 'Privacy Policy',
    audience: 'For PG Owners',
    audienceKey: 'owners',
    canonicalPath: '/privacy-policy/owners',
    otherVersionPath: '/privacy-policy/tenants',
    otherVersionLabel: 'Tenant version →',
    description: 'PG Ease Privacy Policy for PG Owners & Property Managers.',
    markdown: privacyOwnersMd,
  },
  'privacy-tenants': {
    title: 'Privacy Policy',
    audience: 'For Tenants',
    audienceKey: 'tenants',
    canonicalPath: '/privacy-policy/tenants',
    otherVersionPath: '/privacy-policy/owners',
    otherVersionLabel: 'Owner version →',
    description: 'PG Ease Privacy Policy for Tenants & PG Seekers.',
    markdown: privacyTenantsMd,
  },
  'refund-owners': {
    title: 'Refund & Cancellation Policy',
    audience: 'For PG Owners',
    audienceKey: 'owners',
    canonicalPath: '/refund-policy/owners',
    otherVersionPath: '/refund-policy/tenants',
    otherVersionLabel: 'Tenant version →',
    description: 'PG Ease Refund & Cancellation Policy for PG Owners.',
    markdown: refundOwnersMd,
  },
  'refund-tenants': {
    title: 'Refund & Cancellation Policy',
    audience: 'For Tenants',
    audienceKey: 'tenants',
    canonicalPath: '/refund-policy/tenants',
    otherVersionPath: '/refund-policy/owners',
    otherVersionLabel: 'Owner version →',
    description: 'PG Ease Refund & Cancellation Policy for Tenants.',
    markdown: refundTenantsMd,
  },
  'terms-owners': {
    title: 'Terms of Service',
    audience: 'For PG Owners',
    audienceKey: 'owners',
    canonicalPath: '/terms/owners',
    otherVersionPath: '/terms/tenants',
    otherVersionLabel: 'Tenant version →',
    description: 'PG Ease Terms of Service for PG Owners.',
    markdown: termsOwnersMd,
  },
  'terms-tenants': {
    title: 'Terms of Service',
    audience: 'For Tenants',
    audienceKey: 'tenants',
    canonicalPath: '/terms/tenants',
    otherVersionPath: '/terms/owners',
    otherVersionLabel: 'Owner version →',
    description: 'PG Ease Terms of Service for Tenants.',
    markdown: termsTenantsMd,
  },
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

type Block =
  | { type: 'h1' | 'h2' | 'h3'; text: string; id: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

function parseMarkdown(md: string): Block[] {
  const lines = md.split(/\r?\n/);
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      blocks.push({ type: 'h3', text, id: slugify(text) });
      i++;
    } else if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      blocks.push({ type: 'h2', text, id: slugify(text) });
      i++;
    } else if (line.startsWith('# ')) {
      const text = line.slice(2).trim();
      blocks.push({ type: 'h1', text, id: slugify(text) });
      i++;
    } else if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: 'ul', items });
    } else if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const parseRow = (r: string) =>
        r
          .slice(1, r.endsWith('|') ? -1 : undefined)
          .split('|')
          .map((c) => c.trim());
      if (tableLines.length >= 2) {
        const headers = parseRow(tableLines[0]);
        const rows = tableLines.slice(2).map(parseRow);
        blocks.push({ type: 'table', headers, rows });
      }
    } else {
      const paraLines: string[] = [line];
      i++;
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith('#') &&
        !lines[i].trim().startsWith('- ') &&
        !lines[i].trim().startsWith('|')
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      blocks.push({ type: 'p', text: paraLines.join(' ') });
    }
  }
  return blocks;
}

export default function LegalDocPage({ docKey }: { docKey: LegalDocKey }) {
  const meta = DOCS[docKey];
  const blocks = useMemo(
    () => parseMarkdown(meta.markdown.replace(/^Effective date:.*\r?\n+/, '')),
    [meta.markdown],
  );
  const toc = useMemo(
    () => blocks.filter((b): b is { type: 'h1' | 'h2' | 'h3'; text: string; id: string } => b.type === 'h1' || b.type === 'h2'),
    [blocks],
  );

  useEffect(() => {
    document.title = `${meta.title} (${meta.audience}) | PG Ease`;
    const canonicalUrl = `https://pgease.com${meta.canonicalPath}`;

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    let desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!desc) {
      desc = document.createElement('meta');
      desc.name = 'description';
      document.head.appendChild(desc);
    }
    desc.content = meta.description;

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = meta.noindex ? 'noindex, nofollow' : 'index, follow';
  }, [meta]);

  const sameAudienceLinks =
    meta.audienceKey === 'owners'
      ? [
          { label: 'Privacy Policy (Owners)', to: '/privacy-policy/owners' },
          { label: 'Refund & Cancellation (Owners)', to: '/refund-policy/owners' },
          { label: 'Contact', to: '/contact' },
        ]
      : [
          { label: 'Privacy Policy (Tenants)', to: '/privacy-policy/tenants' },
          { label: 'Refund & Cancellation (Tenants)', to: '/refund-policy/tenants' },
          { label: 'Contact', to: '/contact' },
        ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#18212B] antialiased font-sans">
      <header className="bg-white border-b border-slate-200/70 sticky top-0 z-40 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-[#008080]">
            <img src="/assets/logo.png" alt="PG Ease" className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link to={meta.otherVersionPath} className="font-semibold text-[#008080] hover:text-[#006B6B]">
              {meta.otherVersionLabel}
            </Link>
            <Link to="/" className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#18212B]">
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14 flex flex-col lg:flex-row gap-10">
        {toc.length > 0 && (
          <aside className="hidden lg:block w-64 shrink-0 print:hidden">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#008080] mb-3 flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                Contents
              </p>
              <nav className="space-y-1.5 max-h-[70vh] overflow-y-auto text-xs">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block py-1 text-slate-600 hover:text-[#008080] transition-colors ${
                      item.type === 'h2' ? 'pl-3' : 'font-semibold text-[#18212B]'
                    }`}
                  >
                    {item.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}

        <main className="flex-1 max-w-[760px]">
          <div className="mb-8 pb-6 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8F4F4] text-[#008080] text-xs font-bold">
                {meta.audience}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                v1.0
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#18212B] mb-3">{meta.title}</h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-600">
              <span>Effective date: {EFFECTIVE_DATE}</span>
              <span>Last updated: {EFFECTIVE_DATE}</span>
              <Link to={meta.otherVersionPath} className="font-semibold text-[#008080] hover:underline">
                {meta.otherVersionLabel}
              </Link>
            </div>
          </div>

          <article className="space-y-4 text-[16px] leading-relaxed text-[#18212B]">
            {blocks.map((block, idx) => {
              if (block.type === 'h1') {
                return (
                  <h2 key={idx} id={block.id} className="text-xl font-bold text-[#18212B] pt-6 scroll-mt-24">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'h2') {
                return (
                  <h3 key={idx} id={block.id} className="text-lg font-semibold text-[#18212B] pt-4 scroll-mt-24">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === 'h3') {
                return (
                  <h4 key={idx} id={block.id} className="text-base font-semibold text-[#18212B] pt-2 scroll-mt-24">
                    {block.text}
                  </h4>
                );
              }
              if (block.type === 'ul') {
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-1.5 text-slate-700">
                    {block.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'table') {
                return (
                  <div key={idx} className="overflow-x-auto my-4 rounded-xl border border-slate-200 bg-white">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#E8F4F4] text-[#18212B]">
                        <tr>
                          {block.headers.map((h, hi) => (
                            <th key={hi} className="px-4 py-2.5 font-semibold border-b border-slate-200">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, ri) => (
                          <tr key={ri} className="border-b last:border-0 border-slate-100">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-2.5 text-slate-700 align-top">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return (
                <p key={idx} className="text-slate-700">
                  {block.text}
                </p>
              );
            })}
          </article>

          <div className="mt-12 pt-6 border-t border-slate-200 print:hidden">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Related Policies</p>
            <div className="flex flex-wrap gap-3">
              {sameAudienceLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#008080] hover:bg-[#E8F4F4] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
