import React from 'react';
import { PageGuide } from '../components/PageGuide';
import { LocationsSection } from '../components/LocationsSection';
import { locations, company, solutions } from '../data/siteData';
import { cityPath, CITY_KEYS, SERVICE_CITY_DEFS, SERVICE_CITY_KEYS, serviceCityPath, cityFaqs } from '../seo/routes';
import { InlineCtaBand } from '../components/InlineCtaBand';
import { MapPin, MessageCircle, Calendar, ChevronRight, CloudSun, ShieldCheck, HelpCircle } from 'lucide-react';

const LOCAL_COPY: Record<string, {
  locationsH2: string; locationsIntro: string; weatherH2: string; weather: string; whyH2: string;
  points: { title: string; desc: string }[];
  answerH2?: string; fabricH2?: string; servicesH2?: string; faqH2?: string;
}> = {
  lahore: {
    locationsH2: 'Our Lahore workshop on Ferozepur Road and the areas we survey',
    locationsIntro: 'Frames for Lahore projects are made at our workshop in Salman Park, Ashiana Road, Bank Stop, Ferozepur Road.',
    weatherH2: 'Lahore summer sun, monsoon rain and dust: what we plan for',
    weather: 'Lahore has long hot summers, heavy monsoon rain and a lot of dust. Heat proof, waterproof PVC fabric keeps the sun and rain off the car, and the steel frame is hot-dip galvanized against rust. At the survey we check where rain water will run off, how open the bay is to wind and dust, and what your society allows.',
    whyH2: 'What happens when you book a survey in Lahore',
    points: [
      { title: 'Measured on your driveway', desc: 'Our team visits your Lahore site, measures the bays, walls and gate, and notes society guidelines to follow.' },
      { title: 'Made at our Ferozepur Road workshop', desc: 'The steel frame is fabricated in-house at our Lahore workshop.' },
      { title: 'Written quotation after the visit', desc: 'The survey is free and you receive a written quotation for your site. Call or WhatsApp 0302 4001063, open 24 hours.' },
      { title: 'Structural warranty up to 15 years', desc: 'The structure carries a structural warranty of up to 15 years.' },
    ],
  },
  islamabad: {
    locationsH2: 'Our Islamabad workshop at G-12/4 and the sectors we survey',
    locationsIntro: 'Islamabad jobs are served from our workshop at G-12/4, near Suzuki Stop.',
    weatherH2: 'Islamabad winter rain, hail and Margalla winds: what we plan for',
    weather: 'Islamabad gets winter rain, occasional hail, strong summer sun and gusty wind from the Margalla side. We tension the PVC fabric with enough slope for rain and hail to run off instead of pooling, and the steel frame is hot-dip galvanized. At the survey we check slope, wind exposure and how the shade sits against your house or boundary wall.',
    whyH2: 'How a free survey works in Islamabad sectors and societies',
    points: [
      { title: 'Survey at your gate', desc: 'Our team visits your Islamabad site from the G-12/4 workshop, measures the parking bay and checks drainage and wall fixing points.' },
      { title: 'Written quotation', desc: 'After the visit you get a written quotation for your own site. There is no charge for the survey.' },
      { title: 'Built and installed by MTE', desc: 'We make and install new shades only; we do not repair old shades.' },
      { title: 'Reach us any time', desc: 'Call or WhatsApp 0302 4001063; the line is open 24 hours.' },
    ],
  },
  karachi: {
    locationsH2: 'Karachi jobs: planned in Lahore, installed at your site',
    locationsIntro: 'We have no Karachi office. Karachi shades are planned and fabricated at our Lahore workshop in Salman Park, Ashiana Road, Bank Stop, Ferozepur Road, and our crew installs them at your site.',
    weatherH2: 'Salt air, sea wind and summer sun on a Karachi shade',
    weather: 'Karachi is a coastal city, so the air carries humidity and salt and sea winds can be strong, especially around the monsoon. We plan hot-dip galvanised steel with a protective paint finish and corrosion-resistant bolts, base plates and fixings. Frame size, footings and fabric tension are set for gusty conditions, and sides are kept open where possible so wind can pass through.',
    whyH2: 'From WhatsApp photos to installation in Karachi',
    points: [
      { title: 'Send photos first', desc: 'Share photos of the parking area and the number of cars on WhatsApp at 0302 4001063, so the visit and timeline are agreed before anyone travels.' },
      { title: 'Survey and written quotation', desc: 'Our team measures the bays, walls and gate. The survey is free and the quotation is written, for your own site.' },
      { title: 'Made in Lahore, installed in Karachi', desc: 'The steel frame is fabricated at our Lahore workshop and installed by our crew at your site. We make and install new shades only; we do not repair old ones.' },
      { title: 'Society rules come first', desc: 'DHA, Clifton, Bahria Town and other societies have their own rules for permanent structures, so confirm with your society before fabrication.' },
    ],
    answerH2: 'Car parking shades for Karachi homes and offices, built from Lahore',
    fabricH2: 'Fabric choices for a Karachi shade',
    servicesH2: 'Shade and steel structure work we take on in Karachi',
    faqH2: 'Karachi questions: coastal air, society rules and site visits',
  },
  rawalpindi: {
    locationsH2: 'Rawalpindi jobs served from our Islamabad workshop',
    locationsIntro: 'Rawalpindi is served from our workshop at G-12/4, near Suzuki Stop, Islamabad. We have no separate Rawalpindi office.',
    weatherH2: 'Monsoon downpours, dust squalls and hail on a Rawalpindi roof',
    weather: 'Rawalpindi has hot summers, monsoon downpours, sudden dust-and-wind squalls and, at times, hail. We tension the PVC with enough slope for rain and hail to slide off, and the steel frame is galvanised or painted against rust. At the survey we check where the roof water will land, so it does not end up on a neighbour\'s wall or your gate.',
    whyH2: 'Survey to installation for Rawalpindi streets and societies',
    points: [
      { title: 'A short trip from G-12/4', desc: 'The survey team and the installation crew come from our Islamabad workshop, close enough for quick visits.' },
      { title: 'Gate and street first', desc: 'Narrow lanes and tight gates affect how steel is delivered and lifted, so send the gate width and a photo of the street.' },
      { title: 'Drawings for your application', desc: 'Where Bahria Town, DHA Rawalpindi or a Cantonment Board asks for drawings, we prepare them for the owner\'s application. Confirm the rules before fabrication.' },
      { title: 'Free survey, written quotation', desc: 'There is no charge for the visit. Call or WhatsApp 0302 4001063, open 24 hours.' },
    ],
    answerH2: 'Car parking sheds in Rawalpindi: made in Islamabad, fitted at your gate',
    fabricH2: 'Fabric options for a Rawalpindi parking shed',
    servicesH2: 'Structures we build for Rawalpindi homes and businesses',
    faqH2: 'Rawalpindi questions: society approvals, hail and survey visits',
  },
};

interface CityPageProps {
  cityKey: string;
  setActivePage: (target: string) => void;
  openSurveyModal: () => void;
}

export const CityPage: React.FC<CityPageProps> = ({ cityKey, setActivePage, openSurveyModal }) => {
  const city = locations[cityKey] ?? locations.lahore;
  const local = LOCAL_COPY[cityKey];

  const go = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    setActivePage(target);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
        <a href="/" onClick={(e) => go(e, '/')} className="hover:text-gold-600">Home</a>
        <ChevronRight className="w-3 h-3" />
        <a href="/locations" onClick={(e) => go(e, '/locations')} className="hover:text-gold-600">Locations</a>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-700 dark:text-slate-200 font-semibold">{city.name}</span>
      </nav>

      {/* Header */}
      <header className="max-w-3xl">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-600 dark:text-gold-400 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" /> {city.name}, {city.region}
        </span>
        <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mt-2">
          {city.h1}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">{city.heroSub}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            type="button"
            onClick={openSurveyModal}
            className="py-3 px-5 rounded-xl bg-gold-500 hover:bg-gold-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-sm"
          >
            <Calendar className="w-4 h-4" /> Book Free Site Survey in {city.name}
          </button>
          <a
            href={`https://wa.me/${city.whatsapp}?text=Assalam-o-Alaikum MTE! I need a quote for a shade structure in ${city.name}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp {city.phone}
          </a>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-4">
          Not sure what size you need?{' '}
          <a href="/car-parking-shed-size-calculator" className="underline font-semibold text-slate-900 dark:text-white">
            Estimate your car parking shed size
          </a>{' '}
          by number of cars and layout.
        </p>
      </header>

      {/* Direct answer block (answer-engine friendly) */}
      <section className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white">
          {local?.answerH2 ?? `Why choose MTE for car parking shades in ${city.name}?`}
        </h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {company.name} builds car parking shades and tensile structures in {city.name} with international-grade fabric that is
          heat proof and waterproof, on hot-dip galvanized steel, designed for long service with basic care. Every project is
          measured, designed and quoted after a free site survey anywhere in {city.name}, and we work across Pakistan from our
          workshops in Lahore and Islamabad.
        </p>
      </section>

      {/* City details, service areas, local projects */}
      <LocationsSection initialCity={cityKey} heading={local?.locationsH2} intro={local?.locationsIntro} onCitySelect={(key) => setActivePage(cityPath(key))} />

      <InlineCtaBand topic={`car parking shades ${city.name}`} />

      {/* Local climate + why choose MTE in this city */}
      {(local || city.climateChallenge || city.whyChoosePoints) && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(local?.weather || city.climateChallenge) && (
            <div className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-gold-500" /> {local?.weatherH2 ?? `Built for ${city.name}'s Weather`}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-3">{local?.weather ?? city.climateChallenge}</p>
            </div>
          )}
          {(local?.points || city.whyChoosePoints) && (
            <div className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold-500" /> {local?.whyH2 ?? `Why ${city.name} Clients Choose MTE`}
              </h2>
              <ul className="mt-3 space-y-3">
                {(local?.points ?? city.whyChoosePoints ?? []).map((p) => (
                  <li key={p.title}>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">{p.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {city.checks && (
        <section className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white">{city.checks.title}</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {city.checks.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          {city.related && (
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Read next:{' '}
              {city.related.map(([href, label], i) => (
                <React.Fragment key={href}>
                  {i > 0 && ' · '}
                  <a href={href} onClick={(e) => go(e, href)} className="text-gold-600 dark:text-gold-400 font-semibold hover:underline">
                    {label}
                  </a>
                </React.Fragment>
              ))}
            </p>
          )}
        </section>
      )}

      {/* Pricing table */}
      <section className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
        <div>
          <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider">
            {city.name} Fabric Options
          </span>
          <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white mt-1">
            {local?.fabricH2 ?? `Fabric Options for Shades in ${city.name}`}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Every option includes steel fabrication, paint finish and on-site tensioning. Exact prices are quoted after a free site survey.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Fabric</th>
                <th className="py-3 px-4">Lifespan</th>
                <th className="py-3 px-4">Warranty</th>
                <th className="py-3 px-4">Best for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
              {city.pricingGuide.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">{item.material}</td>
                  <td className="py-3.5 px-4">{item.durability}</td>
                  <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">{item.warranty}</td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{item.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <InlineCtaBand topic={`car parking shades ${city.name}`} />

      {/* Services in this city */}
      <section className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">
          {local?.servicesH2 ?? `Our Shade & Steel Structure Services in ${city.name}`}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {solutions.map((s) => (
            <li key={s.slug}>
              <a
                href={`/solutions#${s.slug}`}
                onClick={(e) => go(e, 'solutions')}
                className="block h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/60 p-4 hover:border-gold-500/50 transition-colors"
              >
                <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                  {s.name} in {city.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-3">{s.desc}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Dedicated service pages for priority cities */}
      {(SERVICE_CITY_KEYS as readonly string[]).includes(cityKey) && (
        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-white">More {city.name} services</h2>
          <div className="flex flex-wrap gap-2">
            {SERVICE_CITY_DEFS.map((d) => (
              <a
                key={d.key}
                href={serviceCityPath(d.key, cityKey)}
                onClick={(e) => go(e, serviceCityPath(d.key, cityKey))}
                className="px-4 py-2 rounded-xl border border-gold-500/40 bg-gold-500/10 text-xs font-bold text-gold-700 dark:text-gold-400 hover:bg-gold-500/20"
              >
                {d.name} in {city.name} →
              </a>
            ))}
          </div>
        </section>
      )}

      <PageGuide path={cityPath(cityKey)} setActivePage={setActivePage} />

      {/* City FAQs (visible text matches FAQPage schema) */}
      {cityFaqs(cityKey).length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">
            {local?.faqH2 ?? `${city.name} FAQs: Car Parking Shades & Tensile Structures`}
          </h2>
          <div className="space-y-3">
            {cityFaqs(cityKey).map((f) => (
              <details
                key={f.question}
                open
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/60 p-5 group"
              >
                <summary className="cursor-pointer list-none flex items-start gap-2.5">
                  <HelpCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{f.question}</h3>
                </summary>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2.5 pl-6">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Other cities */}
      <section className="space-y-3">
        <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-white">We also serve</h2>
        <div className="flex flex-wrap gap-2">
          {CITY_KEYS.filter((k) => k !== cityKey).map((k) => (
            <a
              key={k}
              href={cityPath(k)}
              onClick={(e) => go(e, cityPath(k))}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/60 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-gold-500/50"
            >
              Car parking shades in {locations[k].name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
