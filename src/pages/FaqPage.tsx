import React from 'react';
import { FaqSection } from '../components/FaqSection';
import { HelpCircle, MessageCircle, Phone, Calendar } from 'lucide-react';
import { company, ceo } from '../data/siteData';
import { TrustStrip } from '../components/TrustStrip';

interface FaqPageProps {
  openSurveyModal: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ openSurveyModal }) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-600 dark:text-gold-400">
          Clarity On Pricing, Materials & Logistics
        </span>
        <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mt-2">
          Quotes & Technical FAQs
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
          Get clear answers on quotes and site surveys, society approvals in DHA and Bahria Town, European PVDF warranty terms, and project installation timelines.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
          By <strong>{ceo.name}</strong>, {ceo.title}, Muzzayan Tensile Engineering. Call {ceo.name} on 0302 4001063.
        </p>
      </div>

      <TrustStrip />

      {/* Main FAQ Accordion */}
      <FaqSection />

      {/* Support Box */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">Have a Specific Project Dimension or Tender?</h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            Send architectural blueprints, photos, or RFP tender requirements directly to our engineering desk.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <a
            href={`https://wa.me/${company.whatsapp}?text=Assalam-o-Alaikum MTE! I have a question regarding tensile shades.`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Hotline
          </a>
          <button
            type="button"
            onClick={openSurveyModal}
            className="py-3 px-5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs shadow-md transition-all"
          >
            Book Free Survey
          </button>
        </div>
      </div>
    </div>
  );
};
