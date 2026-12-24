import { guideFaqs } from './guides';
// Content for hub / topic landing pages. All facts come from siteData (specs,
// projects, FAQs) so the site never contradicts itself.
import { solutions, locations, faqCategories, projects, company, engineeringFabrics } from '../data/siteData';

export type TopicBlock =
  | { kind: 'text'; h2: string; paras: string[] }
  | { kind: 'bullets'; h2: string; intro?: string; items: string[] }
  | { kind: 'solution'; slug: string; h2: string }
  | { kind: 'cityPrices'; h2: string; intro?: string; cities: string[] }
  | { kind: 'compare'; h2: string; headers: string[]; rows: string[][] }
  | { kind: 'projects'; h2: string; items: { title: string; image: string; place: string; area: string; description: string }[] }
  | { kind: 'links'; h2: string; links: [string, string][] }
  | { kind: 'section'; h2: string; paras?: string[]; items?: string[]; after?: string[] };

export interface TopicDef {
  key: string;
  path: string;
  label: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  ogImage: string;
  solutionSlug?: string;
  breadcrumbParent?: [string, string];
  blocks: TopicBlock[];
  faqs: { question: string; answer: string }[];
  /** Blog articles: show byline + Article schema */
  article?: { published: string; updated: string; readMins: number };
  rtl?: boolean;
}

const sol = (slug: string) => solutions.find((s) => s.slug === slug)!;
const faqByQ = (q: string) => faqCategories.flatMap((c) => c.faqs).find((f) => f.question === q);
const pick = <T,>(xs: (T | undefined)[]) => xs.filter(Boolean) as T[];

const cityLinks = (prefix: string, keys: string[], noun: string): [string, string][] =>
  keys.map((k) => [`/${prefix}-${k}`, `${noun} in ${locations[k]?.name ?? k[0].toUpperCase() + k.slice(1)}`]);

const projectCards = (filter: (p: (typeof projects)[number]) => boolean) =>
  projects.filter(filter).map((p) => ({ title: p.title, image: p.image, place: p.city, area: p.area, description: p.description }));

const lahore = locations.lahore;
const lahoreCostFaq = lahore.faqs?.find((f) => /cost/i.test(f.question));
const dhaFaq = lahore.faqs?.find((f) => /DHA/.test(f.question));
const bylaws = lahore.whyChoosePoints?.find((p) => /DHA/.test(p.title));

const PRICE_FAQ = 'How much does a car parking shade cost in Pakistan?';
const AFFECTS_FAQ = 'What affects the price of a tensile shade structure?';
const CANTI_FAQ = 'Is a cantilever car parking shade better than a 4-post shed?';
const FABRIC_FAQ = 'Which is better for a parking shade: HDPE, PVC or PVDF?';

export const TOPICS: TopicDef[] = [
  {
    key: 'car-parking-shade-price',
    path: '/car-parking-shade-price',
    label: 'Car Parking Shade Price',
    title: 'Car Parking Shade Price in Pakistan: What Decides the Cost | MTE',
    description:
      'What decides the price of a car parking shade in Pakistan — fabric, size, span, steel and site — and how to get a free written quote from MTE.',
    eyebrow: 'Cost guide',
    h1: 'Car Parking Shade Price in Pakistan: What Decides the Cost',
    lead: `The price of a car parking shade in Pakistan depends on five things: the fabric grade, the covered area and span, the number of car bays, the steel specification and the site itself. Because every site is different, ${company.name} does not publish fixed rates — our engineers measure your site for free and send a written quotation with the design.`,
    ogImage: '/images/project_cantilever_parking.jpg',
    solutionSlug: 'cantilever',
    blocks: [
      {
        kind: 'compare',
        h2: 'Parking shed sizes by number of cars',
        headers: ['Cars', 'Sedan bays (width x depth)', 'SUV bays (width x depth)', 'Covered area (sq ft, sedan / SUV)'],
        rows: [
          ['1 car', '2.6 x 5.5 m', '2.8 x 5.8 m', 'about 154 / 175'],
          ['2 cars', '5.2 x 5.5 m', '5.6 x 5.8 m', 'about 308 / 350'],
          ['3 cars', '7.8 x 5.5 m', '8.4 x 5.8 m', 'about 462 / 524'],
        ],
      },
      {
        kind: 'links',
        h2: 'Plan your size first',
        links: [['/car-parking-shed-size-calculator', 'Car parking shed size calculator'], ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide']],
      },
      {
        kind: 'bullets',
        h2: 'What changes the price',
        items: [
          'Fabric grade: HDPE shade cloth, German PVC coated fabric, PVDF-coated fabric or PTFE glass-fibre membrane.',
          'Covered area and cantilever span — longer spans need heavier steel sections.',
          'Number of car bays and the layout (single row, double row, wall-mounted).',
          'Steel specification and finish: hot-dip galvanizing, primer and PU paint.',
          'Foundation and site conditions, including sloped or uneven ground.',
          'Extras such as LED lighting or rainwater gutters.',
        ],
      },
      {
        kind: 'bullets',
        h2: 'Parking shade lene se pehle kya poochein',
        items: [
          'Kitni gaariyan aur kitne bays chahiye: 1, 2 ya 3 cars ke hisab se size tay hoti hai.',
          'Sabse lambi gaari ki height, taake gate aur shade ke neeche clearance theek rahe.',
          'Kaunsi taraf dhoop aur hawa aati hai, aur barish ka pani kahan jayega.',
          'Free site survey aur written quotation, jis mein fabric, steel aur scope likha ho.',
        ],
      },
      {
        kind: 'links',
        h2: 'Size aur Islamabad ke liye',
        links: [
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'],
          ['/car-parking-shades-islamabad', 'Car parking shades Islamabad'],
        ],
      },
      { kind: 'cityPrices', h2: 'Fabric options and how long they last', intro: 'We use international-grade, heat proof and waterproof fabric. Lifespan and warranty by grade:', cities: ['lahore'] },
      {
        kind: 'text',
        h2: 'Why we do not publish fixed rates',
        paras: [
          'Two shades of the same size can differ a lot in cost: one may need a 7 m cantilever arm and deep foundations on soft ground, the other a short span on a firm driveway. A per-square-foot number copied from the internet rarely matches what you actually need, and cheap quotes often cut the steel or the fabric grade.',
          'So we quote every job on its own drawings, with the fabric brand, steel size and warranty written on the quotation.',
        ],
      },
      {
        kind: 'text',
        h2: 'How to get an exact quote',
        paras: [
          `Send us your location, rough measurements and two or three photos on WhatsApp, or book a free site survey. Our engineers measure the site, propose a design and send a written quotation. Call or WhatsApp ${company.phoneFormatted}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'By city',
        links: cityLinks('car-parking-shades', ['lahore', 'islamabad', 'rawalpindi', 'karachi'], 'Car parking shades'),
      },
    ],
    faqs: [
      ...pick([faqByQ(PRICE_FAQ), faqByQ(AFFECTS_FAQ), lahoreCostFaq, faqByQ(FABRIC_FAQ)]),
      {
        question: 'What decides a parking shed price in Pakistan?',
        answer: 'The number of car bays and the span, the fabric grade, the steel sections and foundations, and how easy the site is to work on. We do not quote by phone: a free site survey comes first, then a written quotation.',
      },
      {
        question: 'What does the written quotation from MTE include?',
        answer: 'It lists the covered area, the fabric grade, the steel specification and the scope of work, so you can compare it line by line with other quotations.',
      },
      {
        question: 'Parking shade lene se pehle sab se zaroori kya hai?',
        answer: 'Gaariyon ki tadaad aur bays ki size, sabse lambi gaari ki height, aur barish ka pani kahan jayega. Ye sab free survey mein dekhe jaate hain, phir likhi hui quotation milti hai.',
      },
    ],
  },
  {
    key: 'cantilever-car-parking-shades',
    path: '/cantilever-car-parking-shades',
    label: 'Cantilever Car Parking Shades',
    title: 'Cantilever Car Parking Shades: Lahore & Islamabad | MTE',
    description:
      'Cantilever car parking shades with no front poles: 5.5 m standard arm, 2.4 m clearance, PVDF fabric, galvanized steel. Lahore, Islamabad, Rawalpindi, Karachi.',
    eyebrow: 'No front columns',
    h1: 'Cantilever Car Parking Shades',
    lead: `${sol('cantilever').desc}`,
    ogImage: '/images/hero.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: [
      { kind: 'solution', slug: 'cantilever', h2: 'Specifications and features' },
      {
        kind: 'compare',
        h2: 'Cantilever vs 4-post parking shade',
        headers: ['', 'Cantilever shade', '4-post shed'],
        rows: [
          ['Columns', 'All at the rear', 'Front and rear'],
          ['Front access', 'Completely open — no door dings', 'Front columns obstruct parking'],
          ['Turning and bay use', 'Full use of every bay', 'Columns reduce usable width'],
          ['Steel cost', 'Higher (counter-balanced arm)', 'Lower'],
          ['Best for', 'Villas in DHA and Bahria Town, offices, plazas', 'Budget or wide open plots'],
        ],
      },
      {
        kind: 'projects',
        h2: 'Cantilever projects',
        items: projectCards((p) => /cantilever/i.test(p.title + p.description)),
      },
      { kind: 'links', h2: 'Cantilever shades in your city', links: cityLinks('car-parking-shades', ['lahore', 'islamabad', 'rawalpindi', 'karachi'], 'Cantilever car parking shades') },
    ],
    faqs: pick([faqByQ(CANTI_FAQ), dhaFaq, lahoreCostFaq, faqByQ(FABRIC_FAQ)]),
  },
  {
    key: 'car-parking-shades-dha-lahore',
    path: '/car-parking-shades-dha-lahore',
    label: 'DHA Lahore',
    title: 'Car Parking Shades in DHA Lahore | Cantilever & Porch | MTE',
    description:
      'Cantilever car parking and porch shades for DHA Lahore Phase 1–9 & Raya, designed to DHA setback and height rules. Ferozepur Road workshop. Free survey.',
    eyebrow: 'DHA Lahore · Phase 1–9 & Raya',
    h1: 'Car Parking Shades in DHA Lahore',
    lead: `${company.name} designs and installs cantilever car parking shades, porch canopies and driveway shades for homes and commercial buildings across DHA Lahore Phase 1–9 and Raya. Our Lahore workshop is on Ferozepur Road, so site surveys in DHA are free and quick.`,
    ogImage: '/images/project_cantilever_parking.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades-lahore', 'Lahore'],
    blocks: pick<TopicBlock>([
      bylaws ? { kind: 'text', h2: bylaws.title, paras: [bylaws.desc] } : undefined,
      {
        kind: 'projects',
        h2: 'Our work in DHA',
        items: [
          ...projectCards((p) => /DHA/.test(p.title + p.description)),
          ...(lahore.localProjects ?? [])
            .filter((p) => /DHA/.test(p.location))
            .map((p) => ({ title: p.title, image: p.image, place: p.location, area: p.area, description: p.description })),
        ],
      },
      { kind: 'cityPrices', h2: 'Fabric options for DHA homes', cities: ['lahore'] },
      { kind: 'solution', slug: 'cantilever', h2: 'Cantilever shade specifications' },
      {
        kind: 'links',
        h2: 'Also in Lahore',
        links: [
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/car-parking-shade-price', 'Car parking shade cost guide'],
        ],
      },
    ]),
    faqs: pick([dhaFaq, lahoreCostFaq, faqByQ(CANTI_FAQ)]),
  },
  {
    key: 'car-parking-shades',
    path: '/car-parking-shades',
    label: 'Car Parking Shades',
    title: 'Car Parking Shades in Pakistan | Cantilever & Tensile | MTE',
    description:
      'Cantilever, pole parking, wall mounted, porch and commercial car parking shades in Lahore, Islamabad, Rawalpindi and Karachi. Heat proof, waterproof fabric.',
    eyebrow: 'Car parking shades',
    h1: 'Car Parking Shades in Pakistan',
    lead: `A car parking shade (also called a car parking shed) is a steel frame covered with tensioned PVC fabric that keeps sun, rain and dust off parked cars. For homes it is usually a wall-mounted or cantilever shade over 1 to 3 cars; for offices, plazas and hospitals it is a long cantilever or double-side run. ${company.name} designs, fabricates and installs car parking shades across Pakistan — from single-car porch shades to multi-bay cantilever canopies.`,
    ogImage: '/images/project_cantilever_parking.jpg',
    solutionSlug: 'cantilever',
    blocks: [
      { kind: 'links', h2: 'Car parking shades by city', links: [...cityLinks('car-parking-shades', ['lahore', 'islamabad', 'rawalpindi', 'karachi', 'faisalabad', 'multan', 'sialkot', 'peshawar'], 'Car parking shades'), ['/car-parking-shades-dha-lahore', 'Car parking shades in DHA Lahore']] },
      {
        kind: 'section',
        h2: 'Parking shades for homes, offices and plazas',
        paras: [
          'Homes: a wall-mounted or cantilever parking shade over the driveway, about 2.6 to 2.8 m wide per car and 5 to 5.5 m deep, with no posts in front of the gate. Use our free parking shed size calculator to estimate size and columns for your number of cars.',
          'Offices, plazas and hospitals: long cantilever runs along a boundary, or double-side frames with one central column line, so drive aisles stay clear. Apartment blocks and society car parks follow the same idea with numbered bays and committee approval.',
        ],
        items: [
          'Fabric we use: international grade PVC fabric, waterproof and heat proof.',
          'Structural warranty: up to 15 years.',
          'Free site survey and written quotation before any work starts.',
        ],
      },
      {
        kind: 'section',
        h2: 'Car parking shade ke fayde',
        items: [
          'Dhoop: shade parked gaari ko seedhi dhoop se bachata hai.',
          'Barish: PVC fabric waterproof hai, isliye paani gaari ke upar nahi girta.',
          'Gaari ki hifazat: dhool, patte aur gir ne wali cheezon se bachav.',
          'Jagah ka behtar istemal: driveway, porch ya boundary wall ke saath layout banta hai.',
        ],
      },
      { kind: 'links', h2: 'Agla qadam', links: [['/cantilever-car-parking-shades', 'Cantilever car parking shades'], ['/car-parking-shade-price', 'Car parking shade cost guide'], ['/car-parking-shed-size-calculator', 'Car parking shed size calculator']] },
      {
        kind: 'section',
        h2: 'Car parking shed types: fabric, cantilever or sheet roof',
        paras: [
          'A PVC tensile fabric shed is light, waterproof and keeps the space underneath cooler than a bare metal roof. A cantilever shed has no posts in front of the car, which suits narrow gates and wide doors. A steel frame with a polycarbonate or metal sheet roof is a common alternative, but it can be louder in rain and hotter underneath. A wall-mounted shed uses the boundary or house wall for one side, so it needs fewer posts if the wall is sound.',
          'Which one suits you depends on the driveway width, the wall, and how many cars you park. We confirm this at the free site survey.',
        ],
        items: [
          'What we need for your car parking shed quotation: the number of cars and the layout.',
          'Wall-mounted or freestanding, and whether the wall can carry load.',
          'Gate and door clearance, and photos of the driveway.',
          'Then we give a free site survey and a written quotation.',
        ],
      },
      { kind: 'solution', slug: 'cantilever', h2: 'Cantilever car parking shades' },
      { kind: 'cityPrices', h2: 'Fabric options', cities: ['lahore'] },
      {
        kind: 'projects',
        h2: 'Parking shade projects',
        items: projectCards((p) => /parking|driveway|cantilever/i.test(p.title)),
      },
      {
        kind: 'section',
        h2: 'Parking shade ki dekh bhaal: 3 kaam',
        items: [
          'Periodic cleaning: remove dust and leaves from the fabric regularly, with a soft brush and water.',
          'Tension check: if the fabric looks loose or a bolt is slack, tighten it early so water does not pool.',
          'Drainage: keep gutters and drains open so rain runs off the fabric edge.',
        ],
      },
      {
        kind: 'links',
        h2: 'Care and newer guides',
        links: [['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'], ['/blog/ev-charging-parking-shade', 'EV charging parking shade']],
      },
      { kind: 'links', h2: 'Guides', links: [['/car-parking-shed-size-calculator', 'Parking shed size calculator'], ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'], ['/blog/apartment-society-parking-shade-guide', 'Shades for apartment and society parking'], ['/blog/car-showroom-parking-shade-guide', 'Shades for car showrooms'], ['/projects', 'Our projects'], ['/car-parking-shade-price', 'What decides the price'], ['/cantilever-car-parking-shades', 'Cantilever vs 4-post shades'], ['/engineering', 'PVC vs PVDF vs HDPE fabric']] },
    ],
    faqs: [
      { question: 'Car parking shade ke liye free survey kab karwayein?', answer: 'Survey tab karwayein jab gate, wall ya driveway ka rukh tay karna ho. Survey mein measurements hote hain aur uske baad likhit quotation milta hai.' },
      ...pick([faqByQ(PRICE_FAQ), faqByQ(CANTI_FAQ), faqByQ(FABRIC_FAQ)]),
      { question: 'Parking shade ki dekh bhaal kaise karein?', answer: 'Periodic safai se fabric saaf rehta hai, tension aur bolts ki jaanch se dheeli jagah pakdi jati hai, aur drainage khula rakhna paani ko rokta hai. Tafseel maintenance guide mein hai.' },
      {
        question: 'What size parking shade do I need?',
        answer:
          'Allow about 2.6 to 2.8 m of width per car and 5 to 5.5 m of depth, so one car needs roughly 2.8 x 5.5 m and two cars about 5.5 x 5.5 m. The free size calculator gives a quick estimate; the final size is fixed at the site survey.',
      },
      {
        question: 'How many cars can one car parking shade cover?',
        answer:
          'One shade can cover one car or several in a row. For planning, allow about 2.6 x 5.5 m per sedan bay and 2.8 x 5.8 m per SUV bay, so two cars need about 5.2 x 5.5 m (sedans) and three cars about 7.8 x 5.5 m. Try the free car parking shed size calculator; the final layout is fixed at the free site survey.',
      },
    ],
  },
  {
    key: 'tensile-structures',
    path: '/tensile-structures',
    label: 'Tensile Structures',
    title: 'Tensile Structures Pakistan | Membrane Roofs & Canopies | MTE',
    description:
      'Tensile membrane roofs, entrance canopies, pool and walkway shades and marquee structures in Pakistan. PVDF and PTFE fabric, FEA-designed steel, free survey.',
    eyebrow: 'Tensile membrane structures',
    h1: 'Tensile Structures in Pakistan',
    lead: `A tensile structure is a roof or canopy made of tensioned fabric stretched over a steel frame, so the fabric carries load by being pulled tight instead of resting on beams. It is light, waterproof and column-efficient, which is why tensile fabric structures are used for car parks, entrances, walkways, pools and event areas. ${sol('tensile-roofs').desc}`,
    ogImage: '/images/commercial.jpg',
    solutionSlug: 'tensile-roofs',
    blocks: [
      {
        kind: 'section',
        h2: 'Tensile fabric structures: how they work',
        paras: [
          'Tensile fabric structures get their strength from shape. The fabric is curved in two directions and pulled tight against steel members, so wind and rain load travels through the membrane into the frame and foundations. A flat or loose fabric flaps and fails, which is why design, tension and slope matter more than fabric thickness alone.',
          'The fabric choice depends on the job: PVC coated polyester for most shades, PVDF top-coated fabric where longer colour life and self-cleaning matter, and PTFE for permanent landmark roofs. Read the full guide in What is a tensile structure?',
        ],
      },
      { kind: 'links', h2: 'Learn more', links: [['/blog/what-is-a-tensile-structure', 'What is a tensile structure?'], ['/pvc-fabric-shades', 'PVC fabric shades'], ['/blog/pvc-tensile-shade-explained', 'PVC tensile shade'], ['/blog/pvc-vs-pvdf-lifespan', 'PVC vs PVDF lifespan'], ['/blog/tensile-shed-kya-hai-urdu', 'tensile shed kya hai']] },
      {
        kind: 'section',
        h2: 'Tensile structure banwane se pehle kya tay karein',
        items: [
          'Use: car parking, porch, entrance, walkway ya event area. Use se shape tay hoti hai.',
          'Span aur height: khuli jagah ki lambai, chaurai aur unchai naap kar bhejein.',
          'Fabric: PVC ya PVDF, jo dhoop aur barish ke hisaab se munasib ho.',
          'Steel frame aur footings: frame aur foundation mitti aur load ke hisaab se design hote hain.',
          'Free site survey aur written quotation: survey ke baad likhit quotation milta hai.',
        ],
      },
      { kind: 'links', h2: 'Mazeed parhein', links: [['/car-porch-shades', 'Car porch shades'], ['/blog/house-entrance-gate-canopy', 'Tensile canopy for a house entrance gate']] },
      {
        kind: 'section',
        h2: 'Tensile shades for car parking and porches',
        paras: [
          'A tensile shade is the smaller, common form of a tensile structure: tensioned fabric on a steel frame, built for cars, porches and walkways. It uses the same fabric and steel principles as a large membrane roof, scaled to a driveway or an entrance.',
          'See our car parking shades and car porch shades for the common layouts, or ask for a free site survey.',
        ],
      },
      { kind: 'links', h2: 'Tensile shades for homes and offices', links: [['/car-parking-shades', 'Car parking shades'], ['/car-porch-shades', 'Car porch shades']] },
      { kind: 'links', h2: 'Tensile structures by city', links: [...cityLinks('tensile-structures', ['lahore', 'islamabad', 'rawalpindi'], 'Tensile structures')] },
      { kind: 'solution', slug: 'tensile-roofs', h2: 'Tensile membrane roofs and canopies' },
      { kind: 'solution', slug: 'pool-canopies', h2: 'Swimming pool and walkway shades' },
      { kind: 'solution', slug: 'marquee-canopies', h2: 'Marquee and banquet tensile canopies' },
      {
        kind: 'projects',
        h2: 'Tensile projects',
        items: projectCards((p) => /canopy|membrane|roof|walkway|pool/i.test(p.title)),
      },
    ],
    faqs: [
      { question: 'Tensile structure ka design kaun dekhta hai?', answer: 'Design ke liye steel frame, fabric aur foundation ko ek saath dekha jata hai. MTE ki engineering team free site survey ke baad design aur likhit quotation deti hai.' },
      ...pick([faqByQ(FABRIC_FAQ), faqByQ(AFFECTS_FAQ)]),
      {
        question: 'Tensile structure kin jagahon par lagta hai?',
        answer: 'Tensile structure car parking, ghar ke porch, building ke entrance, walkway, swimming pool aur marquee ya event area par lagta hai. Har jagah ke liye shape, steel aur fabric free site survey ke baad tay hote hain.',
      },
      {
        question: 'Is a tensile shade the same as a tensile structure?',
        answer:
          'A tensile shade is the smaller, common form of a tensile structure: the same tensioned fabric on a steel frame, used for car parking, porches and walkways. Larger tensile structures cover entrances, pools and event areas. See our guide to PVC tensile shades for the shade version.',
      },
    ],
  },
  {
    key: 'industrial-sheds',
    path: '/industrial-sheds',
    label: 'Industrial Sheds',
    title: 'Industrial Sheds in Pakistan | Factory & Warehouse Sheds | MTE',
    description:
      'Pre-engineered factory, warehouse and dairy steel sheds in Pakistan: portal frames, PU sandwich panels, crane runway beams. Turnkey design and erection.',
    eyebrow: 'Pre-engineered steel buildings',
    h1: 'Industrial Steel Sheds in Pakistan',
    lead: `${sol('industrial-sheds').desc}`,
    ogImage: '/images/project_industrial_warehouse.jpg',
    solutionSlug: 'industrial-sheds',
    blocks: [
      { kind: 'links', h2: 'Industrial sheds by city', links: cityLinks('industrial-sheds', ['lahore', 'islamabad', 'rawalpindi'], 'Industrial sheds') },
      { kind: 'links', h2: 'Dairy and farm sheds', links: [['/blog/dairy-farm-shed-design-guide', 'Dairy farm shed design guide']] },
      { kind: 'solution', slug: 'industrial-sheds', h2: 'Specifications and scope' },
      {
        kind: 'bullets',
        h2: 'Types of industrial sheds we build',
        items: [
          'Factory and manufacturing sheds with rigid portal frames and crane runway beams',
          'Storage warehouses and distribution centres with clear-span bays',
          'Dairy farm sheds with ridge ventilation and polycarbonate daylighting',
          'Insulated buildings with PU sandwich panels or prepainted GI sheet roofing',
        ],
      },
      {
        kind: 'text',
        h2: 'From survey to erection',
        paras: [
          'Every shed starts with a free site survey. Our engineers prepare the structural design to British Standard BS 5950 and AISC, with seismic and wind loads checked against the Pakistan Building Code.',
          'Steel members are fabricated in our own workshop, then erected on site by our crews, so one team is responsible from drawings to handover.',
        ],
      },
      {
        kind: 'text',
        h2: 'Industrial shed cost',
        paras: [
          `Shed prices depend on covered area, clear span, eave height, crane loads and the roofing and cladding system (PPGI sheet or PU sandwich panels). After a free site survey our engineers send a detailed quotation with steel tonnage and specifications. Call or WhatsApp ${company.phoneFormatted}.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'What is included in an industrial steel shed from MTE?',
        answer: `${sol('industrial-sheds').desc} Typical scope: ${sol('industrial-sheds').features.slice(0, 4).join('; ')}.`,
      },
      {
        question: 'What does clear span mean in an industrial shed?',
        answer: 'Clear span is the width of the shed floor that has no columns in it. A wider clear span gives more room for machines, racking and vehicles, and it also changes the frame and foundation design.',
      },
      {
        question: 'What eave height should a warehouse with a forklift or racking have?',
        answer: 'Plan the eave height from the tallest thing that must move or stand under it, such as a raised forklift mast, the top pallet on the racking or a truck being loaded, plus working clearance. Our engineers confirm the height after the free site survey.',
      },
      {
        question: 'Industrial shed ke quotation ke liye kya batayein?',
        answer: 'Plot ka naap, shed ka istemaal, clear span, eave height, darwazon ki jagah aur crane ya forklift ho to us ki detail batayein. Is ke baad free site survey hota hai aur likhit quotation milti hai.',
      },
      {
        question: 'Do you build industrial sheds outside Lahore?',
        answer: `Yes. We design and erect factory, warehouse and dairy sheds across Pakistan, with dedicated pages for Lahore, Islamabad and Rawalpindi. Call or WhatsApp ${company.phoneFormatted} for a free site survey.`,
      },
    ],
  },
];

const rwp = locations.rawalpindi;
const bahriaFaq = rwp.faqs?.find((f) => /Bahria/.test(f.question));
const rwp2CarFaq = rwp.faqs?.find((f) => /2-car/.test(f.question));
const MAINT_FAQ = 'What maintenance does a tensile structure require?';
const WARRANTY_FAQ = 'Do you offer a warranty?';
const INSTALL_FAQ = 'How long does installation take?';
const QUOTE_FAQ = 'How do I get a quote?';
const HDPE_PVC_FAQ = 'How do I choose between HDPE and PVC?';
const fiberglassFaq = lahore.faqs?.find((f) => /fiberglass/i.test(f.question));
const hailFaq = locations.islamabad.faqs?.find((f) => /hail/i.test(f.question));

export const MORE_TOPICS: TopicDef[] = [
  {
    key: 'car-porch-shades',
    path: '/car-porch-shades',
    label: 'Car Porch Shades',
    title: 'Car Porch, Garage & Wall Mounted Shades | Lahore & Islamabad',
    description:
      'Tensile car porch shades for 1–4 cars: cantilever or post-supported, HDPE, PVC or PVDF fabric, galvanized steel. Waterproof and heat proof.',
    eyebrow: 'Residential car porch',
    h1: 'Car Porch Shades for Homes',
    lead: `A car porch shade from ${company.name} keeps one to four cars out of the sun and rain with a tensile fabric roof on a galvanized steel frame. For most homes we recommend a cantilever design, so no front poles block the gate or car doors; HDPE shade cloth suits budget porches and German PVC coated fabric or PVDF suits waterproof, long-life porches.`,
    ogImage: '/images/hero.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: [
      {
        kind: 'section',
        h2: 'Car parking shade for home: which design fits your plot',
        items: [
          'Narrow driveway or small plot: a wall-mounted shade keeps the driveway clear.',
          'Wide frontage or larger plot: a cantilever or post-supported porch gives a clean look and free access.',
          'Two cars side by side: allow about 5.2 to 5.6 m of width and keep columns away from the gate swing.',
          'Not sure of your size? Use the free calculator, or read the porch design guide.',
        ],
      },
      {
        kind: 'section',
        h2: 'What we check at a Lahore porch survey',
        items: [
          'Gate swing and car door opening, so columns stay clear of them.',
          'Driveway slope and where rainwater will drain.',
          'Wall or footing strength if the shade is wall-mounted or cantilevered.',
          'Fabric choice for your sun and rain exposure, then a written quotation.',
        ],
      },
      {
        kind: 'section',
        h2: 'Car porch ka coverage kaise plan karein',
        items: [
          'Door opening: check that the car doors open fully under the lower edge without touching a column.',
          'Turning space: leave room to reverse and turn in the bay, especially on a narrow plot.',
          'Sun side: the side that gets the afternoon sun decides where the fabric needs more cover.',
          'Drainage: set the slope so rain runs away from the gate and the entrance steps. Exact size is confirmed at the free survey.',
        ],
      },
      {
        kind: 'links',
        h2: 'New guides for porch and entrance',
        links: [['/blog/house-entrance-gate-canopy', 'Tensile canopy for a house entrance gate'], ['/blog/car-shade-installation-process', 'Car shade installation process']],
      },
      {
        kind: 'links',
        h2: 'Plan your porch',
        links: [['/car-parking-shed-size-calculator', 'Car parking shed size calculator'], ['/blog/car-porch-shade-designs', 'Car porch shade designs'], ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'], ['/blog/sail-shade-garden-lahore', 'Sail shade for a garden or lawn']],
      },
      {
        kind: 'section',
        h2: 'Porch shade ki dekh bhaal aur inspection',
        items: [
          'Fabric ko naram brush ya kapre, pani aur halke sabun se saaf karein; tez chemical istemaal na karein.',
          'Fabric dheela lage ya us par pani kharra ho to tension check karwayein.',
          'Gutter aur pani ke raaste se patte aur mitti nikalein, khas tor par monsoon se pehle.',
          'Bolts, base plates aur steel ke paint ko dekhein; zang ya dheela joint nazar aaye to call karein.',
        ],
      },
      { kind: 'links', h2: 'Maintenance guide', links: [['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide']] },
      { kind: 'cityPrices', h2: 'Fabric options for car porches', intro: 'HDPE is the usual choice for a budget porch; PVC and PVDF are fully waterproof.', cities: ['lahore'] },
      { kind: 'solution', slug: 'cantilever', h2: 'Cantilever porch shade specifications' },
      { kind: 'projects', h2: 'Residential porch and driveway work', items: projectCards((p) => p.type === 'Residential' && /driveway|villa|porch/i.test(p.title)) },
      { kind: 'links', h2: 'Related', links: [['/cantilever-car-parking-shades', 'Cantilever car parking shades'], ['/car-parking-shade-price', 'Car parking shade cost guide'], ['/car-parking-shades-dha-lahore', 'Car parking shades in DHA Lahore'], ['/car-parking-shades-bahria-town', 'Car parking shades in Bahria Town']] },
    ],
    faqs: [
      ...pick([lahoreCostFaq, rwp2CarFaq, faqByQ(HDPE_PVC_FAQ), faqByQ(CANTI_FAQ)]),
      { question: 'Car porch ke liye kitni jagah chahiye?', answer: 'Car ki door opening, mudne ki jagah, dhoop ka rukh aur paani ka rukh dekh kar jagah tay hoti hai. Exact size free survey mein confirm hota hai.' },
      {
        question: 'Which car parking shade is best for a home?',
        answer: 'Wall-mounted suits narrow driveways, while cantilever or post-supported porches suit wider frontages. Our engineers check the wall, gate and driveway width at the free site survey before recommending one.',
      },
      {
        question: 'Do you make car porch shades in Lahore?',
        answer: 'Yes. We build car porch shades in Lahore from our Ferozepur Road workshop. Every job starts with a free site survey, and you receive a written quotation before any work begins.',
      },
    ],
  },
  {
    key: 'car-parking-shades-bahria-town',
    path: '/car-parking-shades-bahria-town',
    label: 'Bahria Town',
    title: 'Car Parking Shades in Bahria Town Lahore & Islamabad | MTE',
    description:
      'Cantilever car parking and porch shades in Bahria Town Lahore, Bahria Town Islamabad/Rawalpindi (Phase 1–8, Safari Valley) built to Bahria setback rules.',
    eyebrow: 'Bahria Town · Lahore & Islamabad/Rawalpindi',
    h1: 'Car Parking Shades in Bahria Town',
    lead: `${company.name} installs cantilever car parking shades and porch canopies in Bahria Town Lahore and in Bahria Town Islamabad/Rawalpindi, from Phase 1 to Phase 8 and Safari Valley. Free site surveys are available in both cities.`,
    ogImage: '/images/project_cantilever_parking.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: pick<TopicBlock>([
      bylaws ? { kind: 'text', h2: bylaws.title, paras: [bylaws.desc] } : undefined,
      { kind: 'cityPrices', h2: 'Fabric options', cities: ['lahore'] },
      { kind: 'solution', slug: 'cantilever', h2: 'Cantilever shade specifications' },
      { kind: 'links', h2: 'City pages', links: [['/car-parking-shades-lahore', 'Car parking shades in Lahore'], ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'], ['/car-parking-shades-rawalpindi', 'Car parking shades in Rawalpindi'], ['/car-porch-shades', 'Car porch shades']] },
    ]),
    faqs: pick([bahriaFaq, rwp2CarFaq, lahoreCostFaq, faqByQ(CANTI_FAQ)]),
  },
  {
    key: 'swimming-pool-shades',
    path: '/swimming-pool-shades',
    label: 'Swimming Pool & Walkway Shades',
    title: 'Swimming Pool Shades & Walkway Canopies in Pakistan | MTE',
    description:
      'Tensile swimming pool shades and covered walkways: 95%+ UV block, stainless fittings for chlorinated air, HDPE or PVDF fabric. Lahore, Islamabad, Rawalpindi.',
    eyebrow: 'Pools · Walkways · Entrances',
    h1: 'Swimming Pool Shades and Walkway Canopies',
    lead: `${sol('pool-canopies').desc}`,
    ogImage: '/images/luxury_pool.jpg',
    solutionSlug: 'pool-canopies',
    breadcrumbParent: ['/tensile-structures', 'Tensile Structures'],
    blocks: [
      { kind: 'solution', slug: 'pool-canopies', h2: 'Specifications and features' },
      { kind: 'projects', h2: 'Pool and walkway projects', items: projectCards((p) => /pool|walkway|entrance/i.test(p.title)) },
      { kind: 'cityPrices', h2: 'Fabric options', cities: ['lahore'] },
      { kind: 'links', h2: 'Guides', links: [['/blog/swimming-pool-shade-guide', 'Swimming pool shade design guide'], ['/blog/hospital-parking-and-walkway-shades', 'Hospital walkway canopies']] },
      { kind: 'links', h2: 'By city', links: cityLinks('tensile-structures', ['lahore', 'islamabad', 'rawalpindi'], 'Tensile structures') },
    ],
    faqs: pick([faqByQ(FABRIC_FAQ), faqByQ(MAINT_FAQ), faqByQ(INSTALL_FAQ)]),
  },
  {
    key: 'tensile-marquee-structures',
    path: '/tensile-marquee-structures',
    label: 'Tensile Marquee Structures',
    title: 'Tensile Marquee & Banquet Hall Structures in Pakistan | MTE',
    description:
      'Permanent tensile marquee and banquet canopies for marriage lawns: pillar-free floors, blockout PVDF, HVAC and chandelier load points. Lahore and Islamabad.',
    eyebrow: 'Marriage lawns · Banquet halls',
    h1: 'Tensile Marquee and Banquet Structures',
    lead: `${sol('marquee-canopies').desc}`,
    ogImage: '/images/commercial.jpg',
    solutionSlug: 'marquee-canopies',
    breadcrumbParent: ['/tensile-structures', 'Tensile Structures'],
    blocks: [
      { kind: 'solution', slug: 'marquee-canopies', h2: 'Specifications and features' },
      { kind: 'links', h2: 'By city', links: cityLinks('tensile-structures', ['lahore', 'islamabad', 'rawalpindi'], 'Tensile structures') },
    ],
    faqs: pick([faqByQ(FABRIC_FAQ), faqByQ(QUOTE_FAQ), faqByQ(WARRANTY_FAQ)]),
  },
  {
    key: 'padel-court-shades',
    path: '/padel-court-shades',
    label: 'Padel Court Shades',
    title: 'Padel Court Shades & Sports Arena Roofs in Pakistan | MTE',
    description:
      'Covered padel courts and multi-sport arena roofs: clear-span steel arch trusses with weatherproof tensile membrane. 1,800 m² Lahore arena built. Free survey.',
    eyebrow: 'Padel · Futsal · Multi-sport',
    h1: 'Padel Court Shades and Sports Arena Roofs',
    lead: `${company.name} covers padel courts and multi-sport arenas with clear-span structural steel arch trusses and weatherproof tensile membrane, so play continues through summer sun and monsoon rain. Our largest sports roof so far is a 1,800 m² padel and multi-sport arena in Lahore.`,
    ogImage: '/images/project_sports_arena.jpg',
    solutionSlug: 'tensile-roofs',
    breadcrumbParent: ['/tensile-structures', 'Tensile Structures'],
    blocks: [
      { kind: 'projects', h2: 'Sports roof project', items: projectCards((p) => /padel|sport|arena/i.test(p.title)) },
      { kind: 'solution', slug: 'tensile-roofs', h2: 'Long-span tensile roof specifications' },
      { kind: 'links', h2: 'Guides', links: [['/blog/padel-court-roof-guide', 'Padel court roof: what decides the cost']] },
      { kind: 'links', h2: 'By city', links: cityLinks('tensile-structures', ['lahore', 'islamabad', 'rawalpindi'], 'Tensile structures') },
    ],
    faqs: pick([faqByQ(FABRIC_FAQ), faqByQ(INSTALL_FAQ), faqByQ(QUOTE_FAQ)]),
  },
  {
    key: 'pvc-fabric-shades',
    path: '/pvc-fabric-shades',
    label: 'PVC Fabric Shades',
    title: 'PVC Fabric Shades & PVC Tensile Sheds | Lahore, Islamabad',
    description:
      'PVC tensile fabric shades and sheds for car parking, porches, schools, mosques and plazas in Lahore and Islamabad. Heat proof, waterproof, own workshops.',
    eyebrow: 'PVC tensile fabric',
    h1: 'PVC Fabric Shades and PVC Tensile Sheds',
    lead: `A PVC fabric shade is PVC tensile fabric — a coated polyester fabric — stretched over a steel frame. It is waterproof, reflects most of the sun’s heat and stays quiet in rain, which is why it is the most popular choice for car parking sheds, porches and courtyards in Pakistan. ${company.name} fabricates PVC tensile sheds at its own workshops in Lahore (Ferozepur Road) and Islamabad (G-12/4) and installs them across Pakistan.`,
    ogImage: '/images/detail.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/tensile-structures', 'Tensile Structures'],
    blocks: [
      {
        kind: 'section',
        h2: 'PVC tensile fabric sheet: what you are buying',
        paras: [
          'People often call the fabric a PVC tensile sheet or PVC sheet shade. It is the same material: a woven polyester base coated with PVC and sold by the roll, then cut, welded and tensioned onto a steel frame. It is not the rigid sheet used for roofing, and it is not shade net.',
          'When you compare offers, ask for the fabric grade, the roll weight, whether seams are welded, and how the fabric is fixed to the frame, because these decide how long the shade stays tight.',
        ],
      },
      {
        kind: 'section',
        h2: 'What is PVC tensile fabric?',
        paras: [
          'PVC tensile fabric is a strong woven polyester base coated on both sides with PVC. The coating makes it waterproof and protects it from UV; a top lacquer helps it shed dust and keep its colour. Thicker, better-coated grades last longer and stay tight on the frame.',
          'Our international-grade PVC fabric is heat proof and waterproof and is designed for long service with basic care.',
        ],
      },
      {
        kind: 'bullets',
        h2: 'Where PVC fabric shades are used',
        items: [
          'Car parking sheds: cantilever, pole parking and wall mounted.',
          'Car porch and garage shades for homes.',
          'Mosque courtyards, school assembly grounds and walkways.',
          'Restaurant rooftops, cafes and food courts.',
          'Swimming pool and padel court covers.',
          'Plaza, hospital and office drop-off canopies.',
          'Marquee and event structures.',
        ],
      },
      {
        kind: 'compare',
        h2: 'PVC vs HDPE vs fiberglass sheet',
        headers: ['', 'PVC fabric', 'HDPE shade net', 'Fiberglass sheet'],
        rows: [
          ['Rain', 'Waterproof', 'Rain passes through', 'Waterproof'],
          ['Heat underneath', 'Cool (reflects sun)', 'Cool (breathable)', 'Hot (traps heat)'],
          ['Noise in rain', 'Quiet', 'Quiet', 'Loud'],
          ['Look', 'Clean, modern shapes', 'Simple', 'Flat panels'],
          ['Best for', 'Parking, porches, courtyards', 'Play areas, nurseries', 'Low-budget covers'],
        ],
      },
      {
        kind: 'section',
        h2: 'PVC fabric shades in Lahore and Islamabad',
        paras: [
          'In Lahore, PVC is chosen for its heat reflection and monsoon protection; we fabricate at our Ferozepur Road workshop and install across DHA, Bahria Town, Gulberg, Johar Town and the rest of the city.',
          'In Islamabad and Rawalpindi, PVC is tensioned with more slope so heavy rain and hail slide off; these jobs are run from our G-12/4 workshop.',
        ],
        items: [],
      },
      {
        kind: 'section',
        h2: 'PVC tensile fabric vs “PVC sheet”: same thing?',
        paras: [
          'Many buyers ask for a “PVC sheet” or “tarpal” shade. In tensile work this usually means PVC tensile fabric: a flexible woven polyester base coated with PVC, cut to pattern, welded and stretched tight on steel. It is different from a rigid plastic sheet or a cheap loose tarpaulin, which sag, flap in wind and collect water.',
          'If a quotation only says “PVC sheet”, ask whether it is coated tensile fabric, how the seams are joined (welded is best) and how the edges are tensioned to the frame.',
        ],
      },
      {
        kind: 'section',
        h2: 'How to check PVC fabric quality',
        items: [
          'Ask for the fabric brand and grade in writing, not just “PVC”.',
          'Look at the coating: good fabric has an even, smooth surface on both sides.',
          'Check the seams: they should be welded, not just stitched.',
          'Ask about fabric colour options and how the colour holds up in sun.',
          'Get the warranty on fabric and on steel in writing.',
        ],
        after: [`For a free survey and fabric samples, call or WhatsApp ${company.phoneFormatted}.`],
      },
      {
        kind: 'bullets',
        h2: 'PVC fabric shade ke fayde',
        items: [
          'Waterproof: barish ka pani fabric ki satah par tikta nahi, isliye chhat aur gaari dono sukhi rehti hain.',
          'Heat proof: yeh fabric garmi ke mausam mein bhi apni kaam karne ki salahiyat rakhta hai.',
          'International grade PVC fabric use hota hai.',
          'Structural warranty up to 15 years, aur warranty ki shartein likhi hui quotation mein di jaati hain.',
          'Free site survey aur written quotation: size aur fabric ka faisla pehle dekh kar kiya jaata hai.',
        ],
      },
      {
        kind: 'links',
        h2: 'PVC fabric ki qeemat ka andaza',
        links: [['/car-parking-shade-price', 'Car parking shade cost guide']],
      },
      {
        kind: 'links',
        h2: 'PVC fabric shade kahan kahan lagta hai',
        links: [
          ['/car-parking-shades', 'Car parking shades for cars and driveways'],
          ['/car-porch-shades', 'Car porch shades for the front of the house'],
          ['/industrial-sheds', 'Industrial sheds for factories and godowns'],
          ['/blog/house-entrance-gate-canopy', 'Gate canopy for a house entrance'],
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-lahore', 'PVC car parking shades in Lahore'],
          ['/car-parking-shades-islamabad', 'PVC car parking shades in Islamabad'],
          ['/car-porch-shades', 'Car porch and wall mounted shades'],
          ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE fabric'],
          ['/blog/tensile-shade-maintenance-guide', 'How to clean PVC fabric'],
          ['/blog/pvc-tensile-shade-explained', 'What a PVC tensile shade should include'],
          ['/blog/tensile-shed-kya-hai-urdu', 'tensile shed kya hai'],
          ['/blog/apartment-society-parking-shade-guide', 'PVC shades for apartment and society parking'],
          ['/blog/rooftop-water-tank-solar-inverter-shade', 'Rooftop water tank and inverter shade'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Is PVC tensile sheet the same as PVC fabric?',
        answer: 'Yes, in shade work the two names mean the same thing: coated polyester tensile fabric supplied in rolls and tensioned over a steel frame. It is different from rigid roofing sheet and from HDPE shade net, which lets rain through.',
      },
      {
        question: 'Is PVC fabric shade waterproof?',
        answer: 'Yes. Coated PVC fabric is fully waterproof, unlike HDPE shade net, which lets rain pass through.',
      },
      {
        question: 'PVC fabric shade kitne saal chalta hai?',
        answer:
          'Hamara international PVC fabric heat proof aur waterproof hai aur lambi umar ke liye, theek dekh bhaal ke saath banaya gaya hai.',
      },
      {
        question: 'Do you make PVC tensile sheds in Lahore and Islamabad?',
        answer:
          'Yes. We fabricate at our own workshops in Lahore (Salman Park, Ashiana Road, Ferozepur Road) and Islamabad (G-12/4, near Suzuki Stop) and install across Pakistan.',
      },
      {
        question: 'Is PVC tensile sheet the same as PVC fabric?',
        answer:
          'Usually yes. What people call a “PVC sheet” in shades is PVC tensile fabric: a coated polyester fabric that is welded and stretched tight on a steel frame, not a rigid plastic sheet or loose tarpaulin.',
      },
      {
        question: 'What decides PVC tensile fabric price in Pakistan?',
        answer:
          'Four things: the fabric grade and coating, the size of the shade, the steel frame, and the installation on your site. We do not quote by phone. A free site survey comes first, then a written quotation.',
      },
      {
        question: 'PVC fabric aur HDPE mein kya farq hai?',
        answer:
          'PVC fabric waterproof hota hai aur barish se bachata hai. HDPE ek jaali (net) hai jo dhoop rokti hai aur hawa guzarne deti hai, lekin barish ka pani neeche aa jata hai.',
      },
    ],
  },
  // ---------------- Blog ----------------
  {
    key: 'blog',
    path: '/blog',
    label: 'Blog',
    title: 'Tensile Shade & Car Parking Shade Guides | MTE Blog',
    description: 'Practical guides on car parking shade costs, designs, fabrics, lifespan and choosing a tensile shade company in Pakistan.',
    eyebrow: 'Guides',
    h1: 'Guides: Car Parking Shades and Tensile Structures',
    lead: 'Plain answers to the questions clients in Lahore, Islamabad and Rawalpindi ask most, written by our engineering team.',
    ogImage: '/images/detail.jpg',
    blocks: [
      {
        kind: 'links',
        h2: 'Articles',
        links: [
          ['/car-parking-shade-price', 'Car Parking Shade Price: What Decides the Cost'],
          ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE: Which Tensile Fabric Should You Choose?'],
          ['/blog/how-long-does-a-tensile-shade-last', 'How Long Does a Tensile Shade Last in Pakistan?'],
          ['/blog/how-to-choose-a-tensile-shade-company', 'How to Choose a Tensile Shade Company: 10 Checks'],
          ['/cantilever-car-parking-shades', 'Cantilever vs 4-Post Car Parking Shades'],
          ['/blog/car-parking-shade-designs-pakistan', 'Car Parking Shade Designs: 7 Types Explained'],
          ['/blog/car-parking-shade-size-guide', 'Car Parking Shade Size Guide (1, 2, 4, 10 Cars)'],
          ['/blog/tensile-vs-fiberglass-vs-polycarbonate-shades', 'Tensile vs Fiberglass vs Polycarbonate'],
          ['/blog/can-tensile-shades-survive-storms', 'Can Tensile Shades Survive Storms and Hail?'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile Shade Maintenance Guide'],
          ['/blog/car-shade-approval-dha-lda-cda', 'Do You Need DHA, LDA or CDA Approval?'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking Shades for Plazas, Hospitals & Societies'],
          ['/blog/factory-shed-roof-leak-repair', 'Factory Shed Roof Leak Repair'],
          ['/blog/rooftop-parking-shade-plaza', 'Rooftop Parking Shade for Plazas'],
          ['/blog/what-is-a-tensile-structure', 'What Is a Tensile Structure?'],
          ['/blog/peb-vs-conventional-steel-vs-rcc-sheds', 'PEB vs Conventional Steel vs RCC'],
          ['/blog/dairy-farm-shed-design-guide', 'Dairy Farm Shed Design Guide'],
          ['/blog/warehouse-shed-construction-guide', 'Warehouse Shed Construction: Step by Step'],
          ['/blog/wall-mounted-car-shade-guide', 'Wall Mounted Car Shade Guide'],
          ['/blog/pole-parking-shed-guide', 'Pole Parking Shed: 2-Post vs 4-Post'],
          ['/blog/car-porch-shade-designs', 'Car Porch Shade Designs'],
          ['/blog/heat-proof-shade-lahore', 'Heat Proof Shade for Lahore Summer'],
          ['/blog/restaurant-rooftop-tensile-shade', 'Restaurant Rooftop Tensile Shade in Lahore'],
          ['/blog/hospital-parking-and-walkway-shades', 'Hospital Parking and Walkway Shades'],
          ['/blog/padel-court-roof-guide', 'Padel Court Roof: What Decides the Cost'],
          ['/blog/swimming-pool-shade-guide', 'Swimming Pool Shade Design Guide'],
          ['/blog/tensile-marquee-vs-steel-hall', 'Tensile Marquee vs Steel Hall'],
          ['/blog/bahria-town-car-shade-guide', 'Car Shade in Bahria Town Lahore'],
          ['/blog/hail-proof-car-shade-islamabad', 'Hail Proof Car Shade in Islamabad'],
          ['/blog/pvc-fabric-colours-guide', 'PVC Fabric Colours for Car Shades'],
          ['/blog/tensile-fabric-replacement-guide', 'Tensile Fabric Replacement: Re-Tension, Repair or Replace?'],
          ['/blog/car-shade-foundation-guide', 'Car Shade Foundation Design'],
          ['/blog/galvanized-vs-painted-steel-frame', 'Galvanized vs Painted Steel Frames'],
          ['/blog/tensile-shapes-explained', 'Dome, Hyper, Pyramid: Tensile Shapes Explained'],
          ['/blog/school-shades-islamabad-rawalpindi', 'School Canopies in Islamabad & Rawalpindi'],
          ['/blog/mosque-shed-lahore', 'Mosque Shed in Lahore'],
          ['/blog/factory-shed-design-lahore', 'Factory Shed Design in Lahore'],
          ['/blog/cold-storage-shed-guide', 'Cold Storage Shed Guide'],
          ['/blog/monsoon-shade-checklist', 'Pre-Monsoon Car Shade Checklist'],
          ['/blog/pvc-vs-pvdf-lifespan', 'PVC vs PVDF Fabric: How Long Each Lasts'],
          ['/blog/car-parking-shade-lahore-urdu', 'کار پارکنگ شیڈ لاہور (اردو)'],
          ['/blog/tensile-shed-kya-hai-urdu', 'ٹینسائل شیڈ کیا ہے؟ (اردو)'],
          ['/blog/industrial-shed-urdu', 'انڈسٹریل شیڈ رہنمائی (اردو)'],
          ['/blog/sandwich-panel-vs-ppgi-roof', 'Sandwich Panel vs PPGI Sheet Roof'],
          ['/blog/extend-existing-factory-shed', 'How to Extend an Existing Factory Shed'],
          ['/blog/commercial-parking-shades-islamabad', 'Parking Shades for Offices & Plazas in Islamabad'],
          ['/blog/car-shade-karachi-coastal-guide', 'Car Parking Shades in Coastal Karachi'],
          ['/blog/tensile-vs-concrete-porch', 'Tensile Shade vs Concrete Porch'],
          ['/blog/double-car-shade-size-guide', 'Double Car Shade Size Guide'],
          ['/blog/mosque-shade-guide', 'Mosque Shade (Sahn Shed) Guide'],
          ['/blog/school-shade-structures-guide', 'School Shade Structures Guide'],
          ['/blog/pvc-tensile-shade-explained', 'PVC Tensile Shade: What to Check'],
          ['/blog/iron-shed-vs-steel-structure', 'Iron Shed or Engineered Steel Shed?'],
          ['/blog/motorcycle-parking-shed-guide', 'Motorcycle Parking Sheds for Staff'],
          ['/blog/shop-front-awning-shade-guide', 'Shop Front Awning and Shade Guide'],
          ['/blog/petrol-pump-forecourt-canopy-guide', 'Petrol Pump Forecourt Canopy Guide'],
          ['/blog/industrial-shed-sundar-estate', 'Industrial Shed in Sundar Industrial Estate, Lahore'],
          ['/blog/godown-shed-rawalpindi', 'Godown Shed in Rawalpindi and Islamabad'],
          ['/blog/nursery-plant-sales-shade', 'Shade for Nursery and Plant Sales Areas'],
          ['/blog/car-shade-sloping-driveway', 'Car Shade on a Sloping Driveway'],
          ['/blog/tensile-shade-water-ponding-fix', 'Tensile Shade Water Ponding: Causes and Fixes'],
          ['/blog/car-shade-flapping-fix', 'Car Shade Flapping in Wind: Causes and Fixes'],
          ['/blog/bus-and-van-shelter-shades', 'Bus and Van Shelter Shades'],
          ['/blog/hotel-guest-house-parking-shade', 'Hotel and Guest House Parking Shade'],
          ['/blog/car-parking-shade-price-urdu', 'کار پارکنگ شیڈ کی قیمت کیسے طے ہوتی ہے (اردو)'],
        ],
      },
    ],
    faqs: [],
  },
  {
    key: 'blog-fabrics',
    article: { published: '2026-11-26', updated: '2026-11-26', readMins: 5 },
    path: '/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric',
    label: 'PVC vs PVDF vs HDPE',
    title: 'PVC vs PVDF vs HDPE Tensile Fabric: Which Is Best? | MTE',
    description: 'Compare HDPE, PVC, PVDF and PTFE shade fabrics: lifespan, waterproofing, weight, fire rating and best uses in Pakistan.',
    eyebrow: 'Guide · Fabrics',
    h1: 'PVC vs PVDF vs HDPE: Which Tensile Fabric Should You Choose?',
    lead: 'HDPE is the lower-cost option and breathable but not waterproof, with a shorter service life; PVC is fully waterproof and built for longer service; PVDF adds a self-cleaning top coat for longer-term use; PTFE glass-fibre suits landmark roofs. For most homes HDPE or PVC is enough; for offices, plazas and premium villas PVDF is good long-term value.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    blocks: [
      {
        kind: 'compare',
        h2: 'Fabric comparison',
        headers: ['Fabric', 'Origin', 'Lifespan', 'Weight', 'Fire rating', 'Typical uses'],
        rows: engineeringFabrics.map((f) => [f.name, f.origin, f.lifespan, f.weight, f.fire, f.uses]),
      },
      { kind: 'cityPrices', h2: 'Lifespan and warranty by fabric', cities: ['lahore'] },
      {
        kind: 'bullets',
        h2: 'Which fabric for which job',
        items: [
          'Budget car porch, garden or play area where some rain can pass through: HDPE shade cloth.',
          'Home or office parking that must stay dry: German PVC coated fabric.',
          'Commercial plazas, premium villas and anything you want to keep looking new for the long term: PVDF.',
          'Stadiums, airports and landmark roofs: PTFE glass-fibre membrane.',
        ],
      },
    ],
    faqs: pick([faqByQ(FABRIC_FAQ), faqByQ(HDPE_PVC_FAQ), fiberglassFaq]),
  },
  {
    key: 'blog-lifespan',
    article: { published: '2026-11-26', updated: '2026-11-26', readMins: 5 },
    path: '/blog/how-long-does-a-tensile-shade-last',
    label: 'How Long Does a Tensile Shade Last',
    title: 'How Long Does a Tensile Shade Last in Pakistan? | MTE',
    description: 'How long a tensile shade lasts depends on fabric grade, tension, steel finish and upkeep. See how heat, UV, dust and monsoon affect it in Lahore and Islamabad.',
    eyebrow: 'Guide · Lifespan',
    h1: 'How Long Does a Tensile Shade Last in Pakistan?',
    lead: 'A well-built tensile shade gives the shortest fabric life with HDPE shade cloth, longer with PVC, and longer-term service with PVDF and PTFE. The steel frame lasts much longer than the fabric when it is hot-dip galvanized and painted, so at the end of the fabric life you usually replace only the membrane.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    blocks: pick<TopicBlock>([
      { kind: 'cityPrices', h2: 'Lifespan and warranty by fabric', intro: 'Lifespan and warranty for each fabric grade:', cities: ['lahore'] },
      lahore.climateChallenge ? { kind: 'text', h2: "What Lahore's climate does to a shade", paras: [lahore.climateChallenge] } : undefined,
      locations.islamabad.climateChallenge ? { kind: 'text', h2: "Islamabad and Rawalpindi: storms and hail", paras: [locations.islamabad.climateChallenge] } : undefined,
      {
        kind: 'bullets',
        h2: 'How to make a shade last longer',
        items: [
          'Choose galvanized steel with a proper paint system, not plain painted pipe.',
          'Pick the fabric grade for the job — HDPE will not last like PVDF.',
          'Keep the fabric correctly tensioned; loose fabric flaps and wears in storms.',
          'Wash dust off the membrane with plain water; avoid harsh chemicals.',
          'Repair small tears early before wind makes them bigger.',
        ],
      },
    ]),
    faqs: pick([faqByQ(MAINT_FAQ), faqByQ(WARRANTY_FAQ), hailFaq]),
  },
  {
    key: 'blog-choose-company',
    article: { published: '2026-11-26', updated: '2026-11-26', readMins: 5 },
    path: '/blog/how-to-choose-a-tensile-shade-company',
    label: 'How to Choose a Tensile Shade Company',
    title: 'How to Choose a Tensile Shade Company in Pakistan: 10 Checks',
    description: 'Ten checks before you hire a car parking shade or tensile structure company in Lahore or Islamabad: fabric brand, steel spec, warranty, site survey and more.',
    eyebrow: 'Guide · Buying checklist',
    h1: 'How to Choose a Tensile Shade Company: 10 Checks',
    lead: 'Before you pay an advance for a car parking shade or tensile structure, check these ten things. They separate a shade built for long service from one that sags, leaks or rusts in two.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    blocks: [
      {
        kind: 'bullets',
        h2: 'The 10 checks',
        items: [
          '1. Fabric brand and grade written on the quotation (for example PVC coated fabric 900 GSM or PVDF-coated fabric), not just "imported fabric".',
          '2. Steel specification: pipe size, schedule or thickness, and whether it is hot-dip galvanized.',
          '3. A free site visit with measurements before the final price.',
          '4. A drawing or 3D design showing column positions, height and clearance.',
          '5. A written warranty, separately for fabric and for steel, with what it excludes.',
          '6. Their own workshop, or who fabricates the steel.',
          '7. Real projects you can visit or see with location and size, not stock photos.',
          '8. Wind and rain design: ask what wind speed the structure is designed for.',
          '9. A clear payment schedule tied to fabrication and installation stages.',
          '10. After-sales service: who re-tensions or repairs the fabric later.',
        ],
      },
      {
        kind: 'text',
        h2: 'Questions to ask on the first call',
        paras: [
          'What fabric and steel will you use, and can you write both on the quote? How long will fabrication and installation take? What does the warranty cover? Can I see a recent project near my area?',
          `${company.name} answers all of these in writing with every quotation. Call or WhatsApp ${company.phoneFormatted} for a free site survey.`,
        ],
      },
    ],
    faqs: pick([faqByQ(QUOTE_FAQ), faqByQ(WARRANTY_FAQ), faqByQ('Do you visit the site before quoting?')]),
  },
];

import { ARTICLES } from './articles';
import { CITY_TOPICS } from './cityTopics';
export const ALL_TOPICS: TopicDef[] = [...TOPICS, ...MORE_TOPICS, ...ARTICLES, ...CITY_TOPICS].map((t) =>
  guideFaqs(t.path).length ? { ...t, faqs: [...t.faqs, ...guideFaqs(t.path)] } : t
);
export const findTopic = (key?: string) => ALL_TOPICS.find((t) => t.key === key);
