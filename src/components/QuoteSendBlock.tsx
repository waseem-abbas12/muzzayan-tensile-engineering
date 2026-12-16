import React from 'react';
import { Check, Phone, MessageCircle } from 'lucide-react';
import { company } from '../data/siteData';
import { trackLead } from '../analytics';

/** Lower-body checklist: what to send for a free quote. */
export const QuoteSendBlock: React.FC<{ topic?: string }> = ({ topic }) => {
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    `Assalam-o-Alaikum MTE! I am sending site photos and plot size for a free quote${topic ? `: ${topic}` : ''}.`
  )}`;
  return (
    <section className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-3">
      <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white">What to send for a free quote</h2>
      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        Send these four things and our engineer can plan your site before the free site survey. The written quotation follows the survey.
      </p>
      <ul className="space-y-2.5">
        {[
          'Site photos: the driveway, porch or open area from two or three angles, including the gate and any wall.',
          'Plot size, for example 5 marla, 10 marla or 1 kanal, and the area you want covered.',
          'Number of cars you want to park under the shade.',
          `Your location and a call or WhatsApp on ${company.phone}.`,
        ].map((t) => (
          <li key={t} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <Check className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" /> <span>{t}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 pt-1">
        <a
          href={`tel:+${company.whatsapp}`}
          onClick={() => trackLead('call', 'quote-send')}
          className="inline-flex items-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-slate-950 font-bold text-sm px-4 py-2.5"
        >
          <Phone className="w-4 h-4" /> Call {company.phone}
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLead('whatsapp', 'quote-send')}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-4 py-2.5"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp photos
        </a>
      </div>
    </section>
  );
};
