import React from 'react';
import { Phone, MessageCircle, Calendar, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { company } from '../data/siteData';
import { trackLead } from '../analytics';

interface CallCtaBandProps {
  /** Short topic of the current page, used in the WhatsApp message. */
  topic?: string;
  openSurveyModal: () => void;
}

/**
 * Hard conversion block shown at the bottom of every page, just above the footer.
 * Rendered in SSR too, so the call and WhatsApp links exist in the prerendered HTML.
 */
export const CallCtaBand: React.FC<CallCtaBandProps> = ({ topic, openSurveyModal }) => {
  const tel = `tel:+${company.whatsapp}`;
  const waText = encodeURIComponent(
    `Assalam-o-Alaikum MTE! I need a free site survey and quotation${topic ? ` for: ${topic}` : ''}.`
  );
  const wa = `https://wa.me/${company.whatsapp}?text=${waText}`;

  return (
    <section
      aria-label="Call Muzzayan Tensile Engineering"
      className="relative overflow-hidden bg-navy-950 text-white border-t-4 border-gold-500"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold-400">Free site survey · Written quotation</p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-heading font-extrabold leading-tight">
            Need a shade or shed? Call the engineer directly.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            Talk to Engr. Shaukat Rauf's team about car parking shades, tensile structures, PVC fabric shades and industrial
            sheds in Lahore and Islamabad. We visit your site, measure it and send a written quotation.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
            <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-gold-400" /> Open 24 hours</li>
            <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-gold-400" /> Structural warranty up to 15 years</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gold-400" /> Lahore &amp; Islamabad workshops</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={tel}
            onClick={() => trackLead('call', 'cta-band')}
            className="group flex items-center justify-center gap-3 rounded-2xl bg-gold-500 hover:bg-gold-400 text-slate-950 font-extrabold text-lg sm:text-xl py-4 px-6 shadow-lg shadow-gold-500/30 transition-all active:scale-[0.98]"
          >
            <Phone className="w-6 h-6" />
            Call now: {company.phone}
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead('whatsapp', 'cta-band')}
            className="flex items-center justify-center gap-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base sm:text-lg py-4 px-6 transition-all active:scale-[0.98]"
          >
            <MessageCircle className="w-6 h-6" />
            WhatsApp for a quotation
          </a>
          <button
            type="button"
            onClick={() => {
              trackLead('form', 'cta-band');
              openSurveyModal();
            }}
            className="flex items-center justify-center gap-2 rounded-2xl border border-white/25 hover:border-gold-400 hover:text-gold-300 text-white font-semibold text-sm py-3 px-6 transition-all"
          >
            <Calendar className="w-4 h-4" />
            Book a free site survey
          </button>
        </div>
      </div>
    </section>
  );
};
