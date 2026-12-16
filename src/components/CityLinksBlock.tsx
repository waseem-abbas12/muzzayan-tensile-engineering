import React from 'react';
import { MapPin } from 'lucide-react';
import { CITY_LINK_LIST } from '../seo/moneyPages';

interface Props {
  setActivePage: (target: string) => void;
  /** Path of the current page, so it is not linked to itself */
  currentPath?: string;
  heading?: string;
}

/** Car parking shade city pages, linked with exact-keyword anchors. */
export const CityLinksBlock: React.FC<Props> = ({ setActivePage, currentPath, heading = 'Car parking shades by city' }) => (
  <section className="space-y-3" aria-label={heading}>
    <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-white">{heading}</h2>
    <div className="flex flex-wrap gap-2">
      {CITY_LINK_LIST.map((c) => {
        const href = `/car-parking-shades-${c.key}`;
        if (href === currentPath) return null;
        return (
          <a
            key={c.key}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              setActivePage(href);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/60 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-gold-500/50"
          >
            <MapPin className="w-3 h-3 text-gold-500" /> Car parking shades in {c.name}
          </a>
        );
      })}
    </div>
  </section>
);
