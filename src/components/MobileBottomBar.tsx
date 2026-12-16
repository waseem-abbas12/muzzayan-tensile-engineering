import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { company } from '../data/siteData';
import { trackLead } from '../analytics';

interface MobileBottomBarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  openSurveyModal: () => void;
  openDownloadModal: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ openSurveyModal }) => {
  return (
    <nav
      aria-label="Mobile Bottom Quick Actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-navy-950/95 backdrop-blur-xl border-t border-slate-200/90 dark:border-gold-500/20 py-2 px-3 shadow-[0_-8px_24px_rgba(10,30,41,0.08)] flex items-center gap-2 transition-colors"
    >
      <a
        href={`tel:+${company.whatsapp}`}
        onClick={() => trackLead('call', 'mobile-bar')}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gold-500 text-slate-950 font-extrabold text-sm shadow-md shadow-gold-500/30 active:scale-95 transition-all"
      >
        <Phone className="w-5 h-5" />
        Call now
      </a>

      <a
        href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Assalam-o-Alaikum MTE! I need a free site survey and quotation.')}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackLead('whatsapp', 'mobile-bar')}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-extrabold text-sm shadow-md active:scale-95 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        WhatsApp
      </a>

      <button
        type="button"
        onClick={openSurveyModal}
        className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
      >
        <Calendar className="w-4 h-4" />
        <span className="text-[10px]">Survey</span>
      </button>
    </nav>
  );
};
