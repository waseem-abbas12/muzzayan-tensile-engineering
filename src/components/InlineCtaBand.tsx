import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { company } from '../data/siteData';
import { trackLead } from '../analytics';

/** Compact call / WhatsApp band shown between page sections on money pages. */
export const InlineCtaBand: React.FC<{ topic?: string }> = ({ topic }) => {
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    `Assalam-o-Alaikum MTE! I need a free site survey and quotation${topic ? ` for: ${topic}` : ''}.`
  )}`;
  return (
    <aside
      aria-label="Call or WhatsApp Muzzayan Tensile Engineering"
      className="rounded-2xl border border-gold-500/40 bg-gold-500/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
        Free site survey and written quotation. Call or WhatsApp Engr. Shaukat Rauf's team, open 24 hours.
      </p>
      <div className="flex flex-wrap gap-2 shrink-0">
        <a
          href={`tel:+${company.whatsapp}`}
          onClick={() => trackLead('call', 'inline-band')}
          className="inline-flex items-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-slate-950 font-bold text-sm px-4 py-2.5"
        >
          <Phone className="w-4 h-4" /> Call {company.phone}
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLead('whatsapp', 'inline-band')}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-4 py-2.5"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>
    </aside>
  );
};
