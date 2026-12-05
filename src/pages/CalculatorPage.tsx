import React, { useMemo, useState } from 'react';
import { Calculator, Car, Ruler, Columns3, Info, Phone, MessageCircle } from 'lucide-react';
import { company } from '../data/siteData';

interface CalculatorPageProps {
  openSurveyModal: () => void;
}

type Layout = 'single' | 'double' | 'porch';
type VehicleSize = 'car' | 'suv';

// Planning assumptions (typical values used for early layout; final sizes come from the site survey).
const BAY = {
  car: { width: 2.6, depth: 5.5, height: 2.4 },
  suv: { width: 2.8, depth: 5.8, height: 2.7 },
} as const;
const SIDE_OVERHANG = 0.3; // m, each end
const MAX_COLUMN_SPACING = 6; // m, typical for cantilever parking frames

const M2_TO_FT2 = 10.7639;
const M_TO_FT = 3.28084;

const fmt = (n: number, d = 1) => n.toLocaleString('en-PK', { maximumFractionDigits: d, minimumFractionDigits: d });

function compute(cars: number, layout: Layout, vehicle: VehicleSize, wallMounted: boolean) {
  const bay = BAY[vehicle];
  if (layout === 'porch') {
    const width = cars * bay.width + 2 * SIDE_OVERHANG;
    const depth = bay.depth;
    const columns = wallMounted ? 2 : 4;
    return { width, depth, columns, columnRows: wallMounted ? 1 : 2, height: bay.height, rows: 1, perRow: cars };
  }
  if (layout === 'double') {
    const perRow = Math.ceil(cars / 2);
    const width = perRow * bay.width + 2 * SIDE_OVERHANG;
    const depth = 2 * bay.depth;
    const columns = Math.ceil((perRow * bay.width) / MAX_COLUMN_SPACING) + 1;
    return { width, depth, columns, columnRows: 1, height: bay.height, rows: 2, perRow };
  }
  const width = cars * bay.width + 2 * SIDE_OVERHANG;
  const depth = bay.depth;
  const columns = Math.ceil((cars * bay.width) / MAX_COLUMN_SPACING) + 1;
  return { width, depth, columns, columnRows: 1, height: bay.height, rows: 1, perRow: cars };
}

const layouts: { key: Layout; label: string; hint: string }[] = [
  { key: 'single', label: 'Single row (cantilever)', hint: 'Columns on one side only, cars park in one line. Offices, plazas, schools.' },
  { key: 'double', label: 'Double side (centre columns)', hint: 'Two rows face to face with one line of columns in the middle. Large car parks.' },
  { key: 'porch', label: 'Home porch', hint: 'One to three cars at a house, wall mounted or on free-standing posts.' },
];

const faqs = [
  {
    q: 'How big should a car parking shade be for one car?',
    a: 'For planning, allow about 2.6 m (8.5 ft) of width and 5.5 m (18 ft) of depth per normal car, and about 2.8 m by 5.8 m for an SUV or double-cabin. That leaves room to open doors and covers the bonnet. The exact size is fixed after a site survey.',
  },
  {
    q: 'How many columns does a cantilever parking shade need?',
    a: 'A cantilever frame has columns on one side only. With columns placed up to about 6 m apart, a row of 10 cars usually needs around 6 columns. Spacing depends on wind load, fabric span and the foundation, so it is confirmed in the structural design.',
  },
  {
    q: 'Gaari ke liye shade ki height kitni honi chahiye?',
    a: 'Aam gaari ke liye kam se kam taqreeban 2.4 meter (8 feet) aur SUV ya double-cabin ke liye taqreeban 2.7 meter (9 feet) clear height rakhein. Site survey par gate, slope aur rooftop carrier ke hisab se final height tay hoti hai.',
  },
];

export const CalculatorPage: React.FC<CalculatorPageProps> = ({ openSurveyModal }) => {
  const [cars, setCars] = useState(4);
  const [layout, setLayout] = useState<Layout>('single');
  const [vehicle, setVehicle] = useState<VehicleSize>('car');
  const [wallMounted, setWallMounted] = useState(true);

  const maxCars = layout === 'porch' ? 3 : 60;
  const safeCars = Math.min(Math.max(1, cars), maxCars);
  const r = useMemo(() => compute(safeCars, layout, vehicle, wallMounted), [safeCars, layout, vehicle, wallMounted]);
  const area = r.width * r.depth;

  const waText = encodeURIComponent(
    `Assalam-o-Alaikum MTE! I used the parking shed size calculator: ${safeCars} ${vehicle === 'suv' ? 'SUV' : 'car'}(s), ${layouts.find((l) => l.key === layout)?.label}, about ${fmt(r.width * M_TO_FT, 0)} ft x ${fmt(r.depth * M_TO_FT, 0)} ft. Please arrange a free site survey.`
  );

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      <header className="max-w-3xl">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-700 dark:text-gold-400">Free planning tool</span>
        <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mt-2">
          Car Parking Shed Size Calculator
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
          Enter the number of cars and the layout to get an estimated shade size, covered area, column count and clear
          height for a car parking shed or tensile parking shade. It is a planning estimate based on typical bay sizes;
          the final design is confirmed by Engr. Shaukat Rauf after a free site survey.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <section aria-label="Calculator inputs" className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
            <Calculator className="w-5 h-5 text-gold-700 dark:text-gold-400" /> Your parking
          </div>

          <div>
            <label htmlFor="calc-cars" className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
              Number of cars {layout === 'porch' && <span className="font-normal text-slate-500">(1–3 for a porch)</span>}
            </label>
            <input
              id="calc-cars"
              type="number"
              min={1}
              max={maxCars}
              value={cars}
              onChange={(e) => setCars(Number(e.target.value) || 1)}
              className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-900 px-4 py-3 text-lg font-bold text-slate-900 dark:text-white"
            />
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-slate-800 dark:text-slate-200">Layout</legend>
            <div className="mt-2 space-y-2">
              {layouts.map((l) => (
                <label
                  key={l.key}
                  className={`block cursor-pointer rounded-xl border p-3 ${layout === l.key ? 'border-gold-600 bg-gold-500/10' : 'border-slate-200 dark:border-slate-700'}`}
                >
                  <input type="radio" name="layout" className="mr-2" checked={layout === l.key} onChange={() => setLayout(l.key)} />
                  <span className="font-semibold text-slate-900 dark:text-white">{l.label}</span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400 mt-1 ml-5">{l.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-slate-800 dark:text-slate-200">Vehicle size</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['car', 'suv'] as VehicleSize[]).map((v) => (
                <label key={v} className={`cursor-pointer rounded-xl border p-3 text-sm ${vehicle === v ? 'border-gold-600 bg-gold-500/10' : 'border-slate-200 dark:border-slate-700'}`}>
                  <input type="radio" name="vehicle" className="mr-2" checked={vehicle === v} onChange={() => setVehicle(v)} />
                  {v === 'car' ? 'Sedan / hatchback' : 'SUV / double-cabin'}
                </label>
              ))}
            </div>
          </fieldset>

          {layout === 'porch' && (
            <label className="flex items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
              <input type="checkbox" checked={wallMounted} onChange={(e) => setWallMounted(e.target.checked)} />
              Fixed to the house wall on one side (fewer posts)
            </label>
          )}
        </section>

        {/* Results */}
        <section aria-label="Estimated size" aria-live="polite" className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-navy-900">
              <Ruler className="w-5 h-5 text-gold-700 dark:text-gold-400" />
              <div className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-2">Shade size</div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {fmt(r.width * M_TO_FT, 0)} × {fmt(r.depth * M_TO_FT, 0)} ft
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">{fmt(r.width)} × {fmt(r.depth)} m</div>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-navy-900">
              <Car className="w-5 h-5 text-gold-700 dark:text-gold-400" />
              <div className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-2">Covered area</div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{fmt(area * M2_TO_FT2, 0)} sq ft</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">{fmt(area)} m²</div>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-navy-900">
              <Columns3 className="w-5 h-5 text-gold-700 dark:text-gold-400" />
              <div className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-2">Columns (approx.)</div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{r.columns}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {layout === 'double' ? 'one centre line' : layout === 'porch' ? (wallMounted ? 'front posts, wall side fixed' : 'four corner posts') : 'back line only (cantilever)'}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-navy-900">
              <Info className="w-5 h-5 text-gold-700 dark:text-gold-400" />
              <div className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mt-2">Min. clear height</div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{fmt(r.height * M_TO_FT, 0)} ft</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">{fmt(r.height)} m</div>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300">
            {r.rows === 2 ? `${r.perRow} cars per side, two rows.` : `${r.perRow} car${r.perRow > 1 ? 's' : ''} in one row.`} This is an
            estimate for early planning, not a structural design. Wind load, foundation, drainage, gate and slope are checked on site.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={`tel:+${company.whatsapp}`} className="py-3 px-5 rounded-xl bg-gold-700 text-white font-bold inline-flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call now: {company.phone}
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 rounded-xl bg-emerald-700 text-white font-bold inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Send this size on WhatsApp
            </a>
            <button type="button" onClick={openSurveyModal} className="py-3 px-5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
              Book a free site survey
            </button>
          </div>
        </section>
      </div>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">How the calculator works</h2>
        <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
          <li>Bay size per vehicle: 2.6 m × 5.5 m for a sedan or hatchback, 2.8 m × 5.8 m for an SUV or double-cabin. This leaves room to open doors and covers the bonnet.</li>
          <li>Extra 0.3 m of shade at each end of the row so the end cars stay covered when the sun is low.</li>
          <li>Cantilever and double-side frames: columns placed up to about 6 m apart. Fewer columns means easier parking, but a stronger frame and foundation.</li>
          <li>Double-side layouts put two rows of cars face to face under one roof with a single line of centre columns.</li>
          <li>Clear height: about 2.4 m (8 ft) for cars and 2.7 m (9 ft) for SUVs, before any roof carrier or gate limits.</li>
        </ul>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
            <h3 className="font-bold text-slate-900 dark:text-white">{f.q}</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{f.a}</p>
          </div>
        ))}
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Next steps: see <a className="underline font-semibold" href="/car-parking-shades-lahore">car parking shades in Lahore</a>,{' '}
          <a className="underline font-semibold" href="/car-parking-shades-islamabad">car parking shades in Islamabad</a> and our{' '}
          <a className="underline font-semibold" href="/engineering">fabric and steel specifications</a>.
        </p>
      </section>
    </div>
  );
};
