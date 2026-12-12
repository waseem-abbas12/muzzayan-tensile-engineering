import React from 'react';
import { ShieldCheck, Clock, Phone, Layers } from 'lucide-react';

export const TrustStrip: React.FC = () => (
  <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
    <li className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5">
      <Phone className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0" />
      <a href="tel:+923024001063">Engr. Shaukat Rauf se rabta: 0302 4001063</a>
    </li>
    <li className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5">
      <Clock className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0" />
      Open 24 hours
    </li>
    <li className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5">
      <ShieldCheck className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0" />
      Structural warranty up to 15 years
    </li>
    <li className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5">
      <Layers className="w-4 h-4 text-gold-600 dark:text-gold-400 shrink-0" />
      International-grade PVC fabric
    </li>
  </ul>
);
