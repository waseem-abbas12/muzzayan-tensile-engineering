// Blog articles. Written for real buyers in Lahore, Islamabad and Rawalpindi.
// Facts about MTE (prices, specs, warranty, projects) come only from siteData.
import type { TopicDef } from './topics';
import { company, locations, faqCategories, solutions } from '../data/siteData';

const PUB = '2026-11-26';
const faq = (q: string) => faqCategories.flatMap((c) => c.faqs).find((f) => f.question === q);
const has = <T,>(xs: (T | undefined)[]) => xs.filter(Boolean) as T[];
const lhr = locations.lahore;
const isb = locations.islamabad;
const canti = solutions.find((s) => s.slug === 'cantilever')!;
const phone = company.phoneFormatted;

export const ARTICLES: TopicDef[] = [
  // 1 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-designs',
    path: '/blog/car-parking-shade-designs-pakistan',
    label: 'Car Parking Shade Designs',
    title: 'Car Parking Shade Designs in Pakistan: 7 Types Explained | MTE',
    description:
      'Cantilever, double cantilever, butterfly, pyramid, conical, wall-mounted and 4-post car parking shades — how each works, where it fits and what it costs.',
    eyebrow: 'Guide · Designs',
    h1: 'Car Parking Shade Designs in Pakistan: 7 Types Explained',
    lead: 'There are seven common car parking shade designs in Pakistan: single cantilever, double cantilever, butterfly, pyramid, conical, wall-mounted and the traditional 4-post shed. For a house in DHA or Bahria Town the single cantilever is usually the best fit, because it leaves the front completely open; for large car parks the double cantilever or butterfly covers two rows of cars from one line of columns.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 7 },
    blocks: [
      {
        kind: 'section',
        h2: '1. Single cantilever shade',
        paras: [
          'All the columns stand at the back and the steel arm reaches forward over the cars. Nothing stands at the front, so you can open the doors fully and reverse in without worrying about a pole.',
          `This is the design we build most for homes and offices. Our standard arm is ${canti.specs.span.toLowerCase()}, with ${canti.specs.clearance.toLowerCase()}.`,
        ],
      },
      {
        kind: 'section',
        h2: '2. Double cantilever (T-type)',
        paras: [
          'One central line of columns with arms reaching out on both sides, so it shades two rows of cars that park facing each other. It is the usual choice for office car parks, hospitals, plazas and housing society parking.',
        ],
      },
      {
        kind: 'section',
        h2: '3. Butterfly (V-type)',
        paras: [
          'The fabric rises from the centre to both sides like open wings. It looks modern and sends rain water to the middle, where a gutter can collect it. Good for commercial frontage where looks matter.',
        ],
      },
      {
        kind: 'section',
        h2: '4. Pyramid and 5. Conical shades',
        paras: [
          'The fabric is pulled up to a high central point, giving a tent-like peak. Pyramid shades sit on a square grid; conical shades are round and give a softer look. Both work well over single bays, walkways, play areas and cafe seating.',
        ],
      },
      {
        kind: 'section',
        h2: '6. Wall-mounted shade',
        paras: [
          'Brackets fix the frame to an existing wall, so there are few or no columns on the ground. It suits narrow porches and side lanes, but only if the wall is strong enough to carry the load — an engineer should check it first.',
        ],
      },
      {
        kind: 'section',
        h2: '7. Traditional 4-post shed',
        paras: [
          'Four columns, one at each corner. It is the cheapest to build because it needs the least steel, but the front columns get in the way of car doors and turning. It makes sense on wide, open plots where space is not tight.',
        ],
      },
      {
        kind: 'compare',
        h2: 'Which design fits your site',
        headers: ['Design', 'Columns', 'Best for', 'Relative steel cost'],
        rows: [
          ['Single cantilever', 'Rear only', 'Homes, villas, office fronts', 'Higher'],
          ['Double cantilever', 'One central line', 'Two rows of cars, car parks', 'Medium'],
          ['Butterfly', 'One central line', 'Commercial frontage', 'Medium'],
          ['Pyramid / conical', 'Corners or centre', 'Single bays, walkways, play areas', 'Medium'],
          ['Wall-mounted', 'Wall brackets', 'Narrow porches, side lanes', 'Lower'],
          ['4-post', 'All four corners', 'Wide open plots, budget jobs', 'Lowest'],
        ],
      },
      {
        kind: 'section',
        h2: 'How to decide',
        items: [
          'Measure the space you have, including the gate opening and where the car doors swing.',
          'Decide whether you need full rain protection (PVC or PVDF) or only sun shade (HDPE).',
          'Check your society rules on setback and height before you finalise the design.',
          'Ask for a drawing that shows column positions before you pay an advance.',
        ],
        after: [`Not sure which design fits? Our engineers visit your site for free and suggest the right option. Call or WhatsApp ${phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/car-porch-shades', 'Car porch shades'],
          ['/car-parking-shade-price', 'What decides the price'],
        ],
      },
    ],
    faqs: has([faq('Is a cantilever car parking shade better than a 4-post shed?'), faq('Can the design be custom?')]),
  },

  // 2 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-size',
    path: '/blog/car-parking-shade-size-guide',
    label: 'Car Parking Shade Size Guide',
    title: 'Car Parking Shade Size Guide: 1, 2, 4 or 10 Cars | MTE',
    description:
      'How big should a car parking shade be? Typical sizes and square feet for 1, 2, 4 and 10 cars, plus how to measure your space in five minutes.',
    eyebrow: 'Guide · Sizing',
    h1: 'Car Parking Shade Size Guide: How Big for 1, 2, 4 or 10 Cars?',
    lead: 'As a rule of thumb, plan about 3 m of width per car and 5.5 m of depth. That makes a 1-car shade roughly 180 sq ft, a 2-car shade about 330 sq ft, a 4-car shade about 650 sq ft and a 10-car double-row shade about 1,750 sq ft. Send us the size and a few photos and we will suggest the right design.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Start with the car, not the shade',
        paras: [
          'Most sedans in Pakistan are about 4.5–4.8 m long and 1.8 m wide; larger SUVs and double-cabin pickups are close to 5 m long. A shade must cover the full length, leave room to open the doors, and clear the roof of the tallest vehicle.',
          `Our standard cantilever arm is 5.5 m deep with 2.4 m front clearance, which covers SUVs and 4x4s comfortably.`,
        ],
      },
      {
        kind: 'compare',
        h2: 'Typical sizes',
        headers: ['Cars', 'Typical size', 'Area (approx.)', 'Common design'],
        rows: [
          ['1 car', '3 m × 5.5 m', '≈ 180 sq ft', 'Single cantilever or wall-mounted'],
          ['2 cars', '5.5 m × 5.5 m', '≈ 330 sq ft', 'Single cantilever'],
          ['4 cars', '11 m × 5.5 m', '≈ 650 sq ft', 'Single cantilever, 2 bays'],
          ['10 cars (double row)', '15 m × 11 m', '≈ 1,750 sq ft', 'Double cantilever or butterfly'],
        ],
      },
      {
        kind: 'section',
        h2: 'What changes the size you need',
        items: [
          'SUVs and pickups need more depth and front clearance than small cars.',
          'Leave space to open doors fully, especially next to a wall.',
          'A gate, a tree or a balcony may limit where columns can stand.',
          'If you may add a car later, size the steel for the extra bay now.',
        ],
      },
      {
        kind: 'section',
        h2: 'Measure your space in 5 minutes',
        items: [
          'Measure the width available, wall to wall or edge to edge.',
          'Measure the depth from the back wall to where the car nose stops.',
          'Note the gate width and anything overhead: trees, wires, balconies.',
          'Take two or three photos and send them on WhatsApp with the measurements.',
        ],
        after: [`Send your measurements and photos to ${phone} and we will reply with a design suggestion and estimate.`],
      },
      { kind: 'links', h2: 'Related', links: [['/car-parking-shade-price', 'What decides the price'], ['/blog/car-parking-shade-designs-pakistan', '7 car parking shade designs']] },
    ],
    faqs: has([faq('What information do I need to provide?'), faq('Do you visit the site before quoting?')]),
  },

  // 3 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-materials',
    path: '/blog/tensile-vs-fiberglass-vs-polycarbonate-shades',
    label: 'Tensile vs Fiberglass vs Polycarbonate',
    title: 'Tensile vs Fiberglass vs Polycarbonate Car Shades | MTE',
    description:
      'Which car shade is better in Pakistan’s heat: tensile fabric, fiberglass or polycarbonate sheet? Heat, noise, lifespan, looks and cost compared honestly.',
    eyebrow: 'Guide · Materials',
    h1: 'Tensile Fabric vs Fiberglass vs Polycarbonate: Which Car Shade Is Better?',
    lead: 'For car parking in Lahore and Islamabad, tensile fabric (PVC or PVDF) is usually the better choice: it stays cooler underneath, is quiet in rain, and lasts 15–25 years. Fiberglass and polycarbonate sheets cost less up front and block rain completely, but they trap heat, can turn brittle and discoloured in strong sun, and are noisy in rain and hail.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 6 },
    blocks: [
      {
        kind: 'compare',
        h2: 'Side-by-side comparison',
        headers: ['', 'Tensile fabric (PVC / PVDF)', 'Fiberglass sheet', 'Polycarbonate sheet'],
        rows: [
          ['Heat underneath', 'Cool — reflects much of the sun', 'Hot — traps heat', 'Hot unless tinted'],
          ['Rain noise', 'Quiet', 'Noisy', 'Noisy, loud in hail'],
          ['Lifespan', '15–20 years (PVC), 20–25+ (PVDF)', 'Fades and turns brittle in strong sun', 'Can yellow and crack over time'],
          ['Looks', 'Modern curved shapes', 'Flat, plain', 'Flat or curved, clear or tinted'],
          ['Up-front cost', 'Medium to high', 'Low', 'Low to medium'],
        ],
      },
      {
        kind: 'section',
        h2: 'Heat: the biggest difference in Pakistan',
        paras: [
          'In a Lahore summer the sun can push temperatures past 48°C. A light-coloured tensile membrane reflects a large share of that heat, so the car and the air under it stay noticeably cooler. Dark or clear sheets let the heat build up underneath, which is exactly what you are trying to avoid.',
        ],
      },
      {
        kind: 'section',
        h2: 'When sheets still make sense',
        paras: [
          'If you need a cheap, fully waterproof cover for a storage area, a workshop yard or a long walkway where looks do not matter, polycarbonate or metal sheet can be the practical choice. For homes, offices and anywhere people see it every day, tensile fabric usually wins over the life of the shade.',
        ],
      },
      { kind: 'links', h2: 'Related', links: [['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE fabric'], ['/car-parking-shades-lahore', 'Car parking shades in Lahore'], ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad']] },
    ],
    faqs: has([lhr.faqs?.find((f) => /fiberglass/i.test(f.question)), faq('Which is better for a parking shade: HDPE, PVC or PVDF?')]),
  },

  // 4 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-storms',
    path: '/blog/can-tensile-shades-survive-storms',
    label: 'Tensile Shades in Storms and Hail',
    title: 'Can Tensile Shades Survive Storms, Rain and Hail? | MTE',
    description:
      'How tensile car parking shades are designed for Pakistan’s storms, monsoon rain and hail — wind design, tensioning, drainage and what to ask your builder.',
    eyebrow: 'Guide · Weather',
    h1: 'Can Tensile Shades Survive Storms, Rain and Hail?',
    lead: 'Yes — a properly engineered tensile shade survives Pakistan’s storms, monsoon rain and hail. What matters is the design behind it: steel sized for the wind, fabric tensioned correctly so it does not flap, and a shape that sheds water instead of letting it pool. Our cantilever shades are designed for wind gusts up to 130 km/h.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 6 },
    blocks: has([
      {
        kind: 'section',
        h2: 'Why some shades fail in storms',
        items: [
          'Thin steel pipes and weak foundations that were never designed for wind uplift.',
          'Loose fabric that flaps, tears at the edges and pulls on the fittings.',
          'Flat shapes where rain water collects into a heavy pond and stretches the membrane.',
          'Cheap fittings that rust and snap after a few monsoons.',
        ],
      },
      {
        kind: 'section',
        h2: 'What a storm-proof design includes',
        items: [
          'Structural calculations for wind load on the steel and foundations.',
          'Hot-dip galvanized steel so rust does not weaken the frame over time.',
          'Fabric pre-stressed during installation, so it stays tight in gusts.',
          'Double-curved shapes and slopes that drain rain off the edges.',
        ],
      },
      lhr.climateChallenge ? { kind: 'section', h2: 'Lahore: heat, dust and monsoon', paras: [lhr.climateChallenge] } : undefined,
      isb.climateChallenge ? { kind: 'section', h2: 'Islamabad and Rawalpindi: rain, storms and hail', paras: [isb.climateChallenge] } : undefined,
      {
        kind: 'section',
        h2: 'Questions to ask your builder',
        items: ['What wind speed is the structure designed for?', 'Is the steel hot-dip galvanized?', 'How is the fabric tensioned, and will you re-tension it later?', 'Where does rain water go?'],
        after: [`We answer all four in writing with every quote. Call or WhatsApp ${phone}.`],
      },
    ]),
    faqs: has([isb.faqs?.find((f) => /hail/i.test(f.question)), faq('What happens if weather delays the installation?')]),
  },

  // 5 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-maintenance',
    path: '/blog/tensile-shade-maintenance-guide',
    label: 'Tensile Shade Maintenance',
    title: 'Tensile Shade Maintenance: Cleaning and Care Guide | MTE',
    description:
      'How to clean and look after a tensile car parking shade in Pakistan: washing dust, checking tension, rust spots and when to call for repair.',
    eyebrow: 'Guide · Care',
    h1: 'Tensile Shade Maintenance: A Simple Cleaning and Care Guide',
    lead: 'A tensile shade needs very little care: rinse the dust off with plain water two or three times a year, look at the fabric and fittings after big storms, and get the tension checked if the fabric starts to sag or flap. Small jobs done early stop expensive repairs later.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 4 },
    blocks: [
      {
        kind: 'section',
        h2: 'Cleaning',
        items: [
          'Rinse with plain water using a soft brush or a hose; PVDF fabrics are largely washed clean by rain.',
          'Use only mild soap if needed. Never use bleach, thinner or petrol.',
          'Do not use a high-pressure jet close to the fabric or the seams.',
          'Clean after the dusty months and before the monsoon, when dirt sticks the most.',
        ],
      },
      {
        kind: 'section',
        h2: 'A quick check every few months',
        items: [
          'Is the fabric tight, or does it sag and hold water after rain?',
          'Any small cuts or worn edges near corners and fittings?',
          'Any rust spots on the steel, bolts or cables?',
          'Are the foundations and base plates firm and dry?',
        ],
      },
      {
        kind: 'section',
        h2: 'When to call for service',
        paras: [
          'Call your installer if the fabric is torn, if it flaps loudly in wind, or if water pools on top after rain. These are signs the tension or drainage needs attention. Fixing a small tear early costs a fraction of replacing a panel.',
          `We offer repairs, re-tensioning and fabric replacement, and assess shades built by other installers case by case. WhatsApp a photo to ${phone}.`,
        ],
      },
      { kind: 'links', h2: 'Related', links: [['/blog/how-long-does-a-tensile-shade-last', 'How long a tensile shade lasts'], ['/blog/can-tensile-shades-survive-storms', 'Tensile shades in storms and hail']] },
    ],
    faqs: has([faq('What maintenance does a tensile structure require?'), faq('Can you repair an existing structure?'), faq('Do you offer a warranty?')]),
  },

  // 6 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-approval',
    path: '/blog/car-shade-approval-dha-lda-cda',
    label: 'Car Shade Approval (DHA, LDA, CDA)',
    title: 'Do You Need DHA, LDA or CDA Approval for a Car Shade? | MTE',
    description:
      'What to check before building a car parking shade in DHA, Bahria Town, LDA or CDA areas: setbacks, height, boundary lines and the documents to prepare.',
    eyebrow: 'Guide · Rules',
    h1: 'Do You Need DHA, LDA or CDA Approval for a Car Parking Shade?',
    lead: 'It depends on your housing society and where the shade sits. Most societies allow a car shade inside your boundary wall and porch area, but they set rules on setback, height and appearance, and some ask for drawings first. Always confirm with your society office before building — rules change and differ between DHA, Bahria Town, LDA and CDA areas.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'What societies usually care about',
        items: [
          'The shade stays inside your plot boundary and does not hang over the road.',
          'Front and side setback lines from the building bylaws.',
          'Maximum height, so it does not block neighbours or look out of place.',
          'Colour and appearance on main boulevards and commercial areas.',
        ],
      },
      {
        kind: 'section',
        h2: 'Documents to keep ready',
        items: [
          'A site plan showing the shade footprint inside the boundary.',
          'Elevation drawing with height and column positions.',
          'Structural details for larger or commercial shades.',
          'Your ownership or tenancy papers if the office asks for them.',
        ],
      },
      {
        kind: 'section',
        h2: 'How we handle it',
        paras: [
          `${lhr.whyChoosePoints?.find((p) => /DHA/.test(p.title))?.desc ?? 'We design shades to respect society setback and height limits.'} We prepare the drawings you need and can guide you on what your society office is likely to ask for.`,
          'This article is general guidance, not legal advice. Your society’s current bylaws are the final word.',
        ],
      },
      { kind: 'links', h2: 'Related', links: [['/car-parking-shades-dha-lahore', 'Car parking shades in DHA Lahore'], ['/car-parking-shades-bahria-town', 'Car parking shades in Bahria Town']] },
    ],
    faqs: has([lhr.faqs?.find((f) => /DHA/.test(f.question))]),
  },

  // 7 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-peb',
    path: '/blog/peb-vs-conventional-steel-vs-rcc-sheds',
    label: 'PEB vs Conventional Steel vs RCC',
    title: 'PEB vs Conventional Steel vs RCC Sheds in Pakistan | MTE',
    description:
      'Pre-engineered steel buildings (PEB) vs conventional steel vs RCC for factories and warehouses: speed, span, cost, expansion and when each makes sense.',
    eyebrow: 'Guide · Industrial',
    h1: 'PEB vs Conventional Steel vs RCC: Which Is Best for Your Shed?',
    lead: 'For most factories, warehouses and dairy sheds in Pakistan, a pre-engineered steel building (PEB) is the fastest and most economical choice for wide, column-free spaces. Conventional steel suits irregular shapes and heavy custom loads, and RCC makes sense for multi-storey buildings or where fire separation and mass are needed.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 6 },
    blocks: [
      {
        kind: 'compare',
        h2: 'Quick comparison',
        headers: ['', 'PEB', 'Conventional steel', 'RCC'],
        rows: [
          ['Build speed', 'Fastest — members made to size in the workshop', 'Medium', 'Slowest — formwork and curing'],
          ['Clear span', 'Wide, column-free bays', 'Wide, more custom', 'Limited without deep beams'],
          ['Steel use', 'Optimised, tapered sections', 'Standard sections, often heavier', 'Concrete and rebar'],
          ['Future expansion', 'Easy to extend', 'Possible', 'Difficult'],
          ['Best for', 'Factories, warehouses, dairy and poultry sheds', 'Complex shapes, heavy cranes', 'Multi-storey, heavy fire separation'],
        ],
      },
      {
        kind: 'section',
        h2: 'Why PEB is popular for warehouses',
        paras: [
          'In a PEB, each frame is designed for the exact loads it carries, and the members are cut, welded and drilled in the workshop. On site, the crew mainly bolts the frames together, so a shed goes up much faster than a concrete building, with fewer columns in the way of racks, trucks and machines.',
        ],
      },
      {
        kind: 'section',
        h2: 'What we include in an industrial shed',
        items: solutions.find((s) => s.slug === 'industrial-sheds')!.features,
      },
      { kind: 'links', h2: 'Related', links: [['/industrial-sheds', 'Industrial sheds in Pakistan'], ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'], ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad']] },
    ],
    faqs: [],
  },

  // 8 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-dairy',
    path: '/blog/dairy-farm-shed-design-guide',
    label: 'Dairy Farm Shed Design',
    title: 'Dairy Farm Shed Design Guide for Pakistan | MTE',
    description:
      'How to plan a dairy farm shed in Punjab’s heat: orientation, roof height, ridge ventilation, roofing material, fans, drainage and steel structure.',
    eyebrow: 'Guide · Dairy & livestock',
    h1: 'Dairy Farm Shed Design Guide for Pakistan',
    lead: 'A good dairy shed in Punjab is built for heat first: an east–west orientation so the long sides avoid the low sun, a high roof with an open ridge so hot air escapes, insulated or reflective roofing, and space for fans and sprinklers. A steel frame gives wide, column-free space that is easy to clean and to extend.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Five decisions that matter most',
        items: [
          'Orientation: run the long axis east–west to reduce direct sun on the animals.',
          'Height: a higher roof keeps hot air away from the animals; an open ridge lets it escape.',
          'Roofing: insulated sandwich panels or reflective sheet run far cooler than plain metal.',
          'Air and water: plan for fans, misting or sprinklers before the steel goes up.',
          'Floor and drainage: slopes and channels that make cleaning quick and keep floors dry.',
        ],
      },
      {
        kind: 'section',
        h2: 'Why a steel frame',
        paras: [
          'A steel portal frame gives wide spans with few columns, so feeding lanes and tractors move freely. Galvanized steel resists the damp, ammonia-heavy air of a cattle shed far better than untreated pipe, and the shed can be extended later by adding frames.',
        ],
      },
      {
        kind: 'section',
        h2: 'Plan before you build',
        paras: [
          `Every farm is different — herd size, breed, local wind and your budget all change the design. Our engineers visit the farm, suggest a layout and send a quotation with steel tonnage. Call or WhatsApp ${phone}.`,
        ],
      },
      { kind: 'links', h2: 'Related', links: [['/industrial-sheds', 'Industrial sheds'], ['/blog/peb-vs-conventional-steel-vs-rcc-sheds', 'PEB vs conventional steel vs RCC']] },
    ],
    faqs: [],
  },

  // 9 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-commercial',
    path: '/blog/car-parking-shades-for-commercial-buildings',
    label: 'Parking Shades for Commercial Buildings',
    title: 'Car Parking Shades for Plazas, Hospitals & Societies | MTE',
    description:
      'A buyer’s checklist for commercial car parking shades: layout, double cantilever bays, fabric grade, lighting, drainage, approvals and a fair tender comparison.',
    eyebrow: 'Guide · Commercial',
    h1: 'Car Parking Shades for Plazas, Hospitals, Schools and Housing Societies',
    lead: 'For commercial car parks, the best value usually comes from double cantilever shades over two facing rows, PVC or PVDF fabric for full rain cover, and lighting and drainage planned from day one. Ask every bidder to quote the same fabric grade, steel specification and warranty, or the cheapest quote will often be the weakest shade.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Plan the layout first',
        items: [
          'Count bays and driving lanes; double cantilevers shade two rows from one column line.',
          'Keep columns out of turning paths and pedestrian routes.',
          'Leave clearance for SUVs, vans and, where needed, ambulances or delivery trucks.',
          'Plan where rain water will drain and where lights and cables will run.',
        ],
      },
      {
        kind: 'section',
        h2: 'Write a tender that compares like with like',
        items: [
          'Fabric brand and grade (for example PVC coated fabric 900 GSM or PVDF).',
          'Steel section sizes, thickness and galvanizing.',
          'Design wind speed and who signs the structural design.',
          'Warranty in years, separately for fabric and steel.',
          'Programme: fabrication time, installation time, and working-hours limits on site.',
        ],
      },
      {
        kind: 'section',
        h2: 'Our commercial and institutional work',
        paras: [
          'We have built executive parking canopies, hospital entrance canopies and government shade structures in Lahore and Islamabad. See the projects page for sizes and photos.',
          `For a site visit and a tender-ready quotation, call or WhatsApp ${phone}.`,
        ],
      },
      { kind: 'links', h2: 'Related', links: [['/projects', 'Projects'], ['/cantilever-car-parking-shades', 'Cantilever car parking shades'], ['/blog/how-to-choose-a-tensile-shade-company', '10 checks before hiring']] },
    ],
    faqs: has([faq('Do you handle everything — design, fabrication and installation?'), faq('How long does it take to get a quote?')]),
  },

  // 10 ────────────────────────────────────────────────────────────
  {
    key: 'blog-what-is',
    path: '/blog/what-is-a-tensile-structure',
    label: 'What Is a Tensile Structure',
    title: 'What Is a Tensile Structure? Types and Uses Explained | MTE',
    description:
      'A tensile structure is a roof made of fabric held in tension by steel. How it works, the main shapes, fabrics and where it is used in Pakistan.',
    eyebrow: 'Guide · Basics',
    h1: 'What Is a Tensile Structure?',
    lead: 'A tensile structure is a roof or shade made of fabric that is stretched tight between steel masts, arches or cables. The fabric carries load only through tension — like a drum skin — which lets it cover large areas with very little material. In Pakistan you see them over car parks, school play areas, pool decks, building entrances, marquees and stadiums.',
    ogImage: '/images/commercial.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'How it works',
        paras: [
          'Flat fabric would sag and flap, so tensile structures use curved shapes. The fabric is curved in two directions at once — like a saddle — and pre-stressed during installation. That double curve keeps it stable in wind and lets rain run off.',
        ],
      },
      {
        kind: 'section',
        h2: 'Common shapes',
        items: ['Hypar (saddle): four corners, two high and two low.', 'Conical: fabric pulled up to a central ring or mast.', 'Barrel vault: fabric over a series of arches, good for long spans.', 'Cantilever: fabric on arms reaching out from rear columns, used for parking.'],
      },
      {
        kind: 'section',
        h2: 'Fabrics',
        paras: ['HDPE shade cloth is breathable and economical; PVC is waterproof; PVDF adds a self-cleaning top coat and a longer life; PTFE glass-fibre is used for landmark roofs that must last decades. See our fabric comparison for lifespans and prices.'],
      },
      {
        kind: 'section',
        h2: 'What decides the cost',
        paras: ['The cost depends on the fabric grade, the area and span, the steel and the foundations. We quote every structure for its own site after a free survey; our cost guide explains what moves the price.'],
      },
      { kind: 'links', h2: 'Related', links: [['/tensile-structures', 'Tensile structures in Pakistan'], ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'Fabric comparison'], ['/car-parking-shade-price', 'Cost guide']] },
    ],
    faqs: has([faq('What materials do you use?'), faq('How much does a car parking shade cost in Pakistan?')]),
  },

  // 11 Urdu ───────────────────────────────────────────────────────
  {
    key: 'blog-urdu-price',
    path: '/blog/car-parking-shade-price-urdu',
    label: 'کار پارکنگ شیڈ کی قیمت',
    title: 'کار پارکنگ شیڈ کی قیمت کیسے طے ہوتی ہے؟ لاہور، اسلام آباد | MTE',
    description:
      'لاہور، اسلام آباد اور راولپنڈی میں کار پارکنگ شیڈ کی قیمت کن چیزوں پر منحصر ہے — کپڑا، سائز، سٹیل اور جگہ — اور مفت تحریری قیمت کیسے لیں۔',
    eyebrow: 'رہنمائی · قیمت',
    h1: 'کار پارکنگ شیڈ کی قیمت کیسے طے ہوتی ہے؟',
    lead: 'کار پارکنگ شیڈ کی قیمت پانچ چیزوں پر منحصر ہوتی ہے: کپڑے کی قسم، شیڈ کا سائز اور بازو کی لمبائی، گاڑیوں کی تعداد، سٹیل کی موٹائی اور آپ کی جگہ کی حالت۔ ہر جگہ مختلف ہوتی ہے، اس لیے ہم کوئی مقررہ ریٹ نہیں لکھتے۔ ہمارے انجینئر مفت آ کر پیمائش کرتے ہیں اور ڈیزائن کے ساتھ تحریری قیمت دیتے ہیں۔',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: PUB, updated: PUB, readMins: 4 },
    rtl: true,
    blocks: [
      {
        kind: 'section',
        h2: 'قیمت کن چیزوں پر منحصر ہے؟',
        items: [
          'کپڑے کی قسم: HDPE ہوادار ہے اور دھوپ روکتا ہے؛ PVC اور PVDF مکمل واٹر پروف ہیں اور زیادہ عرصہ چلتے ہیں۔',
          'شیڈ کا سائز اور کینٹی لیور بازو کی لمبائی — لمبا بازو زیادہ مضبوط سٹیل مانگتا ہے۔',
          'گاڑیوں کی تعداد اور ڈیزائن (سنگل، ڈبل یا دیوار والا)۔',
          'سٹیل کی موٹائی، گیلوانائزنگ اور پینٹ۔',
          'زمین کی حالت اور فاؤنڈیشن۔',
        ],
      },
      {
        kind: 'section',
        h2: 'ہمارے شیڈ کی کوالٹی',
        paras: [
          'ہم انٹرنیشنل معیار کا کپڑا استعمال کرتے ہیں جو ہیٹ پروف اور واٹر پروف ہے، اور 20 سال تک چلنے کے لیے ڈیزائن کیا جاتا ہے۔ سٹیل ہاٹ ڈِپ گیلوانائزڈ ہوتا ہے تاکہ زنگ نہ لگے۔',
        ],
      },
      { kind: 'cityPrices', h2: 'کپڑے کی اقسام اور عمر', cities: ['lahore'] },
      {
        kind: 'section',
        h2: 'مفت سائٹ سروے اور تحریری قیمت',
        paras: [`ہماری ورکشاپس لاہور (فیروزپور روڈ) اور اسلام آباد (G-12/4) میں ہیں اور ہم پورے پاکستان میں کام کرتے ہیں۔ اپنی جگہ کی پیمائش اور دو تین تصویریں واٹس ایپ کریں، یا مفت سروے بک کریں: ${phone}`],
      },
      { kind: 'links', h2: 'مزید پڑھیں', links: [['/car-parking-shade-price', 'Car Parking Shade Price Guide (English)'], ['/car-parking-shades-lahore', 'Car Parking Shades Lahore'], ['/car-parking-shades-islamabad', 'Car Parking Shades Islamabad']] },
    ],
    faqs: [
      {
        question: 'کیا HDPE شیڈ بارش روکتا ہے؟',
        answer: 'نہیں، HDPE کپڑا ہوادار ہوتا ہے اور دھوپ تو روکتا ہے مگر بارش کا پانی گزر جاتا ہے۔ اگر مکمل بارش سے بچاؤ چاہیے تو PVC یا PVDF کپڑا لگائیں۔',
      },
      {
        question: 'شیڈ لگنے میں کتنا وقت لگتا ہے؟',
        answer: 'گھریلو کینٹی لیور شیڈ عام طور پر ورکشاپ میں 5 سے 7 دن میں تیار ہوتا ہے اور سائٹ پر ایک دن میں لگ جاتا ہے۔',
      },
      {
        question: 'کیا آپ لاہور اور اسلام آباد کے علاوہ بھی کام کرتے ہیں؟',
        answer: 'جی ہاں، ہم پورے پاکستان میں کام کرتے ہیں۔ ہماری ورکشاپس لاہور اور اسلام آباد میں ہیں۔',
      },
    ],
  },

  // 12 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-mosque',
    path: '/blog/mosque-shade-guide',
    label: 'Mosque Shade Guide',
    title: 'Mosque Shade (Sahn Shed) Guide: Designs & Fabric | MTE',
    description:
      'How to shade a mosque courtyard in Pakistan: tensile vs steel sheet, height, ventilation, rain, Jumma and Eid crowds, and what to ask a contractor.',
    eyebrow: 'Guide · Mosques',
    h1: 'Mosque Shade Guide: How to Cover a Sahn in Pakistan',
    lead: 'The best mosque shade in Pakistan is usually a high tensile fabric roof over the sahn: it keeps worshippers cool in June, lets hot air escape, stays quiet in rain and leaves the courtyard open and bright. A metal sheet roof is cheaper to put up but turns the courtyard into an oven and is loud in monsoon rain.',
    ogImage: '/images/walkway.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-28', updated: '2026-11-28', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why the sahn needs shade',
        paras: [
          'On Jumma, in Ramadan and on Eid, the courtyard fills with people who sit on hot marble or tiles for a long time. In Lahore and the rest of Punjab, summer afternoons regularly pass 45°C, and an open sahn becomes unusable for Zuhr and Asr.',
          'A good shade makes the whole courtyard usable for prayer, lowers the floor temperature and protects carpets and mats from sun damage.',
        ],
      },
      {
        kind: 'section',
        h2: 'Tensile fabric vs metal sheet for a mosque',
        items: [
          'Heat: light-coloured coated fabric reflects most of the sun; metal sheet absorbs it and radiates heat down onto worshippers.',
          'Noise: fabric is quiet in rain; metal sheet is loud during monsoon showers, which disturbs prayer and khutbah.',
          'Light: fabric lets soft daylight through, so the sahn does not feel dark.',
          'Look: tensile shapes can be designed to sit respectfully around domes and minarets.',
          'Life: our international-grade fabric is heat proof and waterproof and designed for up to 20 years of service with basic care.',
        ],
      },
      {
        kind: 'section',
        h2: 'Design points that matter',
        items: [
          'Height: keep the roof high so hot air can rise and escape. Low roofs trap heat.',
          'Fabric choice: coated PVC or PVDF if the sahn must stay dry for prayer in rain; HDPE net only where rain protection is not needed.',
          'Drainage: plan where rainwater will fall so it does not flow onto prayer areas or the wudu khana.',
          'Columns: place them along the edges or on the qibla line so rows (saff) are not broken.',
          'Fans and lights: decide early, so mounting points can be built into the frame.',
          'Approvals: for a permanent structure, the mosque committee may need permission from the local authority or society.',
        ],
      },
      {
        kind: 'section',
        h2: 'Questions to ask any contractor',
        items: [
          'Which fabric brand and grade, and is it waterproof?',
          'What steel sizes, and how is it protected from rust?',
          'How are the foundations designed for wind?',
          'Is the warranty on fabric and steel given in writing?',
          'Who fabricates: do they have their own workshop?',
        ],
        after: [`For a free site survey of your mosque in Lahore, Islamabad or anywhere in Pakistan, call or WhatsApp ${phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
          ['/tensile-structures-islamabad', 'Tensile structures in Islamabad'],
          ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE fabric'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/mosque-shed-lahore', 'Mosque shed in Lahore'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Masjid ke sahn ke liye kaun si shade behtar hai?',
        answer:
          'Aam taur par oonchi tensile fabric ki chhat sab se behtar hai: garmi wapas phenkti hai, barish mein shor nahi karti aur roshni andar aane deti hai. Agar sahn ko barish mein bhi sookha rakhna hai to waterproof PVC ya PVDF fabric lein.',
      },
      {
        question: 'Will the columns break the prayer rows?',
        answer:
          'They don’t have to. We place columns along the edges or line them up with the rows during design, so the saff stays continuous.',
      },
    ],
  },
  // 13 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-school',
    path: '/blog/school-shade-structures-guide',
    label: 'School Shade Guide',
    title: 'School Shade Structures: Assembly, Play Area & Pick-up | MTE',
    description:
      'Shade for school assembly grounds, play areas, canteens and pick-up points: which fabric, how high, safety and planning around exams and holidays.',
    eyebrow: 'Guide · Schools',
    h1: 'School Shade Structures: A Practical Guide for Pakistani Schools',
    lead: 'Schools in Pakistan mostly need shade in four places: the assembly ground, play areas, the canteen and the gate where parents wait. Breathable HDPE shade cloth suits play areas, while waterproof coated PVC suits assembly grounds, walkways and pick-up points that must stay dry.',
    ogImage: '/images/luxury_walkway.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-28', updated: '2026-11-28', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Where a school needs shade',
        items: [
          'Assembly ground: children stand in the morning sun, and in summer that becomes a health risk.',
          'Play areas and sports courts: shade makes breaks and PT periods usable in hot months.',
          'Canteen and seating: a covered area for lunch breaks.',
          'Gate and pick-up point: parents and drivers wait here, often in sun or rain.',
          'Walkways between blocks: covered paths keep children dry in monsoon rain.',
        ],
      },
      {
        kind: 'section',
        h2: 'Which fabric for which area',
        items: [
          'HDPE shade cloth: breathable, lets hot air out, blocks most of the sun. Good for play areas, but rain passes through.',
          'Coated PVC or PVDF: waterproof and heat proof. Good for assembly grounds, walkways and pick-up points.',
          'Colour: lighter colours stay cooler underneath; school colours can be matched within a range.',
        ],
      },
      {
        kind: 'section',
        h2: 'Safety points',
        items: [
          'No sharp edges: steel ends, cables and fittings should be covered or kept out of reach.',
          'Padding on columns in play areas where children run.',
          'Enough height so children cannot climb onto the fabric or frame.',
          'Foundations and anchors designed for wind, especially on open grounds.',
          'Fire-retardant fabric where the shade is close to buildings or canteens.',
        ],
      },
      {
        kind: 'section',
        h2: 'Planning the work around the school year',
        paras: [
          'Most of the work happens in our workshop. Site installation is short, so it can be planned for summer or winter holidays, weekends or after school hours, without disturbing classes or exams.',
          `For a free survey of your school in Lahore, Islamabad, Rawalpindi or anywhere in Pakistan, call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/tensile-structures', 'Tensile structures in Pakistan'],
          ['/padel-court-shades', 'Sports and padel court shades'],
          ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE fabric'],
          ['/blog/tensile-shade-maintenance-guide', 'Maintenance guide'],
          ['/blog/school-shades-islamabad-rawalpindi', 'School canopies in Islamabad & Rawalpindi'],
        ],
      },
    ],
    faqs: [
      {
        question: 'School ke play area ke liye kaun sa fabric theek hai?',
        answer:
          'Play area ke liye HDPE shade cloth acha hai kyunke ye hawa guzarne deta hai aur thanda rehta hai. Jahan barish se bhi bachana ho, jaise assembly ground ya gate, wahan waterproof PVC fabric lagayein.',
      },
      {
        question: 'Can installation be done during school holidays?',
        answer:
          'Yes. The frame is made in our workshop first, so the site work is short and can be scheduled for holidays, weekends or after school hours.',
      },
    ],
  },
  // 14 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-warehouse',
    path: '/blog/warehouse-shed-construction-guide',
    label: 'Warehouse Shed Construction Guide',
    title: 'Warehouse Shed Construction in Pakistan: Step-by-Step Guide | MTE',
    description:
      'How a warehouse or factory shed is built in Pakistan: planning, span and height, foundations, steel frame, roof and wall cladding, approvals and timeline.',
    eyebrow: 'Guide · Industrial sheds',
    h1: 'Warehouse Shed Construction in Pakistan: Step by Step',
    lead: 'A warehouse shed in Pakistan is built in six stages: planning the use and layout, structural design, foundations, steel fabrication, erection, and roof and wall cladding. Getting the span, eave height and doors right at the planning stage matters more than anything else, because they decide how well the building works for the next 20+ years.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-28', updated: '2026-11-28', readMins: 7 },
    blocks: [
      {
        kind: 'section',
        h2: '1. Plan around how the building will be used',
        items: [
          'What will be stored or made, and how is it moved: by hand, forklift, overhead crane or trucks?',
          'Clear span: how wide must the floor be without columns?',
          'Eave height: racking and forklifts usually need more height than people expect.',
          'Doors and loading bays: how many trucks at once, and on which side?',
          'Future growth: leave space and design the end wall so the shed can be extended.',
        ],
      },
      {
        kind: 'section',
        h2: '2. Structural design',
        paras: [
          'The engineer sizes the portal frames, purlins, bracing and foundations for the span, height, wind, crane loads and roof type. Pre-engineered (PEB) design uses tapered members so steel is only as heavy as the loads need.',
        ],
      },
      {
        kind: 'section',
        h2: '3. Foundations',
        paras: [
          'Column foundations and anchor bolts are cast first. Their exact position matters: a few millimetres out and the steel will not bolt up cleanly. The floor slab is usually cast later, designed for the forklift and racking loads.',
        ],
      },
      {
        kind: 'section',
        h2: '4. Fabrication',
        paras: [
          'Columns, rafters and purlins are cut, welded, drilled and painted in the workshop, where quality is easier to control than on site. Our sheds are fabricated at our workshops in Lahore (Ferozepur Road) and Islamabad (G-12/4).',
        ],
      },
      {
        kind: 'section',
        h2: '5. Erection',
        paras: [
          'The frames are lifted with a crane, bolted to the anchor bolts and braced. Purlins and girts follow, then the frame is checked for line and level before cladding.',
        ],
      },
      {
        kind: 'section',
        h2: '6. Roof and wall cladding',
        items: [
          'Plain PPGI sheet: suitable for open storage and vehicle sheds.',
          'Insulated PU sandwich panels: worth it in Punjab’s summer wherever people work inside or stock is heat-sensitive.',
          'Ridge ventilators and skylights for air and daylight.',
          'Gutters and downpipes sized for heavy monsoon rain.',
        ],
      },
      {
        kind: 'section',
        h2: 'Approvals and timeline',
        paras: [
          'Inside industrial estates the estate management approves the drawings; elsewhere it is usually the development authority or local council. The timeline depends on size: we give a written schedule with the quotation after a free site survey.',
          `Call or WhatsApp ${phone} to book a survey for a warehouse, factory or dairy shed anywhere in Pakistan.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'],
          ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad'],
          ['/industrial-sheds-rawalpindi', 'Industrial sheds in Rawalpindi'],
          ['/blog/peb-vs-conventional-steel-vs-rcc-sheds', 'PEB vs conventional steel vs RCC'],
          ['/blog/dairy-farm-shed-design-guide', 'Dairy farm shed design guide'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Warehouse shed banane mein sab se pehle kya tay karna chahiye?',
        answer:
          'Sab se pehle ye ke building ka istemal kya hoga: span (columns ke baghair chaurai), height, darwaze aur loading bays. Yahi cheezein design aur kharche dono ko tay karti hain.',
      },
      {
        question: 'Can an existing warehouse be extended later?',
        answer:
          'Yes, if it is planned. We design the end wall and connections so new bays can be added when the business grows.',
      },
    ],
  },
  // 15 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-wall-mounted',
    path: '/blog/wall-mounted-car-shade-guide',
    label: 'Wall Mounted Car Shade Guide',
    title: 'Wall Mounted Car Shade in Lahore & Islamabad: Guide | MTE',
    description:
      'Wall mounted car shades for narrow driveways and 5–10 marla houses in Lahore and Islamabad: when they work, wall checks, fabric, drainage and approvals.',
    eyebrow: 'Guide · Car parking shades',
    h1: 'Wall Mounted Car Shade: The Complete Guide',
    lead: 'A wall mounted car shade (also called a wall fixed porch shade or garage shade) is fixed to your boundary or house wall on one side, so it needs few or no columns in the driveway. It is the most popular option for 5, 7 and 10 marla houses in Lahore and Islamabad where every foot of driveway counts.',
    ogImage: '/images/project_residence_porch.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'When a wall mounted shade is the right choice',
        items: [
          'Narrow driveways where columns would block car doors.',
          'Houses with a strong boundary wall or house wall along the parking.',
          'Owners who want a clean look with no posts in the middle of the porch.',
          'One or two cars parked side by side along the wall.',
        ],
      },
      {
        kind: 'section',
        h2: 'Check the wall first',
        paras: [
          'A tensile shade pulls on its fixing points, especially in wind. The wall must be solid brick or RCC with enough thickness and a proper foundation. Thin partition walls, cracked walls or walls with damp are not used as the main support. During the free site survey our engineer checks the wall and, where needed, adds a steel back-frame or a slim column so the load does not go only into the brickwork.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric and frame',
        items: [
          'International grade PVC/PVDF coated fabric: heat proof and waterproof, with UV protection.',
          'Steel brackets and arms, painted or galvanized against rust.',
          'Light colours (white, beige, light grey) keep the car and porch cooler in Lahore’s summer.',
          'A slope built into the design so rain runs off and does not pond.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain water and neighbours',
        paras: [
          'Plan where the water goes. The slope should drop rain into your own drain or lawn, never onto the neighbour’s wall or the street. A gutter can be added along the low edge.',
        ],
      },
      {
        kind: 'section',
        h2: 'Approvals',
        paras: [
          'In DHA, Bahria Town and most societies a light porch shade inside your boundary is usually allowed, but rules differ by society. Check before work starts; see our approval guide below.',
          `Call or WhatsApp ${phone} for a free site survey in Lahore, Islamabad or Rawalpindi.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-porch-shades', 'Car porch, garage & wall mounted shades'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/blog/car-shade-approval-dha-lda-cda', 'Do you need DHA, LDA or CDA approval?'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Wall mounted car shade kis deewar par lag sakta hai?',
        answer:
          'Mazboot brick ya RCC deewar par jis ki foundation theek ho. Kamzor ya darar wali deewar par hum steel back-frame ya patla column laga kar load usay dete hain. Site survey mein engineer deewar check karta hai.',
      },
      {
        question: 'Kya 5 marla ghar mein wall mounted shade lag sakta hai?',
        answer:
          'Ji haan. Choti driveway ke liye yahi sab se behtar option hai kyun ke beech mein column nahi aata aur gaari ke darwaze aaram se khulte hain.',
      },
      {
        question: 'Is wall mounted shade waterproof?',
        answer:
          'Yes. We use international grade PVC/PVDF fabric that is waterproof and heat proof, and the shade is designed with a slope so rain runs off.',
      },
    ],
  },
  // 16 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-pole-shed',
    path: '/blog/pole-parking-shed-guide',
    label: 'Pole Parking Shed Guide',
    title: 'Pole Parking Shed: 2-Post vs 4-Post Car Shades in Pakistan | MTE',
    description:
      'Pole (post) parking sheds explained: 2-post vs 4-post car shades, where each fits, foundations and wind, for homes, farmhouses and parking lots in Pakistan.',
    eyebrow: 'Guide · Car parking shades',
    h1: 'Pole Parking Shed: 2-Post vs 4-Post Car Shades',
    lead: 'A pole parking shed is a car shade that stands on its own steel posts instead of hanging from a wall. It can go anywhere: an open lawn, a farmhouse, an office lot or a society parking. The main choice is how many posts: 2-post (cantilever style) or 4-post.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: '4-post shade',
        paras: [
          'Four posts at the corners make the most stable and simple structure. It suits open areas where posts do not get in the way: farmhouses, schools, lawns and parking lots with wide bays. It is also the easiest design to extend for more cars.',
        ],
      },
      {
        kind: 'section',
        h2: '2-post (cantilever) shade',
        paras: [
          'Posts stand on one side only and the roof reaches out over the cars. Nothing blocks the front, so cars drive in and doors open freely. It needs heavier foundations and steel because the posts carry a bending load, but in busy lots and offices it is usually worth it.',
        ],
      },
      {
        kind: 'section',
        h2: 'Which one should you choose?',
        items: [
          'Lots of open space and lowest steel: 4-post.',
          'Tight bays, busy traffic, no posts in front: 2-post cantilever.',
          'Rows of cars in a commercial lot: double-side cantilever (posts in the middle, cars on both sides).',
          'Against a strong wall: consider a wall mounted shade instead.',
        ],
      },
      {
        kind: 'section',
        h2: 'Foundations and wind',
        paras: [
          'Each post sits on a concrete footing with anchor bolts. Footing size depends on the soil, height and wind exposure. Islamabad and open farmhouse sites see stronger wind and hail, so the fabric tension and slope are designed for it.',
          `Call or WhatsApp ${phone} for a free site survey and a design that fits your space.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/car-parking-shades', 'Car parking shades in Pakistan'],
          ['/blog/car-parking-shade-designs-pakistan', 'Car parking shade designs: 7 types'],
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms and hail?'],
        ],
      },
    ],
    faqs: [
      {
        question: '2 pole aur 4 pole parking shed mein kya farq hai?',
        answer:
          '4 pole shade kone par chaar column par khara hota hai, simple aur mazboot. 2 pole (cantilever) mein column sirf ek taraf hote hain, aage ka hissa khula rehta hai is liye gaari aaram se andar jati hai.',
      },
      {
        question: 'Can a pole parking shed be extended later?',
        answer:
          'Yes. 4-post and double-side cantilever designs are easy to extend by adding more bays.',
      },
    ],
  },
  // 17 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-porch-designs',
    path: '/blog/car-porch-shade-designs',
    label: 'Car Porch Shade Designs',
    title: 'Car Porch Shade Designs for Pakistani Homes (DHA, Bahria) | MTE',
    description:
      'Car porch shade designs for Pakistani houses: wall mounted, cantilever, arch, sail and pyramid styles, matched to the elevation, colours and DHA/Bahria rules.',
    eyebrow: 'Guide · Car porch shades',
    h1: 'Car Porch Shade Designs for Pakistani Homes',
    lead: 'A car porch shade should protect the car and also suit the front of the house. The right design depends on the driveway width, the house elevation and the society rules. These are the designs we build most often for homes in Lahore, Islamabad and Rawalpindi.',
    ogImage: '/images/luxury_car_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Popular porch shade designs',
        items: [
          'Wall mounted: fixed to the house or boundary wall, no posts in the driveway.',
          'Cantilever: posts on one side, roof reaching over the cars.',
          'Arch (curved) shade: soft curved top that suits modern elevations.',
          'Sail / hyper shade: angled fabric sails for a modern, architectural look.',
          'Pyramid shade: a neat peaked roof, good for single cars and gate entries.',
        ],
      },
      {
        kind: 'section',
        h2: 'Match the house elevation',
        paras: [
          'Modern box-style houses look best with clean straight lines or sails in white or grey. Spanish and classic elevations often suit an arch or pyramid shade in beige or off-white. We prepare the design with the elevation in mind before fabrication starts.',
        ],
      },
      {
        kind: 'section',
        h2: 'Colours and heat',
        paras: [
          'Light colours reflect more sun and keep the porch cooler; darker colours hide dust but run warmer. Fabric is international grade, heat proof and waterproof.',
        ],
      },
      {
        kind: 'section',
        h2: 'Society rules in DHA and Bahria Town',
        paras: [
          'Most societies allow a light porch shade inside your boundary, but height, projection and colour rules can apply. Check your society’s by-laws before installation.',
          `Call or WhatsApp ${phone} for a free design visit.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-porch-shades', 'Car porch, garage & wall mounted shades'],
          ['/car-parking-shades-dha-lahore', 'Car parking shades in DHA Lahore'],
          ['/car-parking-shades-bahria-town', 'Car parking shades in Bahria Town'],
          ['/blog/wall-mounted-car-shade-guide', 'Wall mounted car shade guide'],
          ['/blog/car-shade-approval-dha-lda-cda', 'DHA, LDA or CDA approval'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Ghar ke porch ke liye kaun sa shade design behtar hai?',
        answer:
          'Choti driveway ke liye wall mounted, khuli jagah ke liye cantilever ya 4 pole, aur modern ghar ke liye sail ya arch design. Engineer site dekh kar design tay karta hai.',
      },
      {
        question: 'Porch shade ka kaun sa rang garmi kam karta hai?',
        answer:
          'Safaid, beige ya light grey jaise halke rang dhoop zyada wapas karte hain aur porch thanda rehta hai.',
      },
    ],
  },
  // 18 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-heat-proof',
    path: '/blog/heat-proof-shade-lahore',
    label: 'Heat Proof Shade for Lahore Summer',
    title: 'Heat Proof Shade for Lahore Summer: What Keeps It Cool | MTE',
    description:
      'What makes a car or courtyard shade truly heat proof in Lahore’s summer: fabric type, colour, height, air gap and orientation, explained simply.',
    eyebrow: 'Guide · Tensile shades',
    h1: 'Heat Proof Shade for Lahore Summer',
    lead: 'In Lahore’s June heat a parked car can become dangerously hot inside. A good shade cuts that heat a lot, but only if it is designed for it. "Heat proof" depends on five things: the fabric, its colour, the height, air flow and the direction the shade faces.',
    ogImage: '/images/luxury_car_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: '1. Fabric',
        paras: [
          'International grade PVC or PVDF coated fabric blocks UV and reflects heat. Cheap tarpaulin or thin sheet fades and heats up fast. Fibreglass and metal sheets get hot themselves and radiate heat down onto the car.',
        ],
      },
      {
        kind: 'section',
        h2: '2. Colour',
        paras: [
          'White and light colours reflect much more sunlight than dark colours. For pure heat performance, choose white, off-white or light grey.',
        ],
      },
      {
        kind: 'section',
        h2: '3. Height and air gap',
        paras: [
          'A shade set a little higher lets hot air escape from underneath. Very low shades trap heat close to the car roof.',
        ],
      },
      {
        kind: 'section',
        h2: '4. Orientation',
        paras: [
          'The afternoon sun in Lahore comes from the west. The shade should extend enough on the west side so the car stays covered at 3–5 pm, the hottest time.',
        ],
      },
      {
        kind: 'section',
        h2: '5. Heat proof and waterproof together',
        paras: [
          'The same coated fabric also keeps out monsoon rain, so one shade covers both seasons.',
          `Call or WhatsApp ${phone} for a free site survey in Lahore.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/pvc-fabric-shades', 'PVC fabric shades'],
          ['/blog/tensile-vs-fiberglass-vs-polycarbonate-shades', 'Tensile vs fiberglass vs polycarbonate'],
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Kya tensile shade waqai heat proof hota hai?',
        answer:
          'Ji haan, agar international grade PVC/PVDF fabric, halka rang aur sahi height ho. Ye UV rokta hai aur dhoop wapas karta hai, fiberglass ki tarah khud garam ho kar neeche garmi nahi phenkta.',
      },
      {
        question: 'Lahore mein shade ki direction kaisi honi chahiye?',
        answer:
          'Dopehar ke baad dhoop maghrib (west) se aati hai, is liye shade west ki taraf itna nikla ho ke 3 se 5 baje bhi gaari dhaki rahe.',
      },
    ],
  },
  // 19 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-restaurant-rooftop',
    path: '/blog/restaurant-rooftop-tensile-shade',
    label: 'Restaurant Rooftop Tensile Shade in Lahore',
    title: 'Restaurant Rooftop Tensile Shade in Lahore: Planning Guide | MTE',
    description:
      'Planning a tensile shade for a rooftop restaurant or cafe in Lahore: roof checks, wind, rain drainage, shapes, lighting and kitchen smoke. Free site survey.',
    eyebrow: 'Guide · Restaurants & cafes',
    h1: 'Restaurant Rooftop Tensile Shade in Lahore',
    lead: 'Rooftop seating is one of the best things a Lahore restaurant can offer, from Gulberg and MM Alam Road to Johar Town and DHA. But for half the year the roof is too hot by day, and in the monsoon a single shower empties it. A properly engineered tensile shade keeps the roof usable through both, and it becomes part of the restaurant’s look. This guide covers what to check before you build one.',
    ogImage: '/images/commercial.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Start with the roof itself',
        paras: [
          'A rooftop shade is only as safe as the slab and columns it sits on. Before any design, an engineer should look at where the building’s columns and beams are, the condition of the slab, the parapet height and whether there is waterproofing that must not be damaged.',
          'Most rooftop shades stand on steel columns placed over existing columns or beams, bolted to base plates or tied into the parapet. Drilling at random into a thin slab is how leaks and cracks start. During our free site survey Engr. Shaukat Rauf’s team marks the safe fixing points first and then plans the shade around them, not the other way round.',
        ],
      },
      {
        kind: 'section',
        h2: 'Wind is the main design load on a roof',
        paras: [
          'Wind is stronger at the top of a building than at ground level, and Lahore’s pre-monsoon storms can be sudden and violent. A rooftop membrane catches that wind like a sail, so the steel, the fixings and the fabric tension all have to be designed for uplift, not just for the fabric’s weight.',
          'Good practice on a roof includes:',
        ],
        items: [
          'Steel sized for wind uplift, with proper base plates and anchor bolts.',
          'Fabric tensioned firmly so it does not flap; a loose membrane wears out fast and is noisy for diners.',
          'Open sides or gaps where possible so wind can pass through instead of building pressure underneath.',
          'No temporary tarpaulin or thin sheet extensions tied on later.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain: where does the water go?',
        paras: [
          'A waterproof PVC or PVDF membrane keeps diners dry, but the rain it collects has to go somewhere. On a roof that means planning slopes so water drains to the corners and into existing roof drains or gutters, not onto the neighbour’s roof or the street below, and never pooling on the fabric.',
          'Flat fabric holds water and sags. Shapes with a clear fall, such as a hyper (twisted) sail, a cone or a barrel vault, shed rain naturally and also look more striking.',
        ],
      },
      {
        kind: 'section',
        h2: 'Choosing a shape that suits the restaurant',
        items: [
          'Hyper sails: angled, modern and good for irregular roofs; several sails can overlap at different heights.',
          'Cone or pyramid: a strong centrepiece over a lounge or bar area, with one high point that lets hot air rise.',
          'Barrel vault: a long curved roof that covers rows of tables evenly and drains to two sides.',
          'Cantilever: columns on one side only, leaving the view side completely open.',
        ],
        after: [
          'White or light fabric keeps the space coolest. If your brand needs a colour, it can be used on a smaller panel or edge while the main roof stays light.',
        ],
      },
      {
        kind: 'section',
        h2: 'Kitchen smoke, BBQ and heaters',
        paras: [
          'Many rooftop restaurants in Lahore run a BBQ or tandoor on the same roof. Smoke and heat must not collect under the fabric. The shade should leave the grill area open to the sky or keep a safe distance from it, and exhaust ducts should discharge well clear of the membrane. The same thinking applies to gas heaters in winter: keep them away from the fabric and follow the heater maker’s clearances.',
        ],
      },
      {
        kind: 'section',
        h2: 'Lighting and evening use',
        paras: [
          'Most rooftop business in Lahore happens after sunset. Light coloured fabric reflects light beautifully, so a few uplights aimed at the membrane can light the whole space softly. Light fittings and cable routes are easier to plan into the steel at design stage than to add later.',
        ],
      },
      {
        kind: 'section',
        h2: 'How the project runs',
        items: [
          'Free site survey and roof check.',
          'Shape, layout and fabric options discussed with the owner or architect.',
          'Steel fabricated at our Lahore workshop on Ferozepur Road.',
          'Installation planned to keep disruption to the restaurant short.',
        ],
        after: [
          `Call or WhatsApp ${phone} to book a survey. We are open 24 hours, so you can reach us after service too.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
          ['/pvc-fabric-shades', 'PVC fabric shades'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/heat-proof-shade-lahore', 'Heat proof shade for Lahore summer'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Kya restaurant ki chhat par tensile shade lag sakta hai?',
        answer:
          'Ji haan, lekin pehle engineer chhat ke columns, beams aur slab check karta hai. Steel columns sahi jagah par fix kiye jaate hain taake chhat mein leakage ya crack na aaye.',
      },
      {
        question: 'Rooftop shade aandhi mein ur to nahi jayega?',
        answer:
          'Chhat par hawa zyada hoti hai, is liye steel, anchor bolts aur fabric tension hawa ke uplift ke hisaab se design kiye jaate hain. Theek tension wala fabric phat-phat bhi nahi karta.',
      },
      {
        question: 'Barish ka paani kahan jayega?',
        answer:
          'Shade ki slope aisi rakhi jaati hai ke paani konon se chhat ke drain ya gutter mein jaye aur fabric par jama na ho.',
      },
    ],
  },
  // 20 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-hospital-shades',
    path: '/blog/hospital-parking-and-walkway-shades',
    label: 'Hospital Parking and Walkway Shades',
    title: 'Hospital Parking Shades & Walkway Canopies in Pakistan | MTE',
    description:
      'How to plan hospital parking shades, drop-off canopies and covered walkways: patient flow, ambulance clearance, wheelchairs, rain and night lighting.',
    eyebrow: 'Guide · Hospitals & clinics',
    h1: 'Hospital Parking Shades and Walkway Canopies',
    lead: 'At a hospital, shade is not a luxury. Patients wait in the sun, wheelchairs are pushed across open car parks, and families carry the elderly from the car to the door in rain. A well planned set of parking shades, a covered drop-off and linked walkways makes a hospital or clinic safer and kinder to use. Here is what matters when planning them.',
    ogImage: '/images/commercial.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Map the patient journey first',
        paras: [
          'Before choosing any shade, walk the route a patient takes: from the gate, to parking, to the entrance, to emergency, OPD and the pharmacy. The places where people stop and wait matter most. These are usually the main drop-off, the emergency bay, OPD queues, the pharmacy window and the pick-up point.',
          'Shading those points first, and connecting them with covered walkways, gives the most benefit to patients even before the whole car park is covered.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drop-off and emergency canopies',
        items: [
          'Clear height high enough for ambulances and larger vehicles, checked against the hospital’s own fleet.',
          'Width for a vehicle plus space to open doors and unload a stretcher or wheelchair on both sides.',
          'Columns kept away from the driving line and protected from bumps.',
          'The canopy should meet the building entrance with no open gap, so patients stay dry from car door to door.',
        ],
        after: [
          'Cantilever designs work well here because the columns stand on one side and the drive-through stays clear.',
        ],
      },
      {
        kind: 'section',
        h2: 'Staff and visitor parking',
        paras: [
          'Staff cars often stand all day in full sun. Long runs of cantilever or two-post parking shades cover rows of cars with fewer columns, which makes parking and cleaning easier. Doctors on night duty and visitors at odd hours also benefit from lighting fixed to the shade steel.',
          'Where the car park is used by ambulances or delivery trucks, keep those lanes either open or under higher shades, and plan the column grid with the hospital’s traffic plan.',
        ],
      },
      {
        kind: 'section',
        h2: 'Covered walkways between blocks',
        paras: [
          'Many hospitals in Lahore, Islamabad and Rawalpindi have grown block by block, so patients cross open ground between OPD, labs, wards and the main building. A walkway canopy along these routes keeps patients, staff and trolleys out of the sun and rain.',
          'Walkways should be wide enough for two wheelchairs or a trolley to pass, have no low edges at head height, and drain away from the path so the floor does not stay wet and slippery.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric and finish',
        paras: [
          'Coated PVC or PVDF fabric is waterproof and heat proof, and light colours keep the space under it cooler and brighter. The membrane is easy to wash, which suits a hospital setting. Steel is treated against rust and painted to match the building. HDPE shade cloth is cheaper and breathes, but it lets rain through, so we usually suggest it only for areas that do not need to stay dry.',
        ],
      },
      {
        kind: 'section',
        h2: 'Building with a hospital still running',
        paras: [
          'A hospital cannot close for construction. Steel is fabricated at our workshop and brought to site ready to fix, so on-site work is mostly assembly and fabric installation. Work can be phased area by area, and emergency access is kept open at all times. We are open 24 hours and can plan around the hospital’s quieter times.',
          `For a free site survey of a hospital or clinic in Lahore, Islamabad, Rawalpindi or elsewhere in Pakistan, call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for plazas, hospitals and societies'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/swimming-pool-shades', 'Walkway canopies'],
          ['/car-parking-shades', 'Car parking shades'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Hospital ke drop-off par kis tarah ka shade behtar hai?',
        answer:
          'Aksar cantilever canopy, kyunke columns aik taraf hote hain aur gaari ya ambulance ka rasta khula rehta hai. Height aur width hospital ki gaariyon ke hisaab se rakhi jaati hai.',
      },
      {
        question: 'Kya hospital chalte hue shade lag sakta hai?',
        answer:
          'Ji haan. Steel workshop mein tayyar hota hai aur site par sirf assembly hoti hai. Kaam hissa hissa kiya jata hai aur emergency ka rasta hamesha khula rehta hai.',
      },
      {
        question: 'Walkway canopy kitni chauri honi chahiye?',
        answer:
          'Itni ke do wheelchairs ya aik trolley aaram se guzar sake. Exact size survey mein rasta naap kar tay kiya jata hai.',
      },
    ],
  },
  // 21 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-padel-roof',
    path: '/blog/padel-court-roof-guide',
    label: 'Padel Court Roof Guide',
    title: 'Padel Court Roof in Pakistan: What Decides the Cost | MTE',
    description:
      'What decides the cost of a padel court roof in Pakistan: span, clear height, number of courts, fabric, lighting and foundations. No guesswork, free survey.',
    eyebrow: 'Guide · Sports roofs',
    h1: 'Padel Court Roof Guide: What Decides the Cost',
    lead: 'Padel has grown fast in Lahore, Islamabad and other cities, and most club owners soon learn that an open court loses players in the summer afternoon and every time it rains. A roof turns the court into a year-round business. We do not publish prices, because every roof is different, but here are the factors that decide the cost so you can plan with your engineer.',
    ogImage: '/images/project_sports_arena.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: '1. Span: one court or several',
        paras: [
          'A padel court is a long rectangle, and players need open space around the glass walls. The roof has to span across the full width with no columns inside the playing area. Covering two or more courts side by side under one roof can mean either a single wider span or intermediate columns placed between courts, outside the playing zones.',
          'Wider clear spans need deeper steel trusses or arches, so span is usually the biggest single factor in steel weight.',
        ],
      },
      {
        kind: 'section',
        h2: '2. Clear height',
        paras: [
          'Lobs are part of padel, so the ball goes high. The roof needs generous clear height over the court, and federation guidance on minimum height should be checked for the level of play you plan to host. Taller columns and higher arches use more steel and must resist more wind, which adds to the cost but makes the court much better to play on.',
        ],
      },
      {
        kind: 'section',
        h2: '3. Roof shape',
        items: [
          'Arch truss with tensile membrane: clear span, natural light, good rain run-off. This is the system we used on our 1,800 m² padel and multi-sport arena in Lahore.',
          'Barrel vault fabric roof: smooth curved look, suits one or two courts.',
          'Steel portal frame with sheet roof: cheaper per area in some cases but hotter and louder in rain.',
        ],
      },
      {
        kind: 'section',
        h2: '4. Fabric choice',
        paras: [
          'Coated PVC or PVDF membrane is waterproof and heat proof and lets soft daylight through, so day games may need little or no lighting. PVDF holds its colour and stays cleaner for longer. HDPE shade cloth only gives shade; it does not stop rain, so it suits outdoor courts where rain cover is not needed.',
        ],
      },
      {
        kind: 'section',
        h2: '5. Open sides or closed',
        paras: [
          'Most padel roofs in Pakistan are left open on the sides for air flow, which keeps the court cooler. Side curtains or wind screens can be added on the windward side to stop driving rain. Fully enclosed halls need ventilation and cost more.',
        ],
      },
      {
        kind: 'section',
        h2: '6. Lighting, fans and fixtures',
        paras: [
          'Evening play is where many clubs earn most. Floodlights, cable trays and fans should be planned into the steel from day one so fixing points and loads are accounted for. Adding them later can mean extra brackets and rework.',
        ],
      },
      {
        kind: 'section',
        h2: '7. Foundations and site',
        paras: [
          'Arches and portal frames push outwards and upwards at their bases, so foundations are sized to resist that thrust and wind uplift. Soil, existing slabs and access for cranes all change foundation work. A rooftop padel court is a separate case and needs a full structural check of the building.',
          'If the courts already exist, the column positions must work around the glass walls and turf. If you are still planning, design the roof and courts together.',
        ],
      },
      {
        kind: 'section',
        h2: 'Getting an accurate quote',
        paras: [
          `Share your plot size, number of courts and whether the courts are already built. After a free site survey, Engr. Shaukat Rauf’s team gives a written proposal based on your actual site. Call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/padel-court-shades', 'Padel court shades and sports roofs'],
          ['/tensile-structures', 'Tensile structures in Pakistan'],
          ['/blog/what-is-a-tensile-structure', 'What is a tensile structure?'],
          ['/car-parking-shade-price', 'What decides shade prices'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Padel court ki chhat ki qeemat kin cheezon se tay hoti hai?',
        answer:
          'Span (kitne courts), clear height, roof ki shape, fabric, lighting aur foundation. Is liye hum fixed rate nahi dete; site survey ke baad likhit proposal dete hain.',
      },
      {
        question: 'Kya court ke andar column aayega?',
        answer:
          'Nahi. Roof clear span design kiya jata hai taake playing area mein koi column na ho. Kai courts hon to columns courts ke darmiyan, khel ke area se bahar rakhe jaate hain.',
      },
      {
        question: 'Kya tensile roof ke neeche barish mein khel sakte hain?',
        answer:
          'Ji haan, PVC/PVDF membrane waterproof hai. Tez tirchhi barish ke liye hawa wali side par screen lagai ja sakti hai.',
      },
    ],
  },
  // 22 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-pool-shade',
    path: '/blog/swimming-pool-shade-guide',
    label: 'Swimming Pool Shade Design Guide',
    title: 'Swimming Pool Shade Design in Pakistan: A Practical Guide | MTE',
    description:
      'Designing a swimming pool shade in Pakistan: UV cover, chlorine-resistant fittings, privacy, fabric choice, shapes and placement for homes, clubs and hotels.',
    eyebrow: 'Guide · Pools',
    h1: 'Swimming Pool Shade Design in Pakistan',
    lead: 'From May to September an open pool in Lahore or Islamabad is too hot to use for most of the day, the water warms up and chlorine burns off quickly. A tensile shade fixes much of that, and it can add privacy for families too. This guide covers the design choices for home, farmhouse, club and hotel pools.',
    ogImage: '/images/luxury_pool.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-11-30', updated: '2026-11-30', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'What a pool shade should do',
        items: [
          'Block harmful UV so swimmers, especially children, are protected during the day.',
          'Keep the water and the deck cooler so the pool can be used in the afternoon.',
          'Reduce sunlight on the water, which helps cut chlorine loss and algae growth.',
          'Give privacy from neighbouring roofs and upper windows where needed.',
        ],
      },
      {
        kind: 'section',
        h2: 'Chlorine and humidity: choose the right fittings',
        paras: [
          'The air around a pool is humid and carries chlorine. Ordinary bolts and plates rust quickly in that air, leaving stains on the deck and weakening connections. Pool shades should use stainless steel fittings and cables, and the steel frame should be treated and painted to resist corrosion. Ask about this specifically; it is the most common shortcut on cheap pool shades.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric: breathable or waterproof',
        paras: [
          'HDPE shade cloth is permeable. It blocks most UV, lets hot air and light rain pass, and keeps the area airy. It suits pools used mainly for daytime swimming.',
          'PVC or PVDF coated membrane is waterproof. It keeps the deck dry in rain and gives a more finished, architectural look, which suits hotels, clubs and pools with seating or a lounge alongside.',
          'Light colours stay cooler. If privacy matters, a denser fabric on the overlooked side can block views without darkening the whole pool.',
        ],
      },
      {
        kind: 'section',
        h2: 'Shapes and placement',
        items: [
          'Hyper sails: overlapping angled sails, ideal for irregular pools and a modern look.',
          'Barrel or arch canopy: covers a lap pool along its length.',
          'Cantilever: columns on one side only, keeping the pool edge and lawn clear.',
          'Partial shade: covering the shallow end and the seating area only, leaving part of the pool open to the sky.',
        ],
        after: [
          'Columns should stand outside the pool shell and away from the coping, with foundations that do not disturb the pool structure or its pipes. That is checked during the site survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'Sun path and height',
        paras: [
          'In Pakistan the summer sun is high at noon and comes in low from the west in the late afternoon. A shade that only covers the pool at midday leaves it exposed when families actually swim. Extending the shade, or angling a sail, on the west side keeps the water covered later in the day. Enough height lets warm air escape and keeps the space from feeling closed in.',
        ],
      },
      {
        kind: 'section',
        h2: 'Walkways and changing areas',
        paras: [
          'At clubs, hotels and schools, the walk from changing rooms to the pool is often the hottest part on bare feet. A connected walkway canopy covers that route and ties the design together. Lighting along the steel makes evening swims safer.',
        ],
      },
      {
        kind: 'section',
        h2: 'Book a survey',
        paras: [
          `We build pool shades for homes, farmhouses, clubs and hotels across Lahore, Islamabad, Rawalpindi and the rest of Pakistan. Call or WhatsApp ${phone} for a free site survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/swimming-pool-shades', 'Swimming pool shades and walkways'],
          ['/pvc-fabric-shades', 'PVC fabric shades'],
          ['/tensile-structures-islamabad', 'Tensile structures in Islamabad'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Swimming pool shade ke liye kaunsa fabric behtar hai?',
        answer:
          'Agar sirf dhoop se bachna hai to HDPE shade cloth, jo hawa guzarta hai. Agar barish se bhi bachna hai aur lounge area hai to waterproof PVC ya PVDF membrane.',
      },
      {
        question: 'Pool ke qareeb steel ko zang kyun lagta hai?',
        answer:
          'Pool ki hawa mein nami aur chlorine hoti hai. Is liye stainless steel fittings aur treated, painted steel frame istemal karna zaroori hai.',
      },
      {
        question: 'Kya shade se pool mein privacy mil sakti hai?',
        answer:
          'Ji haan. Jis taraf se padosi ki chhat ya khirki nazar aati hai, us taraf ghana fabric ya side panel lagaya ja sakta hai.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-marquee',
    path: '/blog/tensile-marquee-vs-steel-hall',
    label: 'Tensile Marquee vs Steel Hall',
    title: 'Tensile Marquee vs Steel Marquee Hall: Which to Build? | MTE',
    description:
      'Planning a marquee or wedding venue on GT Road or the outskirts of Lahore and Islamabad? Tensile canopy vs steel-sheet hall: heat, look, speed, rain and upkeep.',
    eyebrow: 'Guide · Event venues',
    h1: 'Tensile Marquee vs Steel Marquee Hall',
    lead: 'Marquee and wedding-venue owners around Lahore, Gujranwala, Islamabad and along GT Road usually choose between two roofs: a steel frame with metal sheets, or a tensile fabric canopy. Both can host a large function. They differ in heat, looks, build time and what the guests feel on a June evening.',
    ogImage: '/images/hero_flagship.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Heat under the roof',
        paras: [
          'A metal sheet roof soaks up the sun all afternoon and radiates heat down onto the guests in the evening, which pushes up the cooling load. A light-coloured tensile fabric reflects most of the sun and lets heat escape, so the space under it starts cooler and needs less cooling.',
        ],
      },
      {
        kind: 'section',
        h2: 'Look and lighting',
        paras: [
          'Tensile canopies give the high, flowing shapes people photograph, and they glow beautifully when lit from below at night. A sheet hall looks like a shed from outside unless it is clad and decorated, which adds cost and time.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain and wind',
        items: [
          'Tensile: coated PVC fabric is waterproof; the shape and slope are designed so water runs to set drain points.',
          'Steel sheet: watertight when well detailed, but noisy in heavy rain and prone to leaks at joints and bolt holes over time.',
          'Both need foundations and fixings designed for wind — open sites on GT Road catch strong gusts.',
        ],
      },
      {
        kind: 'section',
        h2: 'Mixed approach',
        paras: [
          'Many venues use a steel hall for the main covered area and a tensile canopy for the entrance, walkway, stage front or outdoor dining. This gives a striking arrival and a cooler outdoor area without rebuilding the whole venue.',
        ],
      },
      {
        kind: 'section',
        h2: 'Planning a venue',
        paras: [
          'Share your plot size, guest capacity and the areas you want covered. Our engineer visits, measures and proposes a layout with a written quotation.',
          `Call or WhatsApp ${phone} for a free site survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/tensile-structures', 'Tensile structures in Pakistan'],
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
          ['/tensile-structures-islamabad', 'Tensile structures in Islamabad'],
          ['/blog/what-is-a-tensile-structure', 'What is a tensile structure?'],
        ],
      },
    ],
    faqs: [
      { question: 'Marquee ke liye tensile behtar hai ya steel sheet?', answer: 'Garmi aur dekhne ke lihaaz se tensile behtar hai, kyun ke fabric dhoop wapas karta hai aur raat ko roshni mein khoobsurat lagta hai. Kai venue main hall steel ka aur entrance, walkway ya outdoor dining tensile ka banate hain.' },
      { question: 'Can a tensile canopy be added to an existing marquee?', answer: 'Yes. Entrances, walkways, stage fronts and outdoor dining areas are common add-ons, designed around the existing building.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-bahria-lahore',
    path: '/blog/bahria-town-car-shade-guide',
    label: 'Bahria Town Lahore Car Shade Guide',
    title: 'Car Shade in Bahria Town Lahore: Designs & Rules | MTE',
    description:
      'Car parking and porch shades for Bahria Town Lahore homes: designs by plot size, colours, drainage and what to check with the society before you build.',
    eyebrow: 'Guide · Bahria Town Lahore',
    h1: 'Car Shade in Bahria Town Lahore',
    lead: 'Bahria Town Lahore has everything from 5 marla homes to 2 kanal villas, plus commercial blocks and apartments. The right car shade depends on the plot, the elevation and the society’s rules. This guide covers what owners usually ask before booking a survey.',
    ogImage: '/images/luxury_car_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Designs by plot size',
        items: [
          '5–8 marla: wall mounted shade so the short driveway stays clear.',
          '10 marla: wall mounted or cantilever for two cars side by side.',
          '1 kanal and above: cantilever, arch or sail designs that match a larger front.',
          'Commercial and apartment blocks: double-side parking shades for rows of cars.',
        ],
      },
      {
        kind: 'section',
        h2: 'Colours that suit Bahria elevations',
        paras: [
          'Off-white, beige and light grey sit well with most Bahria Town fronts and keep the porch cooler. Darker colours hide dust but run warmer in summer.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drainage',
        paras: [
          'The fabric slope should send rain into your own lawn or drain. Water falling onto the street or a neighbour’s wall causes complaints, so we plan the drain point in the design and add a gutter where needed.',
        ],
      },
      {
        kind: 'section',
        h2: 'Society rules',
        paras: [
          'Bahria Town has rules for structures inside the plot, such as height and projection. Check with the society before installation; we can help you prepare the details.',
          `Call or WhatsApp ${phone} for a free site survey in Bahria Town Lahore.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-bahria-town', 'Car parking shades in Bahria Town'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/blog/car-shade-approval-dha-lda-cda', 'Do you need DHA, LDA or CDA approval?'],
          ['/blog/wall-mounted-car-shade-guide', 'Wall mounted car shade guide'],
        ],
      },
    ],
    faqs: [
      { question: 'Bahria Town Lahore mein 5 marla ghar ke liye kaun sa shade?', answer: 'Wall mounted shade, kyun ke is mein driveway mein column nahi aata aur choti jagah poori istemal hoti hai.' },
      { question: 'Do I need Bahria Town permission for a porch shade?', answer: 'Rules can apply to height and projection, so check with the society first. We can help you with the drawing and details.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-hail-islamabad',
    path: '/blog/hail-proof-car-shade-islamabad',
    label: 'Hail Proof Car Shade in Islamabad',
    title: 'Hail Proof Car Shade in Islamabad: What Protects Your Car | MTE',
    description:
      'Islamabad and Rawalpindi get sudden spring hail. What makes a car shade hail-resistant: fabric, tension, slope and frame, and when a shade needs checking.',
    eyebrow: 'Guide · Islamabad weather',
    h1: 'Hail Proof Car Shade in Islamabad',
    lead: 'A spring hailstorm in Islamabad or Rawalpindi can dent a car roof and crack a windscreen in minutes. A well-built tensile shade protects the car because the fabric gives slightly and sheds the hail. A poorly built one can tear or collapse under the weight of ice and water. The difference is in the details.',
    ogImage: '/images/hero_flagship.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why tensile fabric handles hail',
        paras: [
          'Stretched fabric flexes slightly when a hailstone hits, so it absorbs the impact instead of cracking like a fibreglass or polycarbonate sheet. The hail then bounces and slides off along the slope.',
        ],
      },
      {
        kind: 'section',
        h2: 'What makes the difference',
        items: [
          'Tension: tight fabric sheds hail; loose fabric sags and holds it.',
          'Slope: enough fall so ice and water cannot collect in a pocket.',
          'Fabric grade: thick, coated PVC fabric resists punctures far better than thin sheet or net.',
          'Frame and foundations: sized for wind gusts, which often arrive with hail.',
        ],
      },
      {
        kind: 'section',
        h2: 'After a storm',
        paras: [
          'Look for sagging, water pockets or loosened fixings. Clear any built-up ice or debris gently with a soft brush, never a sharp tool. If the fabric has gone slack, call us to re-tension it before the next storm.',
        ],
      },
      {
        kind: 'section',
        h2: 'Get a shade built for Islamabad',
        paras: [
          `Our Islamabad workshop is in G-12/4. Call or WhatsApp ${phone} for a free site survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
          ['/car-parking-shades-rawalpindi', 'Car parking shades in Rawalpindi'],
        ],
      },
    ],
    faqs: [
      { question: 'Kya tensile shade ole (hail) mein phat jata hai?', answer: 'Achi tension, sahi slope aur mota coated fabric ho to nahi. Ole takra kar phisal jate hain. Dheela fabric jis mein paani ya baraf jama ho, wahi kharab hota hai.' },
      { question: 'Should I check my shade after a hailstorm?', answer: 'Yes. Look for sagging, pockets of water or loose fixings, and call us to re-tension if needed.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-fabric-colours',
    path: '/blog/pvc-fabric-colours-guide',
    label: 'PVC Fabric Colours Guide',
    title: 'PVC Fabric Colours for Car Shades: Heat, Dust & Looks | MTE',
    description:
      'Which PVC fabric colour should you choose for a car shade? How white, beige, grey and dark colours compare on heat, dust and matching your house front.',
    eyebrow: 'Guide · Fabric',
    h1: 'PVC Fabric Colours for Car Shades',
    lead: 'Fabric colour changes how cool your car stays, how clean the shade looks after a dusty month and how well it suits the house. There is no single right answer, but there are clear trade-offs.',
    ogImage: '/images/luxury_car_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 4 },
    blocks: [
      {
        kind: 'section',
        h2: 'Colour and heat',
        items: [
          'White and off-white: reflect the most sun, coolest underneath, bright soft light.',
          'Beige and sand: nearly as cool, warmer tone, hide light dust better.',
          'Light grey: cool, modern, and shows less dust than white.',
          'Dark colours (dark grey, blue, maroon): hide dirt but absorb more heat.',
        ],
      },
      {
        kind: 'section',
        h2: 'Dust and cleaning',
        paras: [
          'In dusty areas and near busy roads, white shows dirt fastest. A PVDF top coat helps any colour stay cleaner because dust washes off more easily. Rinse with plain water and a soft brush a few times a year.',
        ],
      },
      {
        kind: 'section',
        h2: 'Matching the house',
        paras: [
          'Modern white or grey fronts suit white or light grey fabric. Brick, stone and Spanish-style elevations often look best with beige or sand. Bring a photo of your house front to the survey and we will help you choose.',
          `Call or WhatsApp ${phone} for a free site survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/pvc-fabric-shades', 'PVC fabric shades'],
          ['/blog/heat-proof-shade-lahore', 'Heat proof shade for Lahore summer'],
          ['/blog/car-porch-shade-designs', 'Car porch shade designs'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
        ],
      },
    ],
    faqs: [
      { question: 'Car shade ke liye sab se thanda rang kaun sa hai?', answer: 'Safaid ya off-white sab se zyada dhoop wapas karta hai. Beige aur light grey bhi kaafi thande rehte hain aur mitti kam dikhati hain.' },
      { question: 'Does a dark shade get hotter?', answer: 'Yes. Dark fabric absorbs more sun, so the space underneath is warmer than under white, beige or light grey.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-fabric-replacement',
    path: '/blog/tensile-fabric-replacement-guide',
    label: 'Tensile Fabric Replacement Guide',
    title: 'Tensile Fabric Replacement: When to Re-Tension or Replace | MTE',
    description:
      'Is your car shade fabric sagging, torn or faded? How to tell whether it needs re-tensioning, a repair or new fabric, and how replacement on an old frame works.',
    eyebrow: 'Guide · Repairs',
    h1: 'Tensile Fabric Replacement: Re-Tension, Repair or Replace?',
    lead: 'Most tired car shades do not need a new frame. A sagging shade often only needs re-tensioning, a small tear can sometimes be patched, and a faded or brittle fabric can be replaced on the existing steel. The trick is knowing which one you are looking at, because the wrong fix costs money and still leaves you with a shade that holds water.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Signs your shade needs attention',
        items: [
          'Water collects in a pocket after rain instead of running off.',
          'The fabric flaps or drums loudly in the wind.',
          'Wrinkles have appeared that were not there when it was new.',
          'Small holes, worn corners or tears near the edges and fixing points.',
          'The fabric feels stiff or chalky, or light now comes through it.',
          'Rust stains running from the frame onto the fabric.',
        ],
      },
      {
        kind: 'section',
        h2: 'Re-tensioning: when the fabric is fine but loose',
        paras: [
          'Tensile fabric is installed stretched tight, and over the first year or two it can relax slightly, especially after a very hot summer. Fixings and cables can also loosen after storms. If the fabric itself is still strong, clean and waterproof, the fix is to pull it tight again at the corners and edges.',
          'Do not leave a slack shade until the monsoon. A loose membrane lets rainwater pond, and a pond of water is heavy enough to stretch the fabric further or bend a light frame. Re-tensioning before the rains is the cheapest maintenance you can do.',
        ],
      },
      {
        kind: 'section',
        h2: 'Repair: small, local damage',
        paras: [
          'A small cut from a falling branch or a sharp object can often be repaired with a welded or bonded patch of matching fabric, as long as the area around it is still sound. Repairs are not a good idea when the fabric is torn along a seam under high tension, when there are many holes, or when the material has become brittle with age. In those cases a patch only moves the failure a few inches.',
        ],
      },
      {
        kind: 'section',
        h2: 'Replace: when the fabric has reached the end of its life',
        paras: [
          'Fabric ages fastest in strong sun, dust and polluted air. Cheap HDPE net and thin uncoated sheet wear out much sooner than coated PVC or PVDF membranes. When the fabric is brittle, discoloured right through, leaking in several places or tearing easily, it is time for new fabric.',
          'Replacing the fabric is also a chance to upgrade. Many older shades in Lahore and Rawalpindi were built with HDPE net, which lets rain through. Changing to a coated PVC or PVDF membrane makes the same shade fully waterproof. Our international-grade fabric is heat proof and waterproof and is designed for up to 20 years of service.',
        ],
      },
      {
        kind: 'section',
        h2: 'Can new fabric go on my old frame?',
        paras: [
          'Usually yes, but the frame must be checked first. We look at:',
        ],
        items: [
          'Rust at the base of columns, welds and fixing plates.',
          'Bent arms or pipes from wind or a vehicle impact.',
          'Foundations: cracks, movement or loose anchor bolts.',
          'Whether the frame is strong enough for a waterproof membrane, which catches more wind and rain load than open net.',
        ],
        after: [
          'If the frame is sound, it is cleaned, any rust is treated and repainted, and new fabric is cut and welded to fit it. If parts are weak, we replace or strengthen those parts rather than the whole structure where we can.',
        ],
      },
      {
        kind: 'section',
        h2: 'How replacement works',
        items: [
          'Site visit: we measure the existing frame and check its condition.',
          'Fabric pattern: the new membrane is cut and heat-welded in the workshop to the frame size.',
          'Removal: the old fabric is taken down and the frame is cleaned and touched up.',
          'Installation: the new fabric is fitted and tensioned evenly at every corner and edge.',
          'Handover: we show you what to check during the year, especially before the monsoon.',
        ],
      },
      {
        kind: 'section',
        h2: 'Shades built by other companies',
        paras: [
          `We also look at shades installed by other contractors and assess each one on its own condition. Repairs, re-tensioning and fabric replacement are all services we offer from our Lahore and Islamabad workshops. Call or WhatsApp ${phone} for a free site survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
          ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE fabric'],
          ['/blog/how-long-does-a-tensile-shade-last', 'How long does a tensile shade last?'],
          ['/pvc-fabric-shades', 'PVC fabric shades'],
        ],
      },
    ],
    faqs: [
      { question: 'Purane frame par naya fabric lag sakta hai?', answer: 'Aksar haan. Pehle frame, welding aur foundation check hoti hai. Agar frame mazboot hai to zang saaf karke naya fabric lagaya jata hai.' },
      { question: 'Shade dheela ho gaya hai, kya fabric badalna parega?', answer: 'Zaroori nahi. Agar fabric theek hai to sirf re-tensioning kaafi hoti hai. Barish se pehle karwa lein taa ke paani jama na ho.' },
      { question: 'Can you replace HDPE net with waterproof fabric?', answer: 'Yes, if the frame is strong enough for the extra wind and rain load. We check the frame first and strengthen parts if needed.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-foundation',
    path: '/blog/car-shade-foundation-guide',
    label: 'Car Shade Foundation Guide',
    title: 'Car Shade Foundations: Footings, Anchor Bolts & Walls | MTE',
    description:
      'Why the foundation decides if a car shade stays straight: footings for cantilever and pole sheds, anchor bolts, and fixing to walls and existing floors.',
    eyebrow: 'Guide · Engineering',
    h1: 'Car Shade Foundation Design: What Holds the Shade Up',
    lead: 'People choose a car shade by its fabric and shape, but the part that decides whether it stays straight for years is underground. A tensile shade is light, yet wind pulls hard on it, both sideways and upwards. The foundation and its anchor bolts have to resist that pull, which is why a shade on a weak footing leans, rocks or fails in the first strong storm.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why a light shade needs a strong base',
        paras: [
          'A fabric roof weighs little, so it is tempting to think a small block of concrete will do. The real load is wind. A stretched membrane acts like a sail: a gust can push it sideways and lift it upwards at the same time. On a cantilever shade, the arm reaching over the car also tries to tip the column forward. The footing must be heavy and deep enough to stop the column from rotating or pulling out of the ground.',
        ],
      },
      {
        kind: 'section',
        h2: 'Cantilever shades: the most demanding',
        paras: [
          'A cantilever shade has columns only at the back, so all the load comes down through one line of footings. Those footings work hard, because they hold both the weight and the overturning effect of the long arm. They are designed for the span of the arm, the height, the fabric area and the wind exposure of the site. A rooftop or an open plot on the edge of the city sees stronger gusts than a sheltered driveway between houses.',
          'This is also why a cantilever shade should never be copied from another house with different soil or a longer span. The footing is part of the design, not an afterthought.',
        ],
      },
      {
        kind: 'section',
        h2: 'Pole and 4-post sheds',
        paras: [
          'A 4-post or 2-post shed spreads the load over more columns, so each footing carries less. The footings are usually smaller than for a cantilever of the same size, but they still need to resist uplift. Long rows of commercial parking also need bracing so the whole line does not sway.',
        ],
      },
      {
        kind: 'section',
        h2: 'Anchor bolts and base plates',
        items: [
          'Anchor bolts are set in the concrete and the column base plate is bolted to them.',
          'Their position must be accurate. If the bolts are out, the column will not sit plumb.',
          'Bolts are tightened, levelled and protected from rust once the frame is up.',
          'On an existing concrete floor, chemical or mechanical anchors can be drilled in, but only after checking the slab is thick and strong enough.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fixing to a wall instead of the ground',
        paras: [
          'A wall mounted shade moves the load into a wall, so the wall becomes the foundation. A solid brick or concrete wall in good condition can carry brackets well. A thin boundary wall, a wall with cracks or a wall shared with a neighbour may not, and in that case we suggest a slim column at the back instead. We check the wall during the survey before recommending a wall fixing.',
        ],
      },
      {
        kind: 'section',
        h2: 'Site conditions we check',
        items: [
          'Soil: filled ground, soft soil and old plots behave differently from firm natural ground.',
          'Underground lines: water, gas, sewer and electricity must be traced before digging.',
          'Drainage: footings should not sit where rainwater collects.',
          'Existing floors: tiles, pavers or a thin slab may need cutting and a proper footing beneath.',
          'Exposure: rooftops and open plots get stronger wind than sheltered driveways.',
        ],
      },
      {
        kind: 'section',
        h2: 'Mistakes that make shades lean',
        items: [
          'Footings sized by guesswork or copied from another site.',
          'Columns bolted into floor tiles or a thin topping instead of real concrete.',
          'Concrete loaded before it has had time to gain strength.',
          'No allowance for uplift, so the shade rocks in strong gusts.',
        ],
        after: [
          `Our engineering team designs the footing for each site after a free survey, in Lahore, Islamabad, Rawalpindi and across Pakistan. Call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/blog/wall-mounted-car-shade-guide', 'Wall mounted car shade guide'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/pole-parking-shed-guide', 'Pole parking shed: 2-post vs 4-post'],
        ],
      },
    ],
    faqs: [
      { question: 'Cantilever shade ki foundation itni bari kyun hoti hai?', answer: 'Kyun ke saare columns peeche hote hain aur lamba arm column ko aage ki taraf girane ki koshish karta hai. Hawa bhi shade ko upar khenchti hai, is liye footing gehri aur bhaari banani parti hai.' },
      { question: 'Kya shade ko purane farsh par bolt kiya ja sakta hai?', answer: 'Sirf tab jab slab mota aur mazboot ho. Tiles ya patli tah par column lagana theek nahi, wahan sahi footing banani chahiye.' },
      { question: 'Can a shade be fixed to my boundary wall?', answer: 'If the wall is solid and in good condition, yes. A thin, cracked or shared wall may need a slim column instead. We check during the survey.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-steel-finish',
    path: '/blog/galvanized-vs-painted-steel-frame',
    label: 'Galvanized vs Painted Steel Frame',
    title: 'Galvanized vs Painted Steel Shade Frame: Rust & Life | MTE',
    description:
      'Hot-dip galvanized or painted steel for a shade or shed frame? How each fights rust, why coastal Karachi differs, and what to ask your supplier.',
    eyebrow: 'Guide · Materials',
    h1: 'Galvanized vs Painted Steel Frames for Shades and Sheds',
    lead: 'The fabric usually gets the attention, but rust in the steel frame is what ends many shades early. The finish on the steel decides how quickly that happens. Paint, hot-dip galvanizing, and galvanizing with paint on top each protect steel in a different way, and the right choice depends on where you are. A sheltered porch in Islamabad and a seafront plot in Karachi are very different jobs.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'How steel rusts on a shade',
        paras: [
          'Steel rusts when water and oxygen reach bare metal. On a shade frame the trouble spots are always the same: the base of the columns where water and dust sit, welds, bolt holes, the inside of pipes and anywhere the coating has been scratched during installation. Salt in the air, as in Karachi, and industrial pollution speed the process up.',
        ],
      },
      {
        kind: 'section',
        h2: 'Painted steel',
        paras: [
          'Painted frames are cleaned, primed and given a top coat, often a PU or epoxy system. A good paint system on properly prepared steel looks smart and comes in any colour. Its weakness is that paint is only a barrier: once it is scratched or chipped, rust can start at that spot and creep underneath. Painted frames need touch-ups over the years, especially at the column bases.',
        ],
      },
      {
        kind: 'section',
        h2: 'Hot-dip galvanized steel',
        paras: [
          'In hot-dip galvanizing, the finished steel parts are dipped in molten zinc. The zinc bonds to the steel inside and out, including the inside of pipes, which paint cannot reach. Zinc also protects the steel sacrificially: if the surface is scratched, the zinc around it corrodes first and protects the exposed steel. The finish is a dull silver-grey rather than a chosen colour.',
        ],
      },
      {
        kind: 'section',
        h2: 'Galvanized plus paint (duplex)',
        paras: [
          'For the best of both, galvanized steel can also be painted. The zinc protects the steel, and the paint protects the zinc and gives the colour you want. This combination is worth considering for coastal sites, rooftops and any project where the frame must look good for a long time.',
        ],
      },
      {
        kind: 'compare',
        h2: 'Quick comparison',
        headers: ['', 'Painted', 'Hot-dip galvanized', 'Galvanized + paint'],
        rows: [
          ['Protection inside pipes', 'Limited', 'Yes', 'Yes'],
          ['If scratched', 'Rust can start', 'Zinc protects', 'Zinc protects'],
          ['Colour choice', 'Any', 'Silver-grey', 'Any'],
          ['Upkeep', 'Regular touch-ups', 'Low', 'Low'],
          ['Best for', 'Sheltered inland sites', 'Most outdoor frames', 'Coastal and high-exposure sites'],
        ],
      },
      {
        kind: 'section',
        h2: 'Why coastal Karachi is different',
        paras: [
          'Near the sea, humid air carries salt that settles on the frame and keeps the surface damp. Paint alone struggles here, and plain bolts and cables can rust quickly. For Karachi, especially Clifton, DHA and sites near the coast, the frame finish, the bolts and the cable fittings all matter. Stainless or galvanized fittings, sealed joints and drainage at the column bases help a great deal.',
        ],
      },
      {
        kind: 'section',
        h2: 'Lahore, Islamabad and Rawalpindi',
        paras: [
          'Inland, the threats are monsoon rain, dust that holds moisture against the steel, and pollution near busy roads and industrial areas. A good paint system works on many sheltered residential shades. For industrial sheds, open parking lots and rooftops, galvanizing gives more peace of mind.',
        ],
      },
      {
        kind: 'section',
        h2: 'What to ask any supplier',
        items: [
          'Is the frame hot-dip galvanized, painted, or both? Get it written in the quotation.',
          'How is the steel cleaned and primed before painting?',
          'What are the bolts and cable fittings made of?',
          'How are welds and cut ends protected after site work?',
          'What does the warranty cover for the frame?',
        ],
        after: [
          `We state the steel finish in every written quotation, and our structural warranty is up to 15 years. Call or WhatsApp ${phone} for a free site survey anywhere in Pakistan.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-karachi', 'Car parking shades in Karachi'],
          ['/industrial-sheds', 'Industrial sheds'],
          ['/blog/how-to-choose-a-tensile-shade-company', 'How to choose a tensile shade company'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
        ],
      },
    ],
    faqs: [
      { question: 'Galvanized aur painted frame mein kya farq hai?', answer: 'Paint sirf upar ki tah hai, khurachne par zang lag sakta hai. Galvanizing mein zinc steel ke andar bahar chipak jata hai aur khurach par bhi steel ko bachata hai.' },
      { question: 'Karachi mein shade ka frame kaisa hona chahiye?', answer: 'Samandar ke qareeb galvanized frame, behtar ho to upar paint bhi, aur stainless ya galvanized bolts aur fittings. Namak wali hawa sirf paint wale steel ko jaldi kharab karti hai.' },
      { question: 'Is a painted frame good enough for a house in Lahore?', answer: 'For a sheltered residential shade, a properly applied paint system can work well with touch-ups over the years. Open, rooftop and industrial sites benefit more from galvanizing.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-shapes',
    path: '/blog/tensile-shapes-explained',
    label: 'Tensile Shapes Explained',
    title: 'Dome, Hyper & Pyramid Shades: Tensile Shapes Explained | MTE',
    description:
      'Dome, hyper (hypar), pyramid, conical, barrel vault and sail shades: what each shape looks like, how it handles rain and wind, and where it fits.',
    eyebrow: 'Guide · Designs',
    h1: 'Dome Shed, Hyper Shed, Pyramid Shade: Tensile Shapes Explained',
    lead: 'Search for a shade in Pakistan and you will see names like dome shed, hyper shed, pyramid shade and sail shade. They are not just styles. Fabric only works when it is curved and stretched, so every tensile shape is a different way of giving the membrane that curve. Each one sheds rain, handles wind and fills space in its own way.',
    ogImage: '/images/hero_flagship.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-01', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why shape matters in fabric structures',
        paras: [
          'A flat sheet of fabric sags, flaps and collects water. When the same fabric is pulled into a double curve, it becomes stiff and stable, and rain runs off it. That is why tensile shades are never flat. The shape you choose decides the look, the height at the edges, where rainwater goes and how many columns you need.',
        ],
      },
      {
        kind: 'section',
        h2: 'Hyper shed (hypar)',
        paras: [
          'A hyper or hypar shed is a four-cornered sail with two high corners and two low corners, which twists the fabric into a saddle shape. It looks modern and light, works over porches, cafe seating, gardens and gates, and can be combined in groups at different heights for a striking roof. Rain runs to the low corners, so think about where that water will land.',
        ],
      },
      {
        kind: 'section',
        h2: 'Dome shed and barrel vault',
        paras: [
          'In a dome shed or barrel vault, the fabric is pulled over curved steel arches. The result is a rounded roof that sheds rain well and gives good height in the middle. Barrel vaults suit long spaces: walkways, school assembly areas, rows of parking and covered markets. A dome covers a more square area, such as a courtyard or a seating zone.',
        ],
      },
      {
        kind: 'section',
        h2: 'Pyramid and conical shades',
        paras: [
          'Here the fabric rises from the edges to a central peak, held up by a mast or a ring. Pyramid shades have straight edges; conical shades are rounder. They work well over a single car bay, a play area, a pool deck or a group of tables, and look good repeated in a row. Water runs outward to all edges, so the ground around them should drain well.',
        ],
      },
      {
        kind: 'section',
        h2: 'Cantilever',
        paras: [
          'A cantilever shade has its columns only on one side and the fabric reaches forward over the space. It is the favourite for house driveways and plazas in Lahore, Islamabad and Rawalpindi, because there are no poles at the front of the car. It needs strong foundations at the back.',
        ],
      },
      {
        kind: 'section',
        h2: 'Sail shades',
        paras: [
          'Sail shades are triangles or squares of fabric stretched between posts or walls, often overlapping at different angles. They are a low-key, garden-friendly option for lawns, pools and terraces. Open sails made from shade net give shade and airflow; coated fabric sails also keep off rain if the slope is right.',
        ],
      },
      {
        kind: 'compare',
        h2: 'Which shape fits where',
        headers: ['Shape', 'Good for', 'Rain', 'Look'],
        rows: [
          ['Hyper (hypar)', 'Porches, cafes, gardens, gates', 'Runs to low corners', 'Modern, sculptural'],
          ['Dome / barrel vault', 'Walkways, schools, parking rows, markets', 'Sheds evenly to the sides', 'Rounded, spacious'],
          ['Pyramid / conical', 'Single bays, play areas, pool decks, seating', 'Runs to all edges', 'Classic, repeatable'],
          ['Cantilever', 'Driveways, plazas, showrooms', 'Runs to the back or front edge', 'Clean, no front poles'],
          ['Sail', 'Lawns, terraces, pools', 'Depends on slope and fabric', 'Light, informal'],
        ],
      },
      {
        kind: 'section',
        h2: 'Choosing for your site',
        paras: [
          'Start with what happens under the shade: cars, people walking, seating or play. Then look at the space: how much width, where columns can go and where rainwater can drain. Finally think about the building next to it, because the shade should suit the elevation. During a free site survey we sketch the options that fit and explain the trade-offs.',
          `Call or WhatsApp ${phone}. Workshops in Lahore (Ferozepur Road) and Islamabad (G-12/4).`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/tensile-structures', 'Tensile structures'],
          ['/blog/what-is-a-tensile-structure', 'What is a tensile structure?'],
          ['/blog/car-parking-shade-designs-pakistan', 'Car parking shade designs: 7 types'],
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
        ],
      },
    ],
    faqs: [
      { question: 'Hyper shed aur dome shed mein kya farq hai?', answer: 'Hyper shed char konon wala mura hua sail hai, do kone oonche aur do neeche. Dome shed mein fabric gol arches par khincha hota hai, jo lambi jagah ke liye behtar hai.' },
      { question: 'Ghar ke porch ke liye kaun si shape behtar hai?', answer: 'Driveway ke liye aam tor par cantilever, kyun ke aage pole nahi aata. Garden ya gate par hyper shed khoobsurat lagta hai.' },
      { question: 'Do all tensile shapes keep out rain?', answer: 'With coated PVC or PVDF fabric and a proper slope, yes. Open shade net gives shade but lets rain through.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-school-isb-rwp',
    path: '/blog/school-shades-islamabad-rawalpindi',
    label: 'School Shades in Islamabad & Rawalpindi',
    title: 'School Canopy & Shades in Islamabad and Rawalpindi | MTE',
    description:
      'School canopies for Islamabad and Rawalpindi: rain, hail and winter sun, tight sector campuses, pick-up gates, safety and building during the holidays.',
    eyebrow: 'Guide · Schools',
    h1: 'School Canopies and Shades in Islamabad and Rawalpindi',
    lead: 'Schools in Islamabad and Rawalpindi need more from a canopy than schools in the hot plains. The sun is strong from April to September, but the twin cities also get heavy monsoon downpours, spring hail and cold, wet winter mornings. So most school shades here should be waterproof coated fabric with a good slope, not open shade net alone.',
    ogImage: '/images/luxury_walkway.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-02', updated: '2026-12-02', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why the twin cities are different',
        paras: [
          'Our general school shade guide covers assembly grounds, play areas, canteens and gates anywhere in Pakistan. This page is about what changes in Islamabad and Rawalpindi. Rain falls in more months of the year than in Lahore, hailstorms are common in spring, and the Margalla winds can be gusty. A canopy that only blocks sun will leave children standing in the rain at assembly or pick-up for a good part of the year.',
          'In winter many schools actually want sun in the ground during the morning. That affects the shape and height of the shade: a high, sloped roof over the assembly area lets low winter sun reach under the edges, while still covering children during summer and rain.',
        ],
      },
      {
        kind: 'section',
        h2: 'Campuses in the sectors: working with tight space',
        paras: [
          'Many schools in the Islamabad sectors and in Rawalpindi neighbourhoods such as Satellite Town, Westridge and Saddar run on compact plots, sometimes in converted houses. There is rarely room for a row of columns in the middle of a small ground. Cantilever frames fixed along one side, or wall-supported canopies where the wall is strong enough, keep the floor clear for assembly lines and games.',
          'Larger campuses on the outskirts, along the Expressway, GT Road, Adyala Road or in Bahria Town and DHA, have more room. There, barrel vault canopies over long walkways and large tensile roofs over sports areas are practical.',
        ],
      },
      {
        kind: 'section',
        h2: 'Where to put shade first',
        items: [
          'The gate and pick-up point: parents and drivers wait here in rain and sun, and children should not cross open ground to reach cars.',
          'Covered walkways between blocks, so classes can move in the monsoon without getting soaked.',
          'The assembly ground: waterproof PVC with enough slope to clear heavy rain quickly.',
          'Play areas and sandpits: breathable shade cloth is fine where rain cover is not needed.',
          'Canteen seating and the bus bay.',
        ],
      },
      {
        kind: 'section',
        h2: 'Design points for rain and hail',
        paras: [
          'Hail and heavy rain are handled by slope and tension, not by thicker fabric alone. A properly tensioned, steeply curved membrane sheds hail and water instead of letting it collect. Flat or loose fabric holds water, sags and can tear. Gutters and downpipes should take the water away from walkways and classroom doors, not drop it where children queue.',
          'Steel should be galvanized or properly painted, because the twin cities stay damp for long periods in the monsoon and winter. Foundations are designed for wind uplift as well as weight.',
        ],
      },
      {
        kind: 'section',
        h2: 'Safety checklist for school canopies',
        items: [
          'No sharp edges, protruding bolts or cables at child height; columns padded in play areas if needed.',
          'Clear headroom so that no one can reach or hang from the fabric.',
          'Ask for flame-retardant fabric and keep the shade away from cooking areas.',
          'All anchors and fixings designed by an engineer, especially on roofs and walls of older buildings.',
          'A simple maintenance plan: check tension and drains before the monsoon each year.',
        ],
      },
      {
        kind: 'section',
        h2: 'Building it without disturbing classes',
        paras: [
          'Steelwork is fabricated at our Islamabad workshop in G-12/4, so time on site is mainly foundations, erection and fixing the fabric. Winter and summer vacations are the best window. If work must happen in term time, we can plan heavy work for weekends and fence off the site area.',
          `Book a free survey of your campus in Islamabad, Rawalpindi or nearby. Call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/school-shade-structures-guide', 'School shade structures guide'],
          ['/tensile-structures-islamabad', 'Tensile structures in Islamabad'],
          ['/tensile-structures-rawalpindi', 'Tensile structures in Rawalpindi'],
          ['/blog/hail-proof-car-shade-islamabad', 'Hail proof shades in Islamabad'],
        ],
      },
    ],
    faqs: [
      { question: 'Islamabad ke school ke liye shade net theek hai ya PVC?', answer: 'Play area ke liye shade net chal jata hai, lekin assembly, gate aur walkways ke liye waterproof PVC behtar hai kyun ke yahan barish aur ole aksar parte hain.' },
      { question: 'Chhote school ground mein beech mein pole lagaye baghair shade ho sakta hai?', answer: 'Ji haan. Cantilever frame ek taraf lag kar aage tak shade deta hai, ya mazboot deewar ho to wall-supported canopy ban sakti hai.' },
      { question: 'When is the best time to install a school canopy?', answer: 'Winter or summer vacations. Steel is made at our G-12/4 workshop first, so site work is short and can also be planned on weekends.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-mosque-lahore',
    path: '/blog/mosque-shed-lahore',
    label: 'Mosque Shed in Lahore',
    title: 'Mosque Shed in Lahore: Sahn Roof for Jumma, Eid & Heat | MTE',
    description:
      'Planning a mosque shed in Lahore: covering the sahn for June heat and monsoon, overflow for Jumma and Eid, narrow streets, phased building and fans.',
    eyebrow: 'Guide · Mosques',
    h1: 'Mosque Shed in Lahore: Planning a Sahn Roof That Works',
    lead: 'In Lahore, a mosque shed has two jobs: keep the sahn bearable in June and July heat, and keep namazis dry in monsoon downpours. A high, sloped tensile roof does both while letting hot air out. The bigger practical questions in Lahore are usually access through narrow streets, where columns can go, and how to build in phases as donations come in.',
    ogImage: '/images/walkway.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-02', updated: '2026-12-02', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Lahore’s climate and the sahn',
        paras: [
          'Lahore summers bring long stretches of intense heat, and the sahn fills up exactly when it is hottest, at Zuhr and on Jumma afternoons. A low metal-sheet roof traps that heat right above people’s heads. A tensile fabric roof set higher, with open sides or a gap at the ridge, lets hot air rise and escape, and light-coloured fabric reflects much of the sun.',
          'The monsoon brings the opposite problem: short, very heavy rain. The roof must be sloped so water runs off quickly, with gutters that lead it to drains rather than onto the wudu area or the main gate.',
        ],
      },
      {
        kind: 'section',
        h2: 'Jumma, Ramadan and Eid overflow',
        paras: [
          'Many Lahore mosques overflow into the courtyard, the roof and sometimes the street on Jumma, during Taraweeh and on Eid. It is worth planning the shade for those days, not only daily prayers. Options include covering the roof terrace as well as the sahn, or a side canopy over a lane or open plot that the mosque committee controls.',
          'Rows of namazis need a clear floor, so we try to place columns along the edges and at the qibla wall line, never in the middle of the saffs. Cantilever arms or long-span arches make this possible on most plots.',
        ],
      },
      {
        kind: 'section',
        h2: 'Narrow streets and old mohallas',
        paras: [
          'Mosques in older parts of Lahore, the Walled City, Ichhra, Mozang, Shahdara and many mohallas, are often reached only through narrow streets where a crane cannot go. Because steel is cut, welded and painted at our Ferozepur Road workshop, it can be made in pieces sized to be carried in and bolted together on site. The fabric arrives ready to fit.',
          'For mosques in newer societies such as DHA, Bahria Town, Johar Town or Valencia, access is easier, but the society may want to see drawings before work starts.',
        ],
      },
      {
        kind: 'section',
        h2: 'Building in phases as funds come in',
        paras: [
          'Most mosque projects are funded by the community, and money often comes in stages. A good design allows the sahn to be covered in phases: for example, the part nearest the prayer hall first, then the rest. The engineer designs the complete roof at the start so that later phases connect to the first one cleanly and match in height and shape.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fans, lights and loudspeakers',
        paras: [
          'Fabric cannot carry ceiling fans. Fans, lights and speakers are mounted on the steel columns and frames, so their positions should be decided at the design stage. Wiring is run along the steel, neatly and away from water. Bracket fans on columns facing the saffs work well under a tensile roof.',
        ],
      },
      {
        kind: 'section',
        h2: 'Questions a mosque committee should ask',
        items: [
          'Who did the structural design, and will we get drawings?',
          'What fabric grade is used, and how long is it designed to last?',
          'What structural warranty is given, and is it written down?',
          'Where will columns stand and where will rainwater go?',
          'Can the roof be built in phases?',
        ],
        after: [
          `We give a free site survey anywhere in Lahore. Call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/mosque-shade-guide', 'Mosque shade (sahn shed) guide'],
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
          ['/blog/heat-proof-shade-lahore', 'Heat proof shade for Lahore summers'],
          ['/blog/tensile-shapes-explained', 'Tensile shapes explained'],
        ],
      },
    ],
    faqs: [
      { question: 'Masjid ke sahn par shed lagwana ho to kya pehle poora paisa chahiye?', answer: 'Zaroori nahi. Poore sahn ka design pehle banta hai, phir kaam hisson mein ho sakta hai, taake baad wala hissa pehle se theek jud jaye.' },
      { question: 'Tang gali wali masjid mein shed kaise lagta hai?', answer: 'Steel workshop mein chhote hisson mein tayyar hota hai jo gali se andar le ja kar site par bolt kiye jate hain. Crane ki zaroorat aksar nahi parti.' },
      { question: 'Can ceiling fans be hung from a tensile mosque roof?', answer: 'No. Fans, lights and speakers are fixed to the steel columns and frames, so their positions are planned with the design.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-factory-lahore',
    path: '/blog/factory-shed-design-lahore',
    label: 'Factory Shed Design in Lahore',
    title: 'Factory Shed Design in Lahore: Span, Cranes, Ventilation | MTE',
    description:
      'Designing a factory shed in Lahore: clear span and bay spacing, eave height, overhead crane runways, ventilation for summer heat, daylight and expansion.',
    eyebrow: 'Guide · Industrial sheds',
    h1: 'Factory Shed Design in Lahore: What to Decide Before Steel Is Cut',
    lead: 'A good factory shed in Lahore is designed around the production line, not the other way round. Five decisions shape everything: the clear span, the bay spacing, the eave height, any overhead crane, and how the building will breathe in a Lahore summer. Get these right and the shed works for decades; get them wrong and you live with columns in the wrong place and a hot, dark floor.',
    ogImage: '/images/project_factory_canopy.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-02', updated: '2026-12-02', readMins: 7 },
    blocks: [
      {
        kind: 'section',
        h2: 'Start with the process layout',
        paras: [
          'Before any drawing, sketch how material moves: where raw material arrives, the order of machines, where finished goods are packed and loaded. Textile, garments, food, plastics, furniture and engineering units around Lahore all have very different flows. The shed’s columns, doors and crane must fit that flow. Our warehouse construction guide explains the building stages; this page is about the design choices for a working factory.',
        ],
      },
      {
        kind: 'section',
        h2: 'Clear span and bay spacing',
        paras: [
          'The clear span is the width between columns. A single wide span gives total freedom on the floor, but needs heavier rafters. A multi-span shed with internal columns uses less steel, and often works well if the columns line up with aisles between machine rows.',
          'Bay spacing is the distance between frames along the length. It affects purlin size, door positions and where machines and racks sit. The engineer balances span and bay spacing to keep steel weight sensible while leaving the floor usable.',
        ],
      },
      {
        kind: 'section',
        h2: 'Eave height and overhead cranes',
        paras: [
          'Height is cheap to add at design stage and almost impossible later. Think about the tallest machine, stacking height, forklift masts and any future crane. If an overhead (EOT) crane is planned, even years ahead, the columns need corbels or brackets for the runway beams and must be designed for the crane loads now. Adding a crane to a shed not designed for it usually means new columns.',
        ],
      },
      {
        kind: 'section',
        h2: 'Ventilation and heat in a Lahore summer',
        items: [
          'Ridge ventilators along the roof let hot air escape at the highest point.',
          'Wall louvers or openings low down bring in cooler air to replace it.',
          'Insulated PU sandwich panels on the roof cut the heat coming through it, a big difference for people working under it.',
          'Light-coloured roof sheets reflect more sun than dark ones.',
          'Space for exhaust fans or evaporative cooling, if the process produces heat or fumes.',
        ],
      },
      {
        kind: 'section',
        h2: 'Daylight, drainage and floors',
        paras: [
          'Skylight sheets placed in the roof reduce the need for lights during the day. They should be spread evenly and kept away from the ridge ventilators. Gutters and downpipes must be sized for monsoon cloudbursts, which in Lahore can overwhelm small gutters in minutes. The floor slab is designed separately for machine and forklift loads, with foundations for heavy machines kept independent where vibration matters.',
        ],
      },
      {
        kind: 'section',
        h2: 'Location: industrial estates and approvals',
        paras: [
          'Factories on Ferozepur Road, at Kot Lakhpat (Quaid-e-Azam Industrial Estate), Sundar Industrial Estate, Raiwind Road, Multan Road and Sheikhupura Road each sit under different authorities. Inside an estate, the estate management usually approves drawings; outside, it is the development authority or local council. We prepare structural drawings for submission.',
          'Our Lahore workshop is on Ferozepur Road, close to much of the southern industrial belt, which keeps transport of long members simple.',
        ],
      },
      {
        kind: 'section',
        h2: 'Plan for expansion',
        paras: [
          'Most factories grow. Design one end wall as a removable or extendable gable, leave space on the plot, and keep the frame spacing so new bays can be bolted on. The crane runway can also be extended if it is planned from day one.',
          `For a free site survey and design discussion, call or WhatsApp ${phone}. MTE is led by Engr. Shaukat Rauf, an engineer with 18+ years on steel and construction projects.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'],
          ['/blog/warehouse-shed-construction-guide', 'Warehouse shed construction guide'],
          ['/blog/peb-vs-conventional-steel-vs-rcc-sheds', 'PEB vs conventional steel vs RCC'],
          ['/blog/galvanized-vs-painted-steel-frame', 'Galvanized vs painted steel frames'],
        ],
      },
    ],
    faqs: [
      { question: 'Factory shed mein crane baad mein lag sakta hai?', answer: 'Sirf tab jab columns pehle se crane ke load ke liye design hon. Warna aksar naye columns lagane parte hain, is liye crane ka plan shuru mein batayein.' },
      { question: 'Lahore ki garmi mein factory shed thanda kaise rakhein?', answer: 'Roof par insulated PU sandwich panels, ridge ventilators, neeche louvers aur halka rang. Ye mil kar andar ki garmi kaafi kam karte hain.' },
      { question: 'Should a factory shed be single span or multi-span?', answer: 'It depends on the layout. Single span leaves the floor free; multi-span uses less steel and works well when columns can sit in aisles.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-cold-storage',
    path: '/blog/cold-storage-shed-guide',
    label: 'Cold Storage Shed Guide',
    title: 'Cold Storage Shed in Pakistan: PU Panels & Insulation | MTE',
    description:
      'How a cold storage shed is built in Pakistan: steel frame, PU sandwich panels, chilled vs frozen rooms, insulated floors, doors and avoiding condensation.',
    eyebrow: 'Guide · Industrial sheds',
    h1: 'Cold Storage Shed in Pakistan: PU Panels, Insulation and Design',
    lead: 'A cold storage shed is a steel building wrapped in insulated PU sandwich panels, with sealed joints, an insulated floor and cold room doors, so the refrigeration system only has to remove heat from the stock, not from the sun. In Pakistan’s summer the building envelope matters as much as the refrigeration plant. A leaky or poorly insulated shed runs compressors hard all day.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-02', updated: '2026-12-02', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'What is stored decides the design',
        paras: [
          'Potatoes, onions, kinnow and other fruit, dairy, meat, frozen food and medicines all need different temperatures and humidity. Broadly, a chilled store sits above freezing, and a frozen store well below it. The colder the room, the thicker the insulation, the more careful the floor and the more important the door seals. Tell the designer the product, the quantity, and how often stock moves in and out.',
        ],
      },
      {
        kind: 'section',
        h2: 'Steel frame plus insulated panels',
        paras: [
          'The structure is a normal steel portal frame, often pre-engineered, sized for the span, the roof panels and any racking or ceiling loads. The insulated envelope is built from PU (polyurethane) sandwich panels: a rigid foam core between two coated steel sheets. Panels go on the walls and roof, or form a separate insulated box inside a larger shed.',
          'Panel thickness is chosen for the room temperature: chilled rooms need less, freezer rooms need more. Both faces should be coated steel suited to food areas where needed.',
        ],
      },
      {
        kind: 'section',
        h2: 'Joints, vapour and condensation',
        paras: [
          'Most cold store problems start at the joints. Warm, humid air, especially in the monsoon, pushes towards the cold side. If it gets into joints or behind panels, it condenses and can freeze, which damages insulation and causes ice build-up. Panels must lock tightly, joints must be sealed on the warm side, and every pipe or cable entry must be sealed after it is made.',
        ],
      },
      {
        kind: 'section',
        h2: 'The floor in freezer rooms',
        paras: [
          'A freezer room can slowly freeze the soil beneath it, and frozen ground can lift and crack the slab. Freezer floors therefore have insulation under the slab and often a ventilated or heated layer beneath that. Chilled rooms are less demanding, but insulation at the floor edge still stops heat creeping in. Floors also need to take forklift and racking loads.',
        ],
      },
      {
        kind: 'section',
        h2: 'Doors, loading and an ante-room',
        items: [
          'Insulated cold room doors with heated frames on freezer rooms so seals do not freeze.',
          'Strip curtains or air curtains to limit warm air entering when doors open.',
          'A covered loading bay so trucks are not loaded in direct sun.',
          'For frequent movement, an ante-room or chilled corridor between outside and the frozen store.',
        ],
      },
      {
        kind: 'section',
        h2: 'Planning with the refrigeration system',
        paras: [
          'The building and the refrigeration have to be planned together: positions of evaporators, condenser units on the roof or on a frame outside, drain lines, power and access for maintenance. Shading the condenser units and the roof itself reduces the load in summer. Leave space for a second refrigeration unit or an extra chamber if the business is likely to grow.',
        ],
      },
      {
        kind: 'section',
        h2: 'Where we build',
        paras: [
          `We design and build cold storage and insulated sheds from our workshops in Lahore (Ferozepur Road) and Islamabad (G-12/4), for sites across Pakistan. The quotation follows a free site survey. Call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds', 'Industrial sheds in Pakistan'],
          ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'],
          ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad'],
          ['/blog/warehouse-shed-construction-guide', 'Warehouse shed construction guide'],
        ],
      },
    ],
    faqs: [
      { question: 'Cold storage shed mein PU panel kitna mota hona chahiye?', answer: 'Ye kamre ke temperature par depend karta hai. Chilled store ke liye kam aur freezer ke liye zyada mota panel lagta hai. Survey mein product aur temperature dekh kar tay hota hai.' },
      { question: 'Freezer room ke farsh mein insulation kyun zaroori hai?', answer: 'Warna neeche ki mitti dheere dheere jam jati hai aur slab utha kar crack kar sakti hai. Is liye slab ke neeche insulation aur aksar ventilated layer di jati hai.' },
      { question: 'Can an existing warehouse be converted into a cold store?', answer: 'Often yes, by building an insulated panel box inside it, if the frame, floor and power supply suit the new loads. A site survey confirms it.' },
    ],
  },
];
