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
    title: 'Car Parking Shed & Shade Designs: 7 Types | MTE',
    description:
      'Cantilever, double cantilever, butterfly, pyramid, conical, wall-mounted and 4-post car parking shed designs: how each works, how many posts it needs and where it fits.',
    eyebrow: 'Guide · Designs',
    h1: 'Car Parking Shed and Shade Designs in Pakistan: 7 Types Explained',
    lead: 'There are seven common car parking shed and shade designs in Pakistan: single cantilever, double cantilever, butterfly, pyramid, conical, wall-mounted and the traditional 4-post shed. For a house in DHA or Bahria Town the single cantilever is usually the best fit, because it leaves the front completely open; for large car parks the double cantilever or butterfly covers two rows of cars from one line of columns.',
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
          'Four columns, one at each corner. It is the lower-cost option to build because it needs the least steel, but the front columns get in the way of car doors and turning. It makes sense on wide, open plots where space is not tight.',
        ],
      },
      {
        kind: 'section',
        h2: 'Roof options for each design',
        paras: [
          'Any of these frames can carry different roofs. PVC tensile fabric is waterproof and light, polycarbonate lets light through but can feel hot underneath, fiberglass and metal sheet are rigid but noisier in rain. The frame design decides the posts and the look; the roof decides heat, noise and light.',
          'We compare the roofs in detail in our guide to tensile, fiberglass and polycarbonate shades.',
        ],
      },
      {
        kind: 'section',
        h2: 'How much space each design needs',
        paras: [
          'Plan about 3 m of width and 5.5 m of depth per car. A cantilever needs a solid footing line at the back, a wall-mounted shade needs a sound wall, and a 4-post shed needs room for four footings. Use the calculator to try your own driveway.',
        ],
      },
      {
        kind: 'section',
        h2: 'Designs for offices, plazas and societies',
        paras: [
          'For many cars, the double cantilever or multi-bay rows on one post line cover two rows of cars with the fewest columns in the way of traffic.',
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
          ['/car-parking-shades', 'car parking shades'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/car-porch-shades', 'Car porch shades'],
          ['/car-parking-shade-price', 'What decides the price'],
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'],
          ['/blog/tensile-vs-fiberglass-vs-polycarbonate-shades', 'Tensile vs fiberglass vs polycarbonate shades'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Car parking shades for commercial buildings'],
          ['/blog/apartment-society-parking-shade-guide', 'Apartment and society parking shade guide'],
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
        h2: 'Car parking shade ka size kitna ho? 4 aur 5 seater ke liye',
        paras: [
          'Ek 4 car parking ke liye upar di gayi table mein size 11 m × 5.5 m diya gaya hai. Ek 5 seater gaari ya SUV ke liye bhi wahi bay kaafi hoti hai, lekin depth aur front clearance zyada rakhni chahiye, kyunki gaari ki lambai aur darwaza khulne ki jagah barhti hai.',
          'Aap apni jagah ke measurements se pehle size check kar sakte hain; exact size free site survey mein tay hota hai.',
        ],
      },
      { kind: 'links', h2: 'Apna size check karein', links: [['/car-parking-shed-size-calculator', 'Car parking shed size calculator']] },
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
      {
        kind: 'section',
        h2: 'Size tay hone ke baad',
        paras: [
          `Jab size pata chal jaye, to ${phone} par call ya WhatsApp karein. Hum free site survey karte hain: measurements, gate aur overhead rukawatein dekh kar written quotation diya jata hai, jis mein size aur design ki tafseel likhi hoti hai.`,
        ],
      },
      { kind: 'links', h2: 'Agle qadam', links: [['/car-parking-shed-size-calculator', 'Car parking shed size calculator'], ['/car-parking-shades-lahore', 'Car parking shades in Lahore'], ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad']] },
      { kind: 'links', h2: 'Related', links: [['/car-parking-shade-price', 'What decides the price'], ['/blog/car-parking-shade-designs-pakistan', '7 car parking shade designs']] },
    ],
    faqs: has([faq('What information do I need to provide?'), faq('Do you visit the site before quoting?'), { question: 'How many cars fit under one car parking shade?', answer: 'One shade bay of about 3 m × 5.5 m fits 1 car, a 5.5 m × 5.5 m shade fits 2 cars, an 11 m × 5.5 m shade with 2 bays fits 4 cars, and a 15 m × 11 m double-row shade fits 10 cars. These are the typical sizes in the table above, and the final size depends on your vehicles and space.' }]),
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
    lead: 'For car parking in Lahore and Islamabad, tensile fabric (PVC or PVDF) is usually the better choice: it stays cooler underneath, is quiet in rain, and is designed for long service. Fiberglass and polycarbonate sheets cost less up front and block rain completely, but they trap heat, can turn brittle and discoloured in strong sun, and are noisy in rain and hail.',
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
          ['Lifespan', 'Longer-term (PVC), longest with PVDF', 'Fades and turns brittle in strong sun', 'Can yellow and crack over time'],
          ['Looks', 'Modern curved shapes', 'Flat, plain', 'Flat or curved, clear or tinted'],
          ['Up-front cost', 'Medium to high', 'Low', 'Low to medium'],
        ],
      },
      {
        kind: 'section',
        h2: 'Heat: the biggest difference in Pakistan',
        paras: [
          'In a Lahore summer the sun is intense for months. A light-coloured tensile membrane reflects a large share of that heat, so the car and the air under it stay noticeably cooler. Dark or clear sheets let the heat build up underneath, which is exactly what you are trying to avoid.',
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
      { kind: 'links', h2: 'Related', links: [['/industrial-sheds', 'Industrial sheds in Pakistan'], ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'], ['/blog/dairy-farm-shed-design-guide', 'Dairy farm shed design guide'], ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad']] },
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
    lead: 'For commercial car parks, the good value usually comes from double cantilever shades over two facing rows, PVC or PVDF fabric for full rain cover, and lighting and drainage planned from day one. Ask every bidder to quote the same fabric grade, steel specification and warranty, or the lowest quote will often be the weakest shade.',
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
      { kind: 'links', h2: 'Related', links: [
          ['/blog/shop-front-awning-shade-guide', 'Shop front awnings and shades'],
          ['/blog/car-showroom-parking-shade-guide', 'Shades for car showrooms'],['/blog/petrol-pump-forecourt-canopy-guide', 'Petrol pump forecourt canopies'],['/blog/apartment-society-parking-shade-guide', 'Apartment and society parking shades'],['/projects', 'Projects'], ['/cantilever-car-parking-shades', 'Cantilever car parking shades'], ['/blog/how-to-choose-a-tensile-shade-company', '10 checks before hiring']] },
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
    article: { published: PUB, updated: '2026-12-12', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'How it works',
        paras: [
          'Flat fabric would sag and flap, so tensile structures use curved shapes. The fabric is curved in two directions at once, like a saddle, and pre-stressed during installation. That double curve keeps it stable in wind and lets rain run off.',
          'The structure does not rely on bulk. A thin membrane, a few steel members and strong anchors share the load, so a large area can be covered with a light and open-looking roof.',
        ],
      },
      {
        kind: 'section',
        h2: 'Why the fabric is curved',
        paras: [
          'A flat sheet pulled tight in one plane still moves in wind and collects water in any low spot. A curved surface, pulled from opposite directions, resists load in both directions at once.',
          'Pre-tension is what makes this work. Each edge is pulled until the fabric has no slack anywhere, so wind cannot make it flutter and rain cannot sit on it. Without enough pre-tension the fabric sags, water ponds and the roof is overloaded.',
        ],
        items: [
          'Saddle (hypar): two high corners and two low corners, so water runs off toward the low points.',
          'Cone: fabric pulled up to a mast or ring, with a steep fall on every side.',
          'Arch or barrel: fabric over arches, with a constant fall along the length.',
        ],
        after: ['The common rule is the same for all of them: every part of the fabric needs a fall to a drain point, and no flat or loose area.'],
      },
      {
        kind: 'section',
        h2: 'Parts of a tensile structure',
        items: [
          'Membrane: the PVC-coated fabric that forms the roof.',
          'Masts, columns or arches: steel members that lift the fabric to its high points.',
          'Cables and edge fittings: steel cables and plates along the fabric edge that carry the tension into the frame.',
          'Anchors: steel anchor points that hold the pull from the fabric and cables.',
          'Foundations: concrete footings that resist uplift in wind as well as the weight of the frame.',
        ],
        after: ['If any one of these is under-sized, the others cannot make up for it. That is why the fabric, steel and footings are designed together for each site.'],
      },
      {
        kind: 'section',
        h2: 'Common shapes',
        items: ['Hypar (saddle): four corners, two high and two low.', 'Conical: fabric pulled up to a central ring or mast.', 'Barrel vault: fabric over a series of arches, good for long spans.', 'Cantilever: fabric on arms reaching out from rear columns, used for parking.'],
        after: ['Our guide to tensile shapes shows where each one fits.'],
      },
      {
        kind: 'section',
        h2: 'Fabrics',
        paras: ['HDPE shade cloth is breathable and economical, but it is a shade cloth and does not stop rain. Coated PVC fabric is waterproof, which is why it is the usual choice for car parking and walkways. PVDF adds a self-cleaning top coat, and PTFE glass-fibre is used for landmark roofs. Our fabric comparison explains how the grades differ.'],
      },
      {
        kind: 'section',
        h2: 'Strengths and limits',
        paras: ['A tensile roof is light, covers wide spans with few columns and can be made in many shapes. It also lets a soft, even light through. It is not the right answer for every job.'],
        items: [
          'Strength: wide open space under a light roof, with few columns.',
          'Strength: PVC fabric is waterproof and can be fabricated in our workshop before it comes to site.',
          'Limit: wind design matters. The frame, anchors and footings must be sized for local gusts, and the fabric must be tight.',
          'Limit: fabric can slacken over time, so a structure should be checked and re-tensioned when needed.',
          'Limit: a fabric roof is not a heat-insulated slab. It cuts direct sun and heat but is not a substitute for an insulated roof where that is needed.',
        ],
      },
      {
        kind: 'section',
        h2: 'What decides the cost',
        paras: ['The cost depends on the fabric grade, the area and span, the steel and the foundations. We quote every structure for its own site after a free survey; our cost guide explains what moves the price.'],
      },
      {
        kind: 'section',
        h2: 'Where we build them',
        paras: [`Muzzayan Tensile Engineering designs, fabricates and installs tensile structures from workshops on Ferozepur Road in Lahore and in G-12/4 near Suzuki Stop in Islamabad. Engr. Shaukat Rauf leads the engineering. Call or WhatsApp ${phone}, open 24 hours, for a free site survey. Every structure carries a structural warranty up to 15 years.`],
      },
      { kind: 'links', h2: 'Related', links: [['/tensile-structures', 'Tensile structures in Pakistan'], ['/blog/tensile-shapes-explained', 'Tensile shapes explained'], ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'Fabric comparison'], ['/car-parking-shade-price', 'Cost guide'], ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide']] },
    ],
    faqs: [
      { question: 'Is a tensile structure waterproof?', answer: 'Yes, when it is made from coated PVC fabric, which is waterproof, and the fabric is kept tight so water runs off instead of pooling. HDPE shade cloth is breathable and is not waterproof.' },
      { question: 'How is a tensile structure different from a normal shed?', answer: 'A normal shed carries load through rigid sheets and purlins. A tensile structure carries load through pre-stressed fabric in tension, so it uses less material and can take curved shapes.' },
      { question: 'What warranty does a tensile structure carry?', answer: 'Our tensile structures carry a structural warranty up to 15 years. We confirm the exact terms in the written quotation after a free site survey.' },
      { question: 'Tensile structure kya hota hai?', answer: 'Tensile structure ek chhat hoti hai jis mein fabric ko steel ke sathon par kheench kar tight lagaya jata hai. Fabric tension mein load uthata hai, is liye kam material se bara hissa dhak jata hai.' },
      ...has([faq('What materials do you use?'), faq('How much does a car parking shade cost in Pakistan?')]),
    ],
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
    lead: 'کار پارکنگ شیڈ کی لاگت سب سے پہلے کپڑے کے گریڈ، شیڈ کے سپین (بازو کی لمبائی) اور گاڑیوں کے بے کی تعداد سے طے ہوتی ہے۔ اس کے بعد سٹیل کی موٹائی اور آپ کی جگہ پر انسٹالیشن کی حالت لاگت بدلتی ہے۔ ہر جگہ مختلف ہوتی ہے، اس لیے ہم کوئی مقررہ ریٹ نہیں لکھتے۔ ہمارے انجینئر مفت سائٹ سروے کے لیے آ کر پیمائش کرتے ہیں اور ڈیزائن کے ساتھ تحریری قیمت (written quotation) دیتے ہیں۔',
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
          'Life: our international-grade fabric is heat proof and waterproof and designed for long service with basic care.',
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
    title: 'Car Porch Shade Designs for Homes: 5 Styles | MTE',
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
        h2: 'Simple car shed designs for a home',
        paras: [
          'For a plain house, three simple car shed designs cover most driveways: a wall-mounted lean-to, a single-slope cantilever and a 4-post shed.',
          'A wall-mounted lean-to is fixed to a sound wall that carries one side, so it needs the fewest posts. A single-slope cantilever stands on posts on one side only, leaving the other side open. A 4-post shed stands on its own and does not depend on the house wall.',
          'What keeps a design simple: fewer posts, a sound wall to fix to and a plain span. The wall and the span are checked at the free site survey.',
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
          ['/blog/rooftop-water-tank-solar-inverter-shade', 'Shade for a rooftop water tank and inverter'],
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
          ['/tensile-marquee-structures', 'Tensile marquee structures'],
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
    lead: 'A hail proof car shed in Islamabad is a tight, sloped PVC tensile fabric shade on a frame sized for wind: the fabric gives slightly under each stone and sheds the hail. A spring hailstorm in Islamabad or Rawalpindi can dent a car roof and crack a windscreen in minutes, while a loose or flat cover can tear or hold water and ice. The difference is in the details.',
    ogImage: '/images/hero_flagship.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-01', updated: '2026-12-12', readMins: 5 },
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
        h2: 'Hail net or PVC fabric shed?',
        paras: [
          'A hail net slows and catches stones, but it is thin, it lets water through and it is often fitted flat. A flat or loose net can sag under a load of hail and touch the car. It can also stretch or tear in a big storm.',
          'A PVC fabric shed is different. The coated fabric is stretched tight with a slope, so stones bounce and slide off and water drains away. It also gives shade and rain cover every day, not only in a storm. A net can be a short-term cover, but for a car you park daily a sloped, tight fabric shed on a proper frame is the more dependable choice.',
        ],
      },
      {
        kind: 'section',
        h2: 'After a hail storm: what to check',
        items: [
          'Fabric tension: it should still be tight, with no slack or ripples.',
          'Water pockets: look for any spot where water or ice sits.',
          'Edge fittings: check the cable, plates and edge for tears or slipping.',
          'Bolts: check that anchor and frame bolts are tight.',
          'Footings: look for cracks or movement at the base of each column.',
        ],
        after: ['Clear ice or debris gently with a soft brush, never a sharp tool. If anything looks wrong, call for a free site survey before the next storm.'],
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
          ['/car-parking-shades-islamabad', 'Car parking sheds in Islamabad'],
          ['/blog/pvc-tensile-shade-explained', 'PVC tensile shade explained'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
          ['/car-parking-shades-rawalpindi', 'Car parking shades in Rawalpindi'],
        ],
      },
    ],
    faqs: [
      { question: 'Kya tensile shade ole (hail) mein phat jata hai?', answer: 'Achi tension, sahi slope aur mota coated fabric ho to nahi. Ole takra kar phisal jate hain. Dheela fabric jis mein paani ya baraf jama ho, wahi kharab hota hai.' },
      { question: 'Is a hail net enough over a car, or do I need a PVC fabric shed?', answer: 'A net can slow hail but is thin, lets water through and sags if fitted flat. A tight, sloped PVC fabric shed sheds hail and rain every day. For a car you park daily, the fabric shed is the more dependable choice. A free site survey will confirm what suits your car porch.' },
      { question: 'Can I get a hail proof car shed in Islamabad?', answer: 'Yes. Our Islamabad workshop is in G-12/4 near Suzuki Stop. We build tight, sloped PVC fabric sheds sized for wind. Call 0302 4001063, open 24 hours, for a free site survey.' },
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
          'Replacing the fabric is also a chance to upgrade. Many older shades in Lahore and Rawalpindi were built with HDPE net, which lets rain through. Changing to a coated PVC or PVDF membrane makes the same shade fully waterproof. Our international-grade fabric is heat proof and waterproof and designed for long service with basic care.',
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
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-sandwich-vs-ppgi',
    path: '/blog/sandwich-panel-vs-ppgi-roof',
    label: 'Sandwich Panel vs PPGI Sheet Roof',
    title: 'Sandwich Panel vs PPGI Sheet Roof: Which Suits Your Shed? | MTE',
    description:
      'PU sandwich panel or plain PPGI sheet for a shed roof in Pakistan? Heat, noise, condensation, weight and the cost factors that decide the right choice.',
    eyebrow: 'Guide · Industrial sheds',
    h1: 'Sandwich Panel vs PPGI Sheet Roof: Which One Does Your Shed Need?',
    lead: 'Plain PPGI sheet and insulated PU sandwich panels both make a good steel shed roof, but they do different jobs. A single PPGI sheet keeps rain out and costs less to buy and fix. A sandwich panel adds a foam core between two steel skins, so it also blocks heat, cuts rain noise and stops dripping condensation. The right choice depends on who or what sits under the roof in a Pakistani summer.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-03', updated: '2026-12-03', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'What each roof actually is',
        paras: [
          'PPGI (pre-painted galvanized iron) sheet is a single profiled steel sheet with a zinc coat and a factory paint finish. It is light, quick to fix to the purlins and easy to replace one sheet at a time.',
          'A PU sandwich panel is two thin steel skins bonded to a rigid polyurethane foam core. It arrives as a stiff, ready panel that is fixed in one layer, so the outer weather skin, insulation and inner ceiling go on together.',
        ],
      },
      {
        kind: 'compare',
        h2: 'Side-by-side comparison',
        headers: ['Point', 'Plain PPGI sheet', 'PU sandwich panel'],
        rows: [
          ['Heat under the roof', 'Gets very hot in June', 'Much cooler inside'],
          ['Rain noise', 'Loud in monsoon', 'Quiet'],
          ['Condensation drip', 'Possible in winter mornings', 'Very little'],
          ['Weight on purlins', 'Light', 'Heavier, purlins sized for it'],
          ['Ceiling finish', 'Needs a false ceiling if wanted', 'Inner skin is the ceiling'],
          ['Relative material cost', 'Lower', 'Higher'],
        ],
      },
      {
        kind: 'section',
        h2: 'Heat: the deciding factor in Punjab and Sindh',
        paras: [
          'A bare steel sheet in direct sun passes most of its heat straight down. In a Lahore, Multan or Karachi summer that turns the space below into an oven, which hurts workers, livestock and heat-sensitive stock such as food, medicines, paint or electronics.',
          'The foam core of a sandwich panel slows that heat down a great deal. Factories with people working all day, cold rooms, offices inside sheds and dairy or poultry buildings usually earn back the extra cost in comfort, output and lower cooling load.',
        ],
      },
      {
        kind: 'section',
        h2: 'Where plain PPGI sheet is the sensible choice',
        items: [
          'Open vehicle and machinery sheds where air moves freely.',
          'Storage of bricks, steel, timber or other goods that do not mind heat.',
          'Temporary or short-life buildings where budget matters most.',
          'Loading-bay canopies and walkways that are open on the sides.',
        ],
        paras: [
          'A good middle path for some sheds is PPGI with ridge ventilators, light-coloured sheet and wall louvers, so hot air escapes instead of building up under the roof.',
        ],
      },
      {
        kind: 'section',
        h2: 'Cost factors to compare, not just the sheet rate',
        paras: [
          'Compare the whole roof, not the price of one sheet or panel. Panel thickness, skin thickness, foam density, the paint system, flashings, ridge and gutter details and the fixing screws all change what you get. Sandwich panels are heavier, so purlin sizes and spacing may also change, and that belongs in the steel design from the start.',
          `We explain these options in writing with every quotation after a free site survey. Call or WhatsApp ${phone} to discuss your shed with Engr. Shaukat Rauf's team.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds', 'Industrial sheds in Pakistan'],
          ['/blog/warehouse-shed-construction-guide', 'Warehouse shed construction guide'],
          ['/blog/cold-storage-shed-guide', 'Cold storage shed guide'],
          ['/blog/factory-shed-design-lahore', 'Factory shed design in Lahore'],
        ],
      },
    ],
    faqs: [
      { question: 'Sandwich panel aur PPGI sheet mein garmi ka kitna farq hai?', answer: 'Kaafi farq hai. Sadi PPGI sheet dhoop ki garmi seedha neeche bhejti hai, jab ke sandwich panel ka foam core garmi ko rok leta hai, is liye andar ka mahaul kaafi thanda rehta hai.' },
      { question: 'Can I add insulation under an existing PPGI roof later?', answer: 'Often yes, with an insulated false ceiling or a second panel layer, if the purlins can carry the extra weight. A site survey confirms what the frame can take.' },
      { question: 'Does a sandwich panel roof need different purlins?', answer: 'It can. Panels are heavier and stiffer than single sheet, so the engineer checks purlin size and spacing for the chosen panel.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-extend-factory',
    path: '/blog/extend-existing-factory-shed',
    label: 'Extending an Existing Factory Shed',
    title: 'Extending an Existing Factory Shed: Survey to Handover | MTE',
    description:
      'How to extend an existing factory or warehouse shed in Pakistan: site survey, matching the old frame, connections, foundations and keeping production running.',
    eyebrow: 'Guide · Industrial sheds',
    h1: 'How to Extend an Existing Factory Shed Without Stopping Work',
    lead: 'Most factories outgrow their shed long before the shed wears out. Extending it is often quicker than building new, but only if the new bays are designed to work with the old frame. That means measuring what is really there, checking the old steel and foundations, deciding where the new frame joins, and planning the work so production carries on. This guide walks through each step.',
    ogImage: '/images/project_factory_canopy.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-03', updated: '2026-12-03', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: '1. Start with a proper site survey',
        paras: [
          'Old drawings are rarely accurate after years of changes. The survey records the actual span, bay spacing, eave and ridge height, roof slope, column sizes, purlin and sheet profile, gutter positions and the condition of the steel and paint.',
          'It also looks at the ground: where the new footings will go, drains and cables in the way, and access for a crane and delivery trucks.',
        ],
      },
      {
        kind: 'section',
        h2: '2. Choose the type of extension',
        items: [
          'Lengthwise: add bays at the gable end, keeping the same span and roof line. Usually the simplest.',
          'Side extension: a new span beside the old one, sharing a column line or standing free with a valley gutter between.',
          'Lean-to: a lower single-slope roof against the existing wall for stores, offices or loading.',
          'Mezzanine inside: more floor area without new roof, if the columns and floor can take it.',
        ],
      },
      {
        kind: 'section',
        h2: '3. The connection is where problems happen',
        paras: [
          'Joining new steel to old steel is the critical detail. If the new frame leans on the old columns, those columns must be checked for the extra load, including wind on the larger building. Many old sheds were designed tightly, so a free-standing new frame next to the old one is often safer.',
          'Roof sheets, ridge and gutters must also line up. A badly detailed valley gutter between old and new roofs is the most common source of leaks after an extension, especially in monsoon rain.',
        ],
      },
      {
        kind: 'section',
        h2: '4. Foundations and floor',
        paras: [
          'New footings are dug close to old ones, so care is needed not to undermine them. Anchor bolts are set to match the new column positions exactly. The new floor slab should meet the old one with a proper joint so forklifts run smoothly from one to the other.',
        ],
      },
      {
        kind: 'section',
        h2: '5. Keep production running',
        paras: [
          'Steel is fabricated in our Lahore and Islamabad workshops while the site is prepared, so time on site is short. The gable wall is usually opened only after the new bays are closed in, and noisy or overhead work can be scheduled around shifts.',
          `For a free site survey of your factory or warehouse, call or WhatsApp ${phone}. MTE works across Pakistan and gives a structural warranty of up to 15 years.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'],
          ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad'],
          ['/blog/factory-shed-design-lahore', 'Factory shed design in Lahore'],
          ['/blog/sandwich-panel-vs-ppgi-roof', 'Sandwich panel vs PPGI roof'],
        ],
      },
    ],
    faqs: [
      { question: 'Purane shed ke saath naya shed jor sakte hain?', answer: 'Ji haan, magar pehle survey zaroori hai. Purane columns aur foundation check kiye jate hain; aksar naya frame alag khara kiya jata hai taake purane shed par extra load na aaye.' },
      { question: 'Will the factory have to stop during the extension?', answer: 'Usually not. Most work happens outside the old building, and the wall between old and new is opened at the end, at a time you choose.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-commercial-isb',
    path: '/blog/commercial-parking-shades-islamabad',
    label: 'Commercial Parking Shades in Islamabad',
    title: 'Parking Shades for Offices & Plazas in Islamabad | MTE',
    description:
      'Car parking shades for offices, plazas and hospitals in Islamabad: Blue Area and I-9 layouts, double cantilever bays, hail and wind design, approvals.',
    eyebrow: 'Guide · Car parking shades',
    h1: 'Car Parking Shades for Offices and Plazas in Islamabad',
    lead: 'Office blocks in Blue Area, plazas along Jinnah Avenue and industrial units in I-9 and I-10 share one problem: rows of staff and visitor cars standing in strong sun and sudden hail. A well-planned commercial parking shade covers those rows without blocking traffic, light or signage. This guide covers layout, design choice, Islamabad weather, approvals and how to compare bids fairly.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-03', updated: '2026-12-03', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Start from the parking layout',
        paras: [
          'Count the bays, mark the driving aisles and note what must stay clear: fire access, ramps, gates, generators and shop signs. In Blue Area many plots have a single row of parking along the building front; in I-9 and I-10 industrial plots there is usually more open yard with two facing rows.',
          'The shade should follow the parking lines, so columns sit between bays and never in the way of doors or bumpers.',
        ],
      },
      {
        kind: 'section',
        h2: 'Which design suits commercial sites',
        items: [
          'Single cantilever: columns at the back only, ideal for one row along a building front or boundary wall.',
          'Double cantilever (T-shape): one central column line covering two rows of cars, efficient for yards and open lots.',
          'Butterfly: a V-shaped roof that collects rain to the centre and looks smart on a frontage.',
          'Long-span tensile bays: fewer columns where trucks or vans also manoeuvre.',
        ],
      },
      {
        kind: 'section',
        h2: 'Designing for Islamabad weather',
        paras: [
          'The Margalla foothills bring short, violent storms and hail, especially in spring and the monsoon. Fabric must be properly tensioned with enough slope that hail and rain run off instead of ponding. Steel and footings are sized for wind on a large roof area, not copied from a small house shade.',
          'Waterproof PVC or PVDF fabric gives full rain cover, which matters in car parks used every day. Lighting under the shade and gutters that carry water away from walkways should be planned at design stage.',
        ],
      },
      {
        kind: 'section',
        h2: 'Approvals and building management',
        paras: [
          'In CDA sectors, plaza and office owners usually need the building management or owners association on board, and some sites need drawings for the authority. Ask for structural drawings early so this does not hold up the job. Our separate approvals guide explains the process in more detail.',
        ],
      },
      {
        kind: 'section',
        h2: 'Comparing bids on equal terms',
        paras: [
          'Ask every bidder to state the fabric type and grade, steel sections and finish, footing size, warranty in writing and installation time. Only then are the quotes truly comparable.',
          `MTE has a workshop at G-12/4 near Suzuki Stop, Islamabad. For a free survey of your office, plaza or hospital car park, call or WhatsApp ${phone}.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Commercial car parking shades checklist'],
          ['/blog/hail-proof-car-shade-islamabad', 'Hail proof car shade in Islamabad'],
          ['/blog/car-shade-approval-dha-lda-cda', 'DHA, LDA and CDA approval guide'],
        ],
      },
    ],
    faqs: [
      { question: 'Blue Area ke plaza ki parking ke liye kaun sa design behtar hai?', answer: 'Agar gaariyan building ke saamne ek line mein khari hoti hain to single cantilever behtar hai, kyun ke columns peeche hote hain aur saamne ka rasta khula rehta hai.' },
      { question: 'Can the shade be installed while the car park stays in use?', answer: 'Yes. Steel is made in our workshop and the site work is done in sections, so most of the car park stays open; weekends can be used for busy sites.' },
      { question: 'Do commercial shades in Islamabad need to handle hail?', answer: 'Yes. Correct slope, tension and fabric grade let hail roll off, and the frame is designed for wind on the full roof area.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-karachi-coastal',
    path: '/blog/car-shade-karachi-coastal-guide',
    label: 'Car Shade in Coastal Karachi',
    title: 'Car Parking Shade in Karachi: Salt Air & Sea Wind Guide | MTE',
    description:
      'Planning a car parking shade in coastal Karachi? How salt air, humidity and sea wind affect the frame, fittings and fabric, and what to specify.',
    eyebrow: 'Guide · Car parking shades',
    h1: 'Car Parking Shades in Karachi: Built for Salt Air and Sea Wind',
    lead: 'A car shade in Karachi faces conditions that a shade in Lahore never sees. Salt carried on humid sea air settles on steel and keeps it damp, sea breezes blow almost every afternoon, and the sun is strong for most of the year. In Clifton, DHA and other areas near the coast, the shade must be specified for corrosion and wind from the first drawing, not treated as a standard design.',
    ogImage: '/images/project_villa_driveway.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-03', updated: '2026-12-03', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why corrosion comes first',
        paras: [
          'On the coast, rust usually starts at the same places: column bases where water and sand collect, welds, bolt holes, cable ends and scratches made during installation. Once rust gets under paint it spreads quietly until the steel is weakened.',
          'That is why the frame finish matters more in Karachi than anywhere else in Pakistan. Hot-dip galvanizing, ideally with a paint system on top, protects much better than paint alone near the sea.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fittings, bolts and cables',
        items: [
          'Galvanized or stainless bolts, nuts and washers, never plain black steel.',
          'Stainless or galvanized cable fittings and turnbuckles where the fabric is tensioned.',
          'Sealed or capped pipe ends so salty moisture cannot sit inside the columns.',
          'Concrete or grout at the column base shaped to drain water away.',
        ],
      },
      {
        kind: 'section',
        h2: 'Designing for sea wind',
        paras: [
          'Steady afternoon sea breezes and occasional storms put a large, repeated load on a fabric roof. The frame, anchor bolts and footings are sized for that wind, and the fabric is tensioned so it does not flap, because constant flapping wears both fabric and fixings.',
          'For exposed plots, a lower roof height, a double cantilever instead of a long single arm, or a wall-supported design can all reduce the wind load.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric for Karachi sun and humidity',
        paras: [
          'Waterproof PVC or PVDF coated fabric handles the strong sun and humid air well. PVDF top coats stay cleaner, which helps where salt and dust settle. Lighter colours keep cars cooler under the shade.',
        ],
      },
      {
        kind: 'section',
        h2: 'Simple maintenance near the sea',
        paras: [
          'Rinse the frame and fabric with fresh water every few months to wash off salt, check bolts and cable ends once a year, and touch up any scratch in the paint quickly. Small care like this adds years to a coastal shade.',
          `MTE works across Pakistan. Send photos and plot details on WhatsApp to ${phone} to discuss a shade for your Karachi home or office.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-karachi', 'Car parking shades in Karachi'],
          ['/blog/galvanized-vs-painted-steel-frame', 'Galvanized vs painted steel frames'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
        ],
      },
    ],
    faqs: [
      { question: 'Karachi mein samandar ke qareeb car shade ko zang se kaise bachayein?', answer: 'Frame galvanized ho aur upar paint, bolts aur cable fittings stainless ya galvanized hon, aur har kuch mahine baad saaf paani se dho dein taake namak jama na ho.' },
      { question: 'Is a cantilever shade safe in Karachi sea wind?', answer: 'Yes, when the arm length, steel and footing are designed for the site wind. On very exposed plots a shorter or double cantilever may be a better choice.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-tensile-vs-concrete-porch',
    path: '/blog/tensile-vs-concrete-porch',
    label: 'Tensile Shade vs Concrete Porch',
    title: 'Tensile Shade vs Concrete Porch: Cost Factors & Approvals | MTE',
    description:
      'Tensile car shade or RCC concrete porch for your house? Compare cost factors, build time, look, heat, approvals and how each affects future changes.',
    eyebrow: 'Guide · Car porch shades',
    h1: 'Tensile Shade vs Concrete Porch: Which Is Right for Your House?',
    lead: 'Many homeowners in Lahore and Islamabad weigh a tensile car shade against a traditional RCC concrete porch. Both keep the car out of sun and rain, but they differ in how they are built, how long they take, how they look, how they handle heat and what approvals they need. This guide compares the two honestly so you can decide what suits your house, plot and plans.',
    ogImage: '/images/project_residence_porch.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-03', updated: '2026-12-03', readMins: 6 },
    blocks: [
      {
        kind: 'compare',
        h2: 'Quick comparison',
        headers: ['Point', 'Tensile shade', 'RCC concrete porch'],
        rows: [
          ['Build time on site', 'Short; frame made in workshop', 'Longer; shuttering and curing'],
          ['Columns at the front', 'None with cantilever design', 'Usually needed'],
          ['Heat under the roof', 'Fabric reflects much of the sun', 'Slab stores heat into the evening'],
          ['Look', 'Light, modern curves', 'Solid, matches the building'],
          ['Change or remove later', 'Possible', 'Difficult'],
          ['Approvals', 'Often simpler', 'Treated as building work'],
        ],
      },
      {
        kind: 'section',
        h2: 'Cost factors for each option',
        paras: [
          'A concrete porch cost depends on the slab area, columns and foundations, steel bars, shuttering, labour, finishing and any waterproofing on top. Hidden costs such as plaster, paint and repairing the driveway often add up.',
          'A tensile shade cost depends on the covered area, the design (cantilever, 4-post or wall-mounted), steel sections, footing size and fabric grade. We quote each part in writing after a free survey, so you can see where the money goes.',
        ],
      },
      {
        kind: 'section',
        h2: 'Heat and comfort',
        paras: [
          'A concrete slab soaks up heat all day and releases it in the evening, so the porch and nearby rooms can stay warm long after sunset. Light-coloured tensile fabric reflects much of the sun and lets heat escape, which keeps the car and the front of the house cooler.',
        ],
      },
      {
        kind: 'section',
        h2: 'Approvals in housing societies',
        paras: [
          'A new RCC porch is usually treated as an addition to the building and can affect covered-area limits in DHA, Bahria Town, LDA and CDA areas. A tensile shade is a lighter structure and is often handled more simply, but society rules differ, so check before work starts. Our approval guide covers the main points.',
        ],
      },
      {
        kind: 'section',
        h2: 'Which to choose',
        items: [
          'Choose a tensile shade if you want a quick job, no front columns, a cooler porch or the freedom to change it later.',
          'Choose a concrete porch if you want a room or terrace on top, or a look that matches a solid elevation exactly.',
          'For rented houses, a tensile shade can often be moved to your next home.',
        ],
        paras: [
          `For honest advice on your plot, call or WhatsApp ${phone} for a free site survey in Lahore, Islamabad or Rawalpindi.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-porch-shades', 'Car porch and wall mounted shades'],
          ['/blog/car-porch-shade-designs', 'Car porch shade designs'],
          ['/blog/car-shade-approval-dha-lda-cda', 'DHA, LDA and CDA approval guide'],
          ['/blog/heat-proof-shade-lahore', 'Heat proof shade for Lahore summer'],
        ],
      },
    ],
    faqs: [
      { question: 'Concrete porch behtar hai ya tensile shade?', answer: 'Agar upar kamra ya terrace chahiye to concrete porch. Agar jaldi kaam, saamne columns ke baghair aur kam garmi chahiye to tensile shade behtar rehta hai.' },
      { question: 'Can a tensile shade be removed if I move house?', answer: 'Yes. The frame is bolted to its footings, so it can be taken down and, if the new site suits it, refitted there.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-double-car',
    path: '/blog/double-car-shade-size-guide',
    label: 'Double Car Shade Size Guide',
    title: 'Double Car Shade Size: Space for SUVs & Door Opening | MTE',
    description:
      'How wide and deep a double car shade should be for SUVs, pickups and sedans: door space, front clearance, column position and common mistakes.',
    eyebrow: 'Guide · Car parking shades',
    h1: 'Double Car Shade Size: Getting Width, Depth and Height Right',
    lead: 'A double car shade that looks fine on paper can feel cramped once two SUVs park under it and the doors will not open. The right size depends on the vehicles you own now and may buy later, how they park, where columns can stand and how much clearance the tallest vehicle needs. This guide explains each measurement so the shade fits the way your family actually uses the driveway.',
    ogImage: '/images/project_dha_street_villas.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-03', updated: '2026-12-03', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Width: plan for open doors, not just cars',
        paras: [
          'A typical car is about 1.8 m wide, and a large SUV or double-cabin pickup is wider still with its mirrors. Doors need roughly another metre to open comfortably. As a working rule we plan about 3 m of width per car, so a double shade is usually around 6 m wide.',
          'If one side is a wall, add a little more there so the driver can get out without scraping the door.',
        ],
      },
      {
        kind: 'section',
        h2: 'Depth: cover the whole vehicle',
        paras: [
          'Sedans are about 4.5 to 4.8 m long, while SUVs and pickups come close to 5 m. A depth of around 5.5 m covers most family vehicles fully, including the bonnet and boot that heat up fastest in the sun. Our standard cantilever arm is 5.5 m deep for this reason.',
        ],
      },
      {
        kind: 'section',
        h2: 'Height and front clearance',
        paras: [
          'Front clearance must suit the tallest vehicle, plus roof carriers or a pickup canopy. Our standard 2.4 m front clearance comfortably covers SUVs and 4x4s. Too high, and rain and low sun reach under the roof; too low, and a tall vehicle will scrape the fabric.',
        ],
      },
      {
        kind: 'section',
        h2: 'Where the columns go',
        items: [
          'Cantilever: columns at the back only, so both cars drive in freely and doors open without obstacles.',
          '4-post: four corner columns, simple and strong, but they narrow the usable width.',
          'Wall-mounted: brackets on the house wall where the driveway is narrow and the wall is strong enough.',
        ],
        paras: [
          'For two SUVs, a cantilever usually gives the most usable space for the same roof size.',
        ],
      },
      {
        kind: 'section',
        h2: 'Common sizing mistakes',
        items: [
          'Measuring for today’s small car and later buying an SUV.',
          'Forgetting the gate swing or a step that cuts into the parking space.',
          'Ignoring a motorcycle that also parks beside the cars.',
          'Placing a column exactly where a door opens.',
        ],
        paras: [
          `Send your driveway measurements and a few photos on WhatsApp to ${phone}, and we will suggest a size and design after a free survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide (1 to 10 cars)'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/blog/pole-parking-shed-guide', 'Pole parking shed guide'],
          ['/car-porch-shades', 'Car porch and wall mounted shades'],
        ],
      },
    ],
    faqs: [
      { question: 'Do gaariyon ke shade ki chaurai kitni honi chahiye?', answer: 'Aam tor par har gaari ke liye taqreeban 3 meter, yani double shade lagbhag 6 meter chaura, taake darwaze aaram se khul sakein.' },
      { question: 'Is a cantilever or 4-post shade better for two SUVs?', answer: 'A cantilever usually works better, because there are no front columns to block the doors or the driving line.' },
      { question: 'How deep should a double car shade be?', answer: 'Around 5.5 m covers most sedans, SUVs and pickups fully.' },
    ],
  },

  // 13 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-monsoon-checklist',
    path: '/blog/monsoon-shade-checklist',
    label: 'Pre-Monsoon Car Shade Checklist',
    title: 'Car Shade Monsoon Checklist: 8 Checks Before the Rains | MTE',
    description:
      'A pre-monsoon checklist for car parking shades in Lahore and Islamabad: fabric tension, ponding, drains, bolts, rust and what to do after a storm.',
    eyebrow: 'Guide · Maintenance',
    h1: 'Pre-Monsoon Checklist for Car Parking Shades',
    lead: 'Most monsoon damage to car shades starts weeks before the first storm: a slightly loose fabric, a blocked drain spout or a bolt that has worked loose over summer. Lahore and Islamabad usually get their heaviest rain from July to September, often with strong gusts in front of the clouds. Spending half an hour on the checks below in June keeps the shade quiet, dry and safe, and tells you early if anything needs our attention.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-04', updated: '2026-12-04', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: '1. Check the fabric tension',
        paras: [
          'Press the fabric gently from below with a broom handle. A well-tensioned membrane feels firm, like a drum, and springs back at once. If it sags, wrinkles near the corners or flaps loudly in a breeze, it has lost tension. Loose fabric is the main reason shades tear in storms, because wind can grab it and whip it against the frame.',
          'Re-tensioning is a quick job for a trained team, so call before the season starts rather than after a tear.',
        ],
      },
      {
        kind: 'section',
        h2: '2. Look for ponding and clear the water path',
        items: [
          'After the first light shower, look for any spot where water collects on the fabric instead of running off.',
          'Clear leaves, dust and bird nests from the low edge and any gutter or spout.',
          'Make sure the water lands on a drain or soft ground, not on your gate, a neighbour’s wall or the driveway where people walk.',
        ],
        paras: [
          'Even a small pond grows heavier with every storm and stretches the fabric. If you see one, do not push the water off with a sharp object; tell us so the shape or tension can be corrected.',
        ],
      },
      {
        kind: 'section',
        h2: '3. Bolts, plates and the steel frame',
        paras: [
          'Walk around the frame and look at the base plates, anchor bolts and the joints where the arm meets the column. Look for rust streaks, cracked paint, missing nuts or gaps between the base plate and the floor. Hot-dip galvanized frames resist rust well, but a scratch from a car door or a ladder can still let water in.',
          'Touch up small paint scratches with a zinc-rich primer. Anything more than surface rust, or a bolt that turns freely, should be checked by an engineer.',
        ],
      },
      {
        kind: 'section',
        h2: '4. Clean the fabric before the rain',
        paras: [
          'Dust from the dry months turns into dark streaks once it gets wet. Rinse the top with low-pressure water and a soft brush, using mild soap if needed. Avoid pressure washers, bleach and solvents, which can damage the coating. A clean surface also sheds water faster.',
        ],
      },
      {
        kind: 'section',
        h2: '5. During and after a storm',
        items: [
          'Do not park under any shade, tree or wall during a severe storm warning if you can avoid it.',
          'Never climb onto the fabric or frame to clear water or debris.',
          'After the storm, look for new sagging, small tears near the edges, and water marks on the frame.',
          'Send photos on WhatsApp so a small issue can be fixed before the next storm makes it worse.',
        ],
        paras: [
          `Our team in Lahore and Islamabad inspects and re-tensions existing shades. WhatsApp a few photos to ${phone} and we will tell you honestly whether it needs a visit.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
          ['/blog/can-tensile-shades-survive-storms', 'Can tensile shades survive storms?'],
          ['/blog/tensile-fabric-replacement-guide', 'Fabric replacement and re-tensioning'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
        ],
      },
    ],
    faqs: [
      { question: 'Barish se pehle car shade mein kya check karna chahiye?', answer: 'Kapre ka tension, pani ruknay wali jagah, drain ka rasta, bolts aur base plates. Agar kapra dheela ho ya pani jama hota ho to monsoon se pehle hamein photos WhatsApp karein.' },
      { question: 'Can I remove pooled water from the fabric myself?', answer: 'Do not use anything sharp and do not climb on the shade. Ponding means the tension or shape needs correcting, so ask a trained team to fix the cause.' },
      { question: 'How often should a car shade be re-tensioned?', answer: 'There is no fixed interval. Check it every year before the monsoon; if it sags or flaps, it needs re-tensioning.' },
    ],
  },

  // 14 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-pvc-pvdf-lifespan',
    path: '/blog/pvc-vs-pvdf-lifespan',
    label: 'PVC vs PVDF Fabric Lifespan',
    title: 'PVC vs PVDF Tensile Fabric: How Long Does Each Last? | MTE',
    description:
      'How long PVC and PVDF tensile fabrics last in Pakistan’s sun, what shortens their life, and how to get the fabric grade and warranty in writing.',
    eyebrow: 'Guide · Fabrics',
    h1: 'PVC vs PVDF Tensile Fabric: Real Lifespan in Pakistan',
    lead: 'Two shades can look identical on the day they go up and age very differently. The difference is mostly in the fabric coating. PVC-coated polyester is built for long service, while fabric with a PVDF top coat lasts longer and stays cleaner. But the label alone does not decide the lifespan: fabric weight, tension, installation and the local climate all matter. This guide explains what to compare and what to get in writing.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-04', updated: '2026-12-04', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'What PVC and PVDF actually mean',
        paras: [
          'Most architectural tensile fabric is a woven polyester base cloth coated with PVC on both sides. The base cloth gives strength; the PVC coating makes it waterproof and protects the fibres from UV light.',
          'The word PVDF refers to an extra lacquer on top of that PVC coating. PVDF is very resistant to UV and does not stay sticky in heat, so dust and pollution wash off more easily in rain. That top coat is the main reason PVDF fabric keeps its colour and strength for longer.',
        ],
      },
      {
        kind: 'section',
        h2: 'Typical lifespan, and why it varies',
        items: [
          'PVC-coated fabric: built for long service when properly tensioned.',
          'PVDF top-coated fabric: longer, and it stays cleaner and brighter through those years.',
          'Cheap uncoated or lightly coated fabrics: far shorter, often cracking or turning brittle within a few summers.',
        ],
        paras: [
          'Our fabrics are international grade, heat proof and waterproof, and designed for long service. In Lahore’s summer sun and Islamabad’s hail and monsoon storms, how well the fabric is installed matters as much as which coating it has.',
        ],
      },
      {
        kind: 'section',
        h2: 'What shortens fabric life',
        items: [
          'Low tension: fabric that flaps rubs against the frame and wears at the edges.',
          'Ponding: water sitting in a flat spot stretches and weakens the membrane.',
          'Sharp steel edges or rough welds touching the fabric.',
          'Harsh cleaning with bleach, solvents or pressure washers.',
          'Heavy dust and smoke left on the surface for years.',
        ],
      },
      {
        kind: 'section',
        h2: 'Which one should you choose?',
        paras: [
          'For a home car porch where the budget is tight, a good PVC fabric is a sound choice and will serve for many years. For commercial parking, schools, mosques, restaurants and anywhere the shade is part of the building’s image, a PVDF top coat usually pays off because it stays clean and looks new for longer.',
          'White and light colours reflect more heat; darker colours hide dust but run hotter underneath. Our free site survey covers both fabric and colour so you can compare them on your own site.',
        ],
      },
      {
        kind: 'section',
        h2: 'Get the grade and warranty in writing',
        items: [
          'Ask for the fabric type (PVC or PVDF top coat) and its weight in grams per square metre on the quotation.',
          'Ask whether the steel is hot-dip galvanized and what paint system is used.',
          'Get the structural warranty and the fabric warranty written separately.',
        ],
        paras: [
          `We give a structural warranty of up to 15 years, with the fabric specification written into every quotation. Call or WhatsApp ${phone} to book a free survey.`,
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric', 'PVC vs PVDF vs HDPE fabric'],
          ['/blog/pvc-fabric-colours-guide', 'PVC fabric colours and heat'],
          ['/blog/how-long-does-a-tensile-shade-last', 'How long a tensile shade lasts'],
          ['/tensile-structures', 'Tensile structures in Pakistan'],
        ],
      },
    ],
    faqs: [
      { question: 'PVC aur PVDF kapre mein kya farq hai?', answer: 'Dono mein polyester par PVC coating hoti hai. PVDF mein upar ek extra coat hota hai jo dhoop se zyada bachata hai aur mitti asaani se dhul jati hai, is liye ye zyada arsa saaf aur mazboot rehta hai.' },
      { question: 'Is PVDF worth it for a home car shade?', answer: 'It depends on how long you plan to keep it and how much the look matters. A good PVC fabric works well for homes; PVDF suits commercial and premium projects.' },
      { question: 'What should the quotation say about the fabric?', answer: 'The fabric type, its weight and the fabric warranty, written separately from the structural warranty.' },
    ],
  },

  // 15 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-urdu-parking-lahore',
    path: '/blog/car-parking-shade-lahore-urdu',
    label: 'کار پارکنگ شیڈ لاہور',
    title: 'کار پارکنگ شیڈ لاہور: ڈیزائن، کپڑا اور مفت سروے | MTE',
    description:
      'لاہور میں کار پارکنگ شیڈ لگوانے سے پہلے کیا جانیں: کینٹی لیور، دیوار والا یا پول شیڈ، کپڑے کی قسم، سوسائٹی اجازت اور مفت سائٹ سروے۔',
    eyebrow: 'رہنمائی · لاہور',
    h1: 'لاہور میں کار پارکنگ شیڈ: مکمل رہنمائی',
    lead: 'لاہور کی گرمیوں میں دھوپ میں کھڑی گاڑی کا اندر کا حصہ تپ جاتا ہے، ڈیش بورڈ اور سیٹیں خراب ہوتی ہیں اور مون سون میں بارش اور آندھی الگ مسئلہ ہے۔ اچھا کار پارکنگ شیڈ ان سب سے بچاتا ہے، مگر صحیح ڈیزائن آپ کی جگہ پر منحصر ہے۔ یہاں ہم بتاتے ہیں کہ لاہور کے گھروں اور دفاتر کے لیے کون سا شیڈ موزوں ہے، کپڑا کیسے چنیں اور کام کیسے شروع ہوتا ہے۔',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-04', updated: '2026-12-04', readMins: 5 },
    rtl: true,
    blocks: [
      {
        kind: 'section',
        h2: 'لاہور کے لیے شیڈ کی اقسام',
        items: [
          'کینٹی لیور شیڈ: کالم صرف پیچھے ہوتے ہیں، آگے کوئی پول نہیں، اس لیے گاڑی آسانی سے آتی جاتی ہے اور دروازے کھلتے ہیں۔',
          'دیوار والا شیڈ: 5 یا 10 مرلے کے تنگ ڈرائیو وے کے لیے، جہاں دیوار مضبوط ہو۔',
          'پول شیڈ (2 یا 4 پول): فارم ہاؤس، لان اور کھلی پارکنگ کے لیے۔',
          'کمرشل پارکنگ شیڈ: پلازہ، ہسپتال، سکول اور دفاتر میں کئی گاڑیوں کے لیے لمبی قطاریں۔',
        ],
      },
      {
        kind: 'section',
        h2: 'کپڑے کا انتخاب',
        paras: [
          'HDPE کپڑا ہوادار ہوتا ہے اور دھوپ روکتا ہے مگر بارش نہیں۔ PVC اور PVDF کپڑا مکمل واٹر پروف ہے اور زیادہ عرصہ چلتا ہے۔ ہم انٹرنیشنل معیار کا ہیٹ پروف اور واٹر پروف کپڑا لگاتے ہیں جو 20 سال تک چلنے کے لیے ڈیزائن کیا جاتا ہے۔',
          'سفید اور ہلکے رنگ زیادہ گرمی واپس پھینکتے ہیں، اس لیے لاہور کی دھوپ میں نیچے کی جگہ ٹھنڈی رہتی ہے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'سائز اور جگہ',
        paras: [
          'ہمارا معیاری کینٹی لیور بازو 5.5 میٹر گہرا ہے اور آگے سے 2.4 میٹر اونچائی رکھی جاتی ہے، جس میں ایس یو وی اور ڈبل کیبن بھی آرام سے آتی ہیں۔ ڈبل شیڈ کے لیے عام طور پر ہر گاڑی کو تقریباً 3 میٹر چوڑائی دی جاتی ہے تاکہ دروازے کھل سکیں۔',
        ],
      },
      {
        kind: 'section',
        h2: 'سوسائٹی کی اجازت',
        paras: [
          'ڈی ایچ اے، بحریہ ٹاؤن اور دوسری سوسائٹیوں میں سامنے کے حصے اور اونچائی کے اپنے قواعد ہوتے ہیں۔ کام شروع کرنے سے پہلے اپنی سوسائٹی سے معلوم کریں؛ ضرورت ہو تو ہم ڈرائنگ دے دیتے ہیں تاکہ منظوری میں آسانی ہو۔',
        ],
      },
      {
        kind: 'section',
        h2: 'کام کیسے ہوتا ہے',
        items: [
          'مفت سائٹ سروے اور پیمائش۔',
          'ڈیزائن اور تحریری کوٹیشن، جس میں کپڑا اور سٹیل لکھا ہوتا ہے۔',
          'فیروزپور روڈ ورکشاپ میں فریم کی تیاری۔',
          'سائٹ پر تنصیب، گھریلو شیڈ عموماً ایک دن میں۔',
        ],
        paras: [
          `ہم لاہور کے تمام علاقوں میں کام کرتے ہیں، جیسے ڈی ایچ اے، بحریہ ٹاؤن، گلبرگ، جوہر ٹاؤن، ماڈل ٹاؤن، لیک سٹی اور واپڈا ٹاؤن۔ سٹرکچرل وارنٹی 15 سال تک۔ کال یا واٹس ایپ: ${phone}`,
        ],
      },
      { kind: 'links', h2: 'مزید پڑھیں', links: [['/car-parking-shades-lahore', 'Car Parking Shades Lahore (English)'], ['/blog/car-parking-shade-price-urdu', 'کار پارکنگ شیڈ کی قیمت کیسے طے ہوتی ہے'], ['/blog/wall-mounted-car-shade-guide', 'Wall mounted car shade guide']] },
    ],
    faqs: [
      { question: 'کیا آپ لاہور میں مفت سروے کرتے ہیں؟', answer: 'جی ہاں، لاہور کے ہر علاقے میں سائٹ سروے مفت ہے۔ ہماری ورکشاپ فیروزپور روڈ، بینک سٹاپ کے قریب ہے۔' },
      { question: 'Lahore mein car shade kitne din mein lag jata hai?', answer: 'Design final hone ke baad frame workshop mein tayyar hota hai aur ghar ka aam shade site par aksar ek din mein lag jata hai.' },
      { question: 'کیا PVC شیڈ بارش روکتا ہے؟', answer: 'جی ہاں، PVC اور PVDF کپڑا مکمل واٹر پروف ہے۔ صرف HDPE کپڑے سے بارش کا پانی گزرتا ہے۔' },
    ],
  },

  // 16 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-urdu-tensile-kya-hai',
    path: '/blog/tensile-shed-kya-hai-urdu',
    label: 'ٹینسائل شیڈ کیا ہے؟',
    title: 'ٹینسائل شیڈ کیا ہے؟ اقسام، فائدے اور استعمال | MTE',
    description:
      'ٹینسائل شیڈ کیا ہوتا ہے، کیسے کام کرتا ہے، اس کی اقسام (ہائپر، ڈوم، کینٹی لیور) اور گھر، سکول، مسجد اور پارکنگ میں اس کے فائدے۔',
    eyebrow: 'رہنمائی · ٹینسائل',
    h1: 'ٹینسائل شیڈ کیا ہے؟ آسان الفاظ میں',
    lead: 'ٹینسائل شیڈ ایک ایسی چھت ہے جس میں مضبوط کپڑے کو سٹیل کے فریم اور تاروں کے ذریعے کھینچ کر تانا جاتا ہے۔ کپڑا کھنچا ہوا رہتا ہے، اس لیے ہوا میں نہیں پھڑپھڑاتا اور بارش کا پانی بہہ جاتا ہے۔ یہ ٹین یا فائبر کی چھت سے ہلکا، خاموش اور ٹھنڈا ہوتا ہے، اور خوبصورت شکلوں میں بنتا ہے۔ آج پاکستان میں کار پارکنگ، سکول، مسجد، ریسٹورنٹ اور سوئمنگ پول پر یہ عام ہو رہا ہے۔',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-04', updated: '2026-12-04', readMins: 5 },
    rtl: true,
    blocks: [
      {
        kind: 'section',
        h2: 'ٹینسائل شیڈ کیسے کام کرتا ہے؟',
        paras: [
          'ٹینسائل کا مطلب ہے کھنچاؤ۔ کپڑے کو ہر کونے سے صحیح طاقت سے کھینچا جاتا ہے، جس سے وہ ڈرم کی طرح سخت ہو جاتا ہے۔ اس کی شکل اس طرح بنائی جاتی ہے کہ پانی کہیں نہ رکے اور ہوا کا دباؤ سٹیل کے فریم تک پہنچے۔ اسی لیے ڈیزائن اور تنصیب انجینئر کی نگرانی میں ہونی چاہیے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'ٹینسائل شیڈ کی اقسام',
        items: [
          'ہائپر شیڈ: مڑا ہوا کپڑا، دو کونے اونچے اور دو نیچے۔',
          'ڈوم اور بیرل والٹ: خمدار آرچز پر کپڑا، لمبے راستوں اور پارکنگ کے لیے۔',
          'پیرامڈ یا کون: درمیان میں اونچی چوٹی، بیٹھنے کی جگہوں کے لیے۔',
          'کینٹی لیور: ایک طرف سے لٹکا ہوا، آگے کوئی کالم نہیں، کار پارکنگ کے لیے بہترین۔',
          'سیل شیڈ: تکونی یا چوکور کپڑے، لان اور پول کے اوپر۔',
        ],
      },
      {
        kind: 'section',
        h2: 'فائدے',
        items: [
          'گرمی کم: سفید کپڑا دھوپ واپس پھینکتا ہے اور نیچے ہوا چلتی رہتی ہے۔',
          'بارش میں خاموش: ٹین کی چھت کی طرح شور نہیں کرتا۔',
          'کم کالم: بڑی جگہ بغیر رکاوٹ کے ڈھک جاتی ہے۔',
          'خوبصورت شکل جو عمارت کی پہچان بنتی ہے۔',
          'اچھا کپڑا 20 سال تک چلنے کے لیے ڈیزائن کیا جاتا ہے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'کہاں استعمال ہوتا ہے؟',
        paras: [
          'گھروں کے پورچ اور کار پارکنگ، دفاتر اور پلازوں کی پارکنگ، سکولوں کے صحن، مساجد کے صحن، ہسپتالوں کے راستے، ریسٹورنٹ کی چھتیں، سوئمنگ پول، پیڈل کورٹ اور شادی ہال۔ ہر جگہ کا ڈیزائن مختلف ہوتا ہے، اس لیے پہلے سائٹ دیکھنا ضروری ہے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'ہمارے ساتھ کام',
        paras: [
          `ہمارا کام انجینئر شوکت رؤف کی نگرانی میں ہوتا ہے، جنہیں سٹرکچرل سٹیل اور ٹینسائل میں 18 سال سے زیادہ کا تجربہ ہے۔ ورکشاپس لاہور (فیروزپور روڈ) اور اسلام آباد (G-12/4) میں ہیں، سٹرکچرل وارنٹی 15 سال تک اور سائٹ سروے مفت۔ کال یا واٹس ایپ: ${phone}`,
        ],
      },
      { kind: 'links', h2: 'مزید پڑھیں', links: [['/blog/what-is-a-tensile-structure', 'What is a tensile structure? (English)'], ['/blog/tensile-shapes-explained', 'Tensile shapes explained'], ['/tensile-structures', 'Tensile structures in Pakistan']] },
    ],
    faqs: [
      { question: 'کیا ٹینسائل شیڈ آندھی میں محفوظ ہے؟', answer: 'جی ہاں، اگر صحیح ڈیزائن اور صحیح کھنچاؤ کے ساتھ لگایا جائے۔ ہمارے کینٹی لیور شیڈ 130 کلومیٹر فی گھنٹہ تک کی ہوا کے لیے ڈیزائن کیے جاتے ہیں۔' },
      { question: 'Tensile shed aur tin shed mein kya farq hai?', answer: 'Tensile shed mein khincha hua fabric hota hai jo thanda aur barish mein khamosh rehta hai. Tin shed garam hota hai aur barish mein shor karta hai.' },
      { question: 'کیا ٹینسائل شیڈ پر رنگ کا انتخاب ہو سکتا ہے؟', answer: 'جی ہاں، کپڑا کئی رنگوں میں آتا ہے۔ ہلکے رنگ کم گرم ہوتے ہیں، اس لیے دھوپ والی جگہ کے لیے سفید یا بیج بہتر ہے۔' },
    ],
  },

  // 17 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-urdu-industrial-shed',
    path: '/blog/industrial-shed-urdu',
    label: 'انڈسٹریل شیڈ',
    title: 'انڈسٹریل شیڈ: فیکٹری اور گودام شیڈ کی مکمل رہنمائی | MTE',
    description:
      'انڈسٹریل شیڈ کیسے بنتا ہے: سپین، اونچائی، فاؤنڈیشن، سٹیل فریم، چھت کی شیٹ یا سینڈوچ پینل، اور فیکٹری یا گودام کے لیے منصوبہ بندی۔',
    eyebrow: 'رہنمائی · انڈسٹریل شیڈ',
    h1: 'انڈسٹریل شیڈ: فیکٹری اور گودام کے لیے رہنمائی',
    lead: 'انڈسٹریل شیڈ فیکٹری، گودام، کولڈ سٹوریج یا ڈیری فارم کے لیے سٹیل کے فریم اور شیٹ کی چھت والی عمارت ہے۔ صحیح شیڈ وہ ہے جو آپ کے کام کے مطابق ہو: کتنی چوڑائی بغیر کالم کے چاہیے، فورک لفٹ یا کرین کے لیے کتنی اونچائی، اور ٹرک کہاں سے آئیں گے۔ یہ فیصلے شروع میں ٹھیک ہو جائیں تو عمارت کئی دہائیوں تک کام دیتی ہے۔ یہاں ہم ہر مرحلہ آسان الفاظ میں بتاتے ہیں۔',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-04', updated: '2026-12-04', readMins: 6 },
    rtl: true,
    blocks: [
      {
        kind: 'section',
        h2: 'منصوبہ بندی: استعمال سے شروع کریں',
        items: [
          'کیا بنے گا یا رکھا جائے گا، اور سامان کیسے اٹھایا جائے گا: ہاتھ سے، فورک لفٹ یا اوور ہیڈ کرین سے؟',
          'کلیئر سپین: فرش کتنا چوڑا بغیر کالم کے چاہیے؟',
          'اونچائی: ریک اور فورک لفٹ کو اکثر اندازے سے زیادہ اونچائی چاہیے۔',
          'دروازے اور لوڈنگ: ایک وقت میں کتنے ٹرک اور کس طرف سے؟',
          'آگے توسیع: سائیڈ کی دیوار اس طرح بنائیں کہ شیڈ بعد میں بڑھایا جا سکے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'سٹیل فریم: PEB یا روایتی',
        paras: [
          'پری انجینئرڈ (PEB) شیڈ میں سٹیل کے حصے بوجھ کے مطابق پتلے اور موٹے کیے جاتے ہیں، اس لیے سٹیل صرف اتنا لگتا ہے جتنا ضروری ہو۔ روایتی شیڈ میں سیدھے سیکشن استعمال ہوتے ہیں۔ دونوں صورتوں میں انجینئر ہوا، کرین اور چھت کے بوجھ کے مطابق فریم ڈیزائن کرتا ہے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'چھت: PPGI شیٹ یا سینڈوچ پینل',
        paras: [
          'سادہ PPGI شیٹ ہلکی اور جلد لگنے والی ہے، عام گوداموں کے لیے موزوں۔ سینڈوچ پینل میں دو شیٹوں کے درمیان انسولیشن ہوتی ہے، جو گرمی بہت کم کرتی ہے؛ یہ فیکٹری کے کام کی جگہ، کولڈ سٹوریج اور دفاتر کے لیے بہتر ہے۔ ہوا کے لیے ٹربو وینٹی لیٹر اور روشنی کے لیے سکائی لائٹ بھی شامل کیے جا سکتے ہیں۔',
        ],
      },
      {
        kind: 'section',
        h2: 'فاؤنڈیشن اور زمین',
        paras: [
          'ہر کالم کے نیچے کنکریٹ کی فاؤنڈیشن اور اینکر بولٹ ہوتے ہیں۔ ان کا سائز زمین کی حالت اور فریم کے بوجھ سے طے ہوتا ہے۔ نرم یا بھرائی والی زمین ہو تو پہلے مٹی کی جانچ کروانا بہتر ہے۔',
        ],
      },
      {
        kind: 'section',
        h2: 'ہمارے ساتھ کام کیسے ہوتا ہے',
        items: [
          'مفت سائٹ سروے اور ضرورت کی تفصیل۔',
          'ڈیزائن اور تحریری کوٹیشن، جس میں سٹیل اور چھت کی تفصیل لکھی ہو۔',
          'ورکشاپ میں سٹیل کی تیاری، پھر سائٹ پر کھڑا کرنا اور چھت لگانا۔',
        ],
        paras: [
          `ہم لاہور، اسلام آباد، راولپنڈی اور پورے پاکستان میں انڈسٹریل شیڈ بناتے ہیں۔ سٹرکچرل وارنٹی 15 سال تک۔ کال یا واٹس ایپ: ${phone}`,
        ],
      },
      { kind: 'links', h2: 'مزید پڑھیں', links: [['/industrial-sheds', 'Industrial sheds (English)'], ['/blog/warehouse-shed-construction-guide', 'Warehouse shed construction guide'], ['/blog/sandwich-panel-vs-ppgi-roof', 'Sandwich panel vs PPGI roof']] },
    ],
    faqs: [
      { question: 'انڈسٹریل شیڈ کتنے عرصے میں بنتا ہے؟', answer: 'یہ سائز پر منحصر ہے۔ سروے اور ڈیزائن کے بعد تحریری ٹائم لائن کوٹیشن کے ساتھ دی جاتی ہے۔' },
      { question: 'Kya purane shed ko barhaya ja sakta hai?', answer: 'Aksar haan. Pehle engineer purane frame aur foundation ka survey karta hai, phir naya hissa us ke saath jorne ka design banta hai.' },
      { question: 'کیا آپ ڈیری اور کولڈ سٹوریج شیڈ بھی بناتے ہیں؟', answer: 'جی ہاں، ڈیری فارم شیڈ اور سینڈوچ پینل والے کولڈ سٹوریج شیڈ بھی بناتے ہیں۔' },
    ],
  },
  // 47 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-pvc-tensile-shade',
    path: '/blog/pvc-tensile-shade-explained',
    label: 'PVC Tensile Shade Explained',
    title: 'PVC Tensile Shade: What You Should Actually Be Getting | MTE',
    description:
      'What "PVC tensile shade" means in an advert or quote, how to tell coated fabric from sheet or tarpaulin, and the fabric, frame and drainage details to check.',
    eyebrow: 'Guide · PVC fabric shades',
    h1: 'PVC Tensile Shade: What the Term Means and What to Check',
    lead: 'A PVC tensile shade is a woven polyester fabric coated on both sides with PVC, pulled tight over a steel frame so it holds its shape without sagging. It is waterproof and reflects heat, unlike HDPE net. The same words are used in adverts for everything from proper membrane fabric to thin tarpaulin, so this guide explains what to check in the fabric, the frame and the quotation before you pay.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-05', updated: '2026-12-05', readMins: 7 },
    blocks: [
      {
        kind: 'section',
        h2: 'What a real PVC tensile fabric is made of',
        paras: [
          'Tensile fabric has three layers: a woven polyester base cloth that carries the load, a PVC coating on both faces that makes it waterproof and holds the UV stabilisers, and on better grades a thin top lacquer (acrylic or PVDF) that stops dust sticking and slows ageing. The strength comes from the polyester weave; the coating protects it.',
          'Tarpaulin and banner material look similar on a phone photo, but they are made for short life: thin coating, low tear strength and little UV protection. Under a Lahore or Islamabad summer they go brittle and start cracking at the edges within a few seasons, which is why "PVC shade" quotes can differ so much.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric vs sheet: they are not the same product',
        paras: [
          'Some sellers use "PVC shade" for corrugated PVC or polycarbonate sheet fixed on purlins. Sheet is a rigid roof: it needs purlins every metre or so, it rattles in wind, it can crack under hail and it traps heat underneath. Tensile fabric is flexible and works in tension, so it spans between the frame edges with few or no purlins and gives the curved, clean look people usually want.',
          'If the quote mentions purlin spacing, sheet thickness in millimetres or screws through the roof, you are being offered sheet, not tensile fabric. Ask which one it is before comparing rates.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric weight, grade and colour',
        items: [
          'Weight: tensile PVC fabric is specified in grams per square metre (g/m²). Car shades and porches normally use a mid-weight membrane; larger spans and windy sites need heavier grades. A quote with no weight written is a warning sign.',
          'Top coat: PVC with an acrylic or PVDF lacquer stays cleaner and lasts longer than plain PVC. Full PVDF fabric is the choice for commercial frontage where the look must hold for years.',
          'Colour: white, off-white and light beige reflect the most heat. Dark colours look smart but get hot to the touch and show fading sooner.',
          'Imported or local: what matters is not the country printed in the advert but the written weight, coating type, UV rating and a fabric warranty in writing. Ask to see and feel a sample at the survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'The frame and tension make or break the shade',
        paras: [
          'Good fabric on a weak frame still fails. The fabric must be cut to a pattern and stretched with a fixed pretension; if it is simply laced loosely onto pipes it flaps in wind, rubs at the edges and holds water after rain. Edges should run in a steel cable or a welded edge pipe with a proper pocket, and corners need plates with rounded edges so the fabric is not cut.',
          'Ask for the column size and wall thickness, the cantilever arm length, galvanizing or primer-plus-paint details, and the foundation size. For a single cantilever car shade, all columns stand at the back, so the footing has to resist overturning, not just carry weight.',
        ],
      },
      {
        kind: 'section',
        h2: 'Slope and drainage',
        paras: [
          'A PVC tensile shade is waterproof, so every litre of rain must go somewhere. The fabric needs a clear fall towards one edge or a low point, and that point should sit over a drain, a gutter or open ground, not over the gate or a neighbour’s wall. Flat panels pond water, the fabric stretches under the weight, and the pond grows each storm.',
          'In Islamabad and Rawalpindi, where hail and heavy rain are common, we keep a steeper slope and higher tension so water and hailstones slide off. In Lahore the bigger concern is short, heavy monsoon bursts, so the water exit point is planned at the drawing stage.',
        ],
      },
      {
        kind: 'section',
        h2: 'Maintenance that keeps PVC fabric looking new',
        paras: [
          'Rinse the fabric with plain water and a soft brush two or three times a year, more often in the smog months. Do not use detergent powder, bleach or pressure washers close up. Check the corner plates and cables before the monsoon, remove leaves from the low point, and ask for re-tensioning if the fabric starts to flap.',
        ],
      },
      {
        kind: 'section',
        h2: 'Checklist before you sign',
        items: [
          'Fabric type written: PVC tensile membrane, with weight (g/m²) and top coat.',
          'Fabric warranty and structural warranty written separately.',
          'Drawing showing column positions, arm length and where rain water goes.',
          'Steel section sizes and finish (galvanized or primer plus paint).',
          'Foundation size and anchor bolt details.',
          'A fabric sample you have seen and handled.',
        ],
        after: [`Our engineers bring fabric samples to a free site survey anywhere in Lahore, Islamabad and Rawalpindi. Structural warranty up to 15 years. Call or WhatsApp ${phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/pvc-fabric-shades', 'PVC fabric shades'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/tensile-structures', 'Tensile structures in Pakistan'],
          ['/blog/tensile-vs-fiberglass-vs-polycarbonate-shades', 'Tensile vs fiberglass vs polycarbonate'],
          ['/blog/pvc-vs-pvdf-lifespan', 'PVC vs PVDF lifespan'],
          ['/blog/pvc-fabric-colours-guide', 'PVC fabric colours guide'],
          ['/blog/car-shade-foundation-guide', 'Car shade foundation guide'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
        ],
      },
    ],
    faqs: [
      {
        question: 'PVC tensile shade aur tarpal (tarpaulin) mein kya farq hai?',
        answer:
          'Tensile fabric mein mazboot polyester ka bunaa hua kapra hota hai jis ke dono taraf moti PVC coating aur UV protection hoti hai. Tarpal patli hoti hai, dhoop mein jaldi sakht ho kar phatne lagti hai. Quotation mein fabric ka weight (g/m²) zaroor likhwayein.',
      },
      {
        question: 'Is a PVC tensile shade waterproof?',
        answer:
          'Yes. Coated PVC fabric is waterproof, which is why it needs a proper slope and a planned exit point for rain water. HDPE shade net, by contrast, lets rain through.',
      },
      {
        question: 'Does PVC fabric need purlins like a sheet roof?',
        answer:
          'No. It is stretched in tension between the frame edges and cables, so it needs few or no purlins. If a quote lists purlin spacing and sheet thickness, it is a sheet roof, not tensile fabric.',
      },
    ],
  },
  // 48 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-iron-shed',
    path: '/blog/iron-shed-vs-steel-structure',
    label: 'Iron Shed vs Engineered Steel Shed',
    title: 'Iron Shed or Engineered Steel Shed? What Buyers Get | MTE',
    description:
      'What a pipe-and-angle "lohay ka shed" gives you compared with a designed steel portal frame: spans, columns, foundations, rust, wind and when each makes sense.',
    eyebrow: 'Guide · Industrial sheds',
    h1: 'Iron Shed or Engineered Steel Shed: What You Actually Get',
    lead: 'An "iron shed" (lohay ka shed) is usually built from pipes, angles and sheet on site without a structural design, while an engineered steel shed is a portal frame sized by an engineer for its span, height, wind and roof load. For a small store or animal shelter a simple shed can be enough; for a factory, warehouse or any span over a few metres, the designed frame is safer and usually uses steel more efficiently. Here is how to tell the two apart.',
    ogImage: '/images/project_industrial_warehouse.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-05', updated: '2026-12-05', readMins: 7 },
    blocks: [
      {
        kind: 'section',
        h2: 'How a typical site-built iron shed is made',
        paras: [
          'A welder fixes pipe or square-tube columns into small concrete pits, runs angle or pipe trusses across, adds purlins and screws on corrugated sheet. Sizes come from experience or from the last job, not from calculations. Welds are done on site, often without proper surface cleaning, and the paint is a single coat over mill scale.',
          'For a 3–4 metre wide store or a cattle shelter this can work for years. The trouble starts when the same approach is stretched to a 12–20 metre warehouse, a shed with a crane, or a roof that will carry insulated panels and solar.',
        ],
      },
      {
        kind: 'section',
        h2: 'What an engineered steel shed adds',
        items: [
          'A design for the actual loads: span, eave height, roof sheet or sandwich panels, wind on open sides, solar panels and any crane.',
          'Portal frames (columns and rafters joined by rigid bolted connections) that give a clear floor without internal columns, so forklifts and racking can move freely.',
          'Purlins, girts and bracing sized and spaced to the design, so the roof does not sag or rack sideways in a storm.',
          'Workshop fabrication: members cut, welded, drilled and painted under cover, then bolted on site.',
          'Foundations and anchor bolts drawn with positions and sizes, cast before the steel arrives.',
        ],
      },
      {
        kind: 'section',
        h2: 'Spans and column positions',
        paras: [
          'Spans are where site-built sheds go wrong first. A pipe truss that looks fine at 6 metres starts to deflect at 10, and builders add a middle row of columns to hold it up. Those columns then sit exactly where the trucks, machines or stock need to go.',
          'An engineered portal frame is designed for the clear width you need, with frames typically spaced 6–8 metres apart along the length. Before design, mark out where machines, loading doors and future extension will go, so the column grid works around them rather than the other way round.',
        ],
      },
      {
        kind: 'section',
        h2: 'Foundations, wind and uplift',
        paras: [
          'A light sheet roof is not pushed down hard; it is pulled up. Storm wind getting under an open-sided shed creates uplift, and a column standing in a shallow pit with no anchor bolts can lift and twist. Engineered sheds use pad footings with anchor bolts set to a template, and the roof sheets are fixed to purlins at the spacing the wind load needs.',
          'Pre-monsoon storms in Punjab and spring gusts around Islamabad regularly strip roofs that were screwed down too sparsely or sit on undersized frames. Ask your builder how the shed resists uplift; the answer should mention anchor bolts, bracing and sheet fixing.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rust, paint and how long the steel lasts',
        paras: [
          'Rust is the slow killer of iron sheds. Pipes rust from the inside where water gets in, and site welds rust first because they are rarely cleaned and primed. A designed frame is shot- or wire-cleaned, primed and top-coated in the workshop, or hot-dip galvanized, and touched up only at bolted joints on site.',
          'Inside the shed, keep columns off wet floors with a raised plinth, and seal open pipe ends. For dairy and coastal sites, galvanizing is worth considering.',
        ],
      },
      {
        kind: 'section',
        h2: 'When a simple shed is enough',
        paras: [
          'A small open store, a generator cover, a short motorcycle or cattle shelter, or a temporary site shed can be built simply, as long as the span is short, the columns are anchored and the roof is fixed properly. Even then, a one-page sketch from an engineer showing column size, footing and sheet fixing costs little and prevents most failures. For anything people work inside, anything with machines, or any span you plan to extend later, go for a designed frame.',
        ],
      },
      {
        kind: 'section',
        h2: 'Checklist when comparing quotes',
        items: [
          'Clear span and eave height written in the quote.',
          'Steel sizes for columns, rafters and purlins, not just total tonnage.',
          'Foundation sizes and anchor bolt details on a drawing.',
          'Surface preparation and paint system, or galvanizing.',
          'Roof sheet or panel type and fixing spacing.',
          'Structural warranty in writing.',
        ],
        after: [`We design and fabricate industrial sheds at our workshops in Lahore and Islamabad, with a structural warranty up to 15 years. For a free site survey call or WhatsApp ${phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds', 'Industrial sheds in Pakistan'],
          ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'],
          ['/blog/warehouse-shed-construction-guide', 'Warehouse shed construction guide'],
          ['/blog/peb-vs-conventional-steel-vs-rcc-sheds', 'PEB vs conventional steel vs RCC'],
          ['/blog/factory-shed-design-lahore', 'Factory shed design in Lahore'],
          ['/blog/galvanized-vs-painted-steel-frame', 'Galvanized vs painted steel frame'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Lohay ka shed aur engineered steel shed mein asal farq kya hai?',
        answer:
          'Lohay ka shed aam tor par site par pipe aur angle se bina design ke banta hai. Engineered shed ka frame engineer span, height, hawa aur chhat ke wazan ke hisaab se design karta hai, is liye bara span bina darmiyani columns ke mumkin hota hai aur toofan mein zyada mehfooz rehta hai.',
      },
      {
        question: 'Can an existing iron shed be strengthened?',
        answer:
          'Often, yes. An engineer surveys the columns, trusses and footings, then proposes extra bracing, new anchor bolts or replacement members. Sometimes replacing the roof frame is more sensible than patching it.',
      },
      {
        question: 'What span needs an engineered frame?',
        answer:
          'There is no single cut-off, but once the clear width goes beyond a small store, or the shed will carry insulated panels, solar or a crane, have it designed. The cost of design is small next to the cost of a failed roof.',
      },
    ],
  },
  // 49 ─────────────────────────────────────────────────────────────
  {
    key: 'blog-motorcycle-shed',
    path: '/blog/motorcycle-parking-shed-guide',
    label: 'Motorcycle Parking Shed Guide',
    title: 'Motorcycle Parking Shed for Factories and Offices: Guide | MTE',
    description:
      'Planning a bike parking shed for staff at a factory, office, school or hospital: bay sizes, row layout, column positions, drainage, lighting and fabric choice.',
    eyebrow: 'Guide · Parking shades',
    h1: 'Motorcycle Parking Sheds for Factories, Offices and Schools',
    lead: 'A good motorcycle parking shed is a long, low run of shade over one or two rows of bikes, with columns placed on the row line so they never block a handlebar or the aisle. In Pakistan, where most factory and office staff ride to work, it is often the most used shade on site. This guide covers bay sizes, layouts, foundations, drainage, lighting and the fabric or roof to choose.',
    ogImage: '/images/project_factory_canopy.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-05', updated: '2026-12-05', readMins: 6 },
    blocks: [
      {
        kind: 'section',
        h2: 'Bay sizes and how many bikes fit',
        paras: [
          'A typical 70cc to 125cc motorcycle needs a bay roughly 0.8–1.0 m wide and 2.0–2.2 m deep, with the bike parked nose-in. Add an aisle of about 1.5–2 m behind the row so riders can push out without hitting the next bike. Two rows facing an aisle, or two rows back to back, use space best.',
          'Count staff per shift, not total staff, and add a margin for visitors and growth. Mark the bays on the ground with paint so the shed is sized for real use, not guesswork.',
        ],
      },
      {
        kind: 'section',
        h2: 'Layouts that work',
        items: [
          'Single cantilever along a boundary wall: columns at the back, open front, ideal for one row beside a factory wall or school boundary.',
          'Double cantilever (T-type): one central column line with arms each side, covering two rows of bikes parked back to back. Very efficient for long staff rows.',
          '4-post or portal shed: columns at both ends of the bay, good for wide areas and when the shed also covers cycles or a guard post.',
          'Wall-mounted run: brackets on a strong existing wall where there is no space for columns at all; the wall must be checked by an engineer first.',
        ],
      },
      {
        kind: 'section',
        h2: 'Height and column positions',
        paras: [
          'Bike sheds can be lower than car shades, but keep at least about 2.4 m clear at the low edge so a rider sitting on the bike, or a helmet on a mirror, never touches the frame. Columns should sit on the line between bays, set back from the aisle, and be protected at the base with a small concrete plinth so wheels and stands do not knock the paint off.',
          'Long runs are built in repeating bays, usually 5–6 m between columns, so the shed can be extended later in the same pattern.',
        ],
      },
      {
        kind: 'section',
        h2: 'Foundations and floor',
        paras: [
          'Cantilever bike sheds need footings that resist overturning, because all the roof weight and wind act on one side of the column. On factory sites, find buried drains, cables and gas lines before digging. A level, paved or concrete floor with a slight fall away from the shed stops bikes standing in water and makes the stands steady.',
        ],
      },
      {
        kind: 'section',
        h2: 'Roof choice and drainage',
        paras: [
          'Waterproof PVC tensile fabric keeps seats dry and reflects heat, so bikes are not too hot to sit on after a summer shift. HDPE shade net is lighter and breathable but lets rain through. For very long industrial runs, some owners prefer a sheet roof matching the factory; tensile fabric gives a lighter, cleaner look at entrances and offices.',
          'A long roof collects a lot of water. Slope it towards the back or the central line, and put a gutter and downpipes at intervals so water does not pour into the aisle where riders walk.',
        ],
      },
      {
        kind: 'section',
        h2: 'Lighting, security and maintenance',
        paras: [
          'Night shifts need light: LED fittings fixed under the frame, with cables run inside conduit along the beams. Leave space for a CCTV camera at each end. Keep the low points free of leaves, rinse the fabric during the smog season, and check bolts and paint at the column bases every year, since this is where knocks happen.',
        ],
      },
      {
        kind: 'section',
        h2: 'Quick planning checklist',
        items: [
          'Number of bikes per shift, plus margin.',
          'Bays marked on site, with aisle width.',
          'Column line chosen so no post blocks a bay or the aisle.',
          'Clear height at the low edge.',
          'Rain water exit, gutters and floor fall.',
          'Lighting and CCTV points.',
        ],
        after: [`We build parking sheds for factories, offices, schools and hospitals in Lahore, Islamabad and Rawalpindi. Free site survey; call or WhatsApp ${phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades', 'Car parking shades'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for commercial buildings'],
          ['/blog/car-showroom-parking-shade-guide', 'Shades for car showrooms'],
          ['/industrial-sheds', 'Industrial sheds'],
          ['/blog/car-parking-shade-designs-pakistan', 'Parking shade designs explained'],
          ['/blog/car-shade-foundation-guide', 'Shade foundation guide'],
          ['/blog/pvc-tensile-shade-explained', 'What a PVC tensile shade should include'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Ek motorcycle ke liye kitni jagah chahiye?',
        answer:
          'Aam tor par har bike ke liye taqreeban 0.8 se 1 meter chaurai aur 2 se 2.2 meter lambai, aur peeche nikalne ke liye 1.5 se 2 meter ka raasta. Site survey par asal jagah naap kar layout banaya jata hai.',
      },
      {
        question: 'Can one shed cover both bikes and cars?',
        answer:
          'Yes. A longer frame can cover a bike row on one side and car bays on the other, as long as the clear height and column positions suit the cars.',
      },
      {
        question: 'Which roof is better for a staff bike shed, fabric or sheet?',
        answer:
          'Waterproof PVC fabric keeps seats dry and cooler and looks neater near entrances. Sheet can match an existing factory roof on very long runs. We show both options at the survey.',
      },
    ],
  },
  {
    key: 'blog-shop-front-awning',
    path: '/blog/shop-front-awning-shade-guide',
    label: 'Shop Front Awning and Shade Guide',
    title: 'Shop Front Awning and Fabric Shade Guide for Lahore | MTE',
    description:
      'Planning a shop front awning or fabric shade in Lahore or Islamabad: projection, height, fixing to the building, rain water, signage space and upkeep.',
    eyebrow: 'Guide · Commercial shades',
    h1: 'Shop Front Awnings and Fabric Shades: A Practical Guide',
    lead: 'A shop front awning should shade the display window and the entrance, keep rain off customers, and leave the signboard visible. In practice that means a projection of about 1.2 to 2.5 m, a clear height above head level, a frame fixed to solid structure, and a slope that throws water away from the door. This guide covers the decisions to make before you order one.',
    ogImage: '/images/project_factory_canopy.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-06', updated: '2026-12-06', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'How far out and how high',
        paras: [
          'Most shop fronts need an awning that projects about 1.2 to 2.5 m. Less than that shades only the glass at midday; more than that usually needs posts at the front or a heavier frame. Market and plaza rules often limit how far a shade may project over a shared corridor or footpath, so check with the plaza management or society first.',
          'Keep the lowest edge at least about 2.4 m above the walkway so customers and staff do not hit it, and higher still if delivery vehicles stop close to the shop.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fixing to the building',
        items: [
          'Brick or RCC wall or beam: brackets are bolted with chemical or expansion anchors sized by the engineer.',
          'Glass or ACP shop front: the frame is fixed to the steel or concrete behind the cladding, never to the cladding itself.',
          'Weak or uncertain wall: slim front posts take part of the load so the wall carries less.',
          'Corner shops: the frame can wrap two faces, with a corner bracket so the fabric runs continuously.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain water and wind',
        paras: [
          'A fabric awning collects rain over its whole area. Give it a clear fall, usually towards the sides, so water does not pour onto the entrance step. A small gutter with a downpipe keeps the walkway dry in monsoon.',
          'Shop fronts on main roads catch strong gusts. The fabric must be tensioned so it does not flap, and the brackets and anchors are designed for wind from below as well as weight from above.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric, colour and signage',
        paras: [
          'Waterproof PVC coated fabric keeps rain off; shade net lets air and some water through and suits only sun shading. Light colours keep the area under the awning cooler and brighter; darker colours hide dust on busy roads.',
          'Plan the signboard first. The awning should sit below or beside the sign so it does not hide your shop name from the road, and lighting can be fixed under the frame for evening trade.',
        ],
      },
      {
        kind: 'section',
        h2: 'Cleaning and upkeep',
        paras: [
          'Wash the fabric with plain water and mild soap every few months, especially on dusty roads, and check that bolts and tension are tight before and after the monsoon. Avoid hanging banners or goods from the fabric.',
        ],
      },
      {
        kind: 'section',
        h2: 'Quick checklist before you order',
        items: [
          'Width of the shop front and the projection you need.',
          'Height of the lowest edge above the walkway.',
          'What the frame will be fixed to (wall, beam, steel behind cladding).',
          'Plaza or society rules on projection and colour.',
          'Where rain water will go.',
          'Signboard position and lighting.',
        ],
        after: [`We design and install shop front awnings and fabric shades in Lahore, Islamabad and Rawalpindi. Free site survey; call ${company.phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for commercial buildings'],
          ['/blog/wall-mounted-car-shade-guide', 'Wall mounted shade guide'],
          ['/blog/pvc-fabric-colours-guide', 'PVC fabric colours guide'],
          ['/blog/monsoon-shade-checklist', 'Monsoon shade checklist'],
          ['/contact', 'Book a free site survey'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Dukan ke aage shade lagwane ke liye kitni jagah chahiye?',
        answer:
          'Aam tor par 1.2 se 2.5 meter bahar tak shade kaafi hota hai, aur neeche ka kinara kam se kam taqreeban 8 feet uncha. Plaza ya market ke rules check kar ke site survey par final size tay hota hai.',
      },
      {
        question: 'Can an awning be fixed to a glass or ACP shop front?',
        answer:
          'Not to the glass or the ACP sheet itself. The brackets are fixed to the steel or concrete structure behind the cladding, or slim front posts are added.',
      },
      {
        question: 'Will a fabric awning hide my signboard?',
        answer:
          'It should not. The sign position is planned first and the awning is set below or beside it, with lighting under the frame if you trade in the evening.',
      },
    ],
  },
  {
    key: 'blog-car-showroom-shade',
    path: '/blog/car-showroom-parking-shade-guide',
    label: 'Car Showroom and Dealer Shade Guide',
    title: 'Car Showroom and Dealer Yard Shades: Planning Guide | MTE',
    description:
      'Shading a car showroom forecourt or dealer yard: protecting paint and interiors, layouts that keep cars visible, column positions, height and drainage.',
    eyebrow: 'Guide · Parking shades',
    h1: 'Shades for Car Showrooms and Dealer Yards',
    lead: 'A car showroom or dealer yard needs shade that protects paint, dashboards and tyres from sun and dust while keeping every car easy to see and move. The usual answer is a long cantilever or double-side frame with columns on one line, a clear height for SUVs, and fabric that keeps the area bright. Here is how to plan it.',
    ogImage: '/images/project_factory_canopy.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-06', updated: '2026-12-06', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'What the shade has to do',
        items: [
          'Keep direct sun off paint, dashboards and seats for most of the day.',
          'Keep rain and dust down so cars need less washing before a viewing.',
          'Leave cars visible from the road: no walls, few columns at the front.',
          'Let cars move in and out without shuffling the whole row.',
        ],
      },
      {
        kind: 'section',
        h2: 'Layouts that keep cars on show',
        paras: [
          'A single cantilever along the back boundary leaves the road side completely open, so the display line stays visible. For deeper yards, a double-side frame with one central column line covers two rows back to back with the fewest posts.',
          'Allow about 2.6 to 2.8 m of width per car so doors open fully for customers. Our free parking shed size calculator gives a quick estimate of size, columns and area for any number of cars.',
        ],
      },
      {
        kind: 'section',
        h2: 'Height, columns and access',
        paras: [
          'Dealers handle SUVs, pick-ups and sometimes vans, so plan a clear height of about 2.7 m or more at the low edge, and more where car carriers unload. Columns go on the back or centre line, with spacing chosen so no post sits in a bay or blocks the drive aisle.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric and light',
        paras: [
          'Light coloured waterproof PVC fabric keeps the area under the shade bright, so cars still look good to customers and in photos. Dark shade can make paint look dull. For evening viewing, LED lights can be fixed under the frame with cables in conduit.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drainage and floor',
        paras: [
          'A long roof sheds a lot of water at its low edge. Put gutters and downpipes there and give the floor a fall towards a drain, so cars are not parked in standing water after rain.',
        ],
      },
      {
        kind: 'section',
        h2: 'Planning checklist',
        items: [
          'Number of display cars and largest vehicle size.',
          'Which side faces the road and must stay open.',
          'Column line and drive aisle width.',
          'Clear height for SUVs and carriers.',
          'Fabric colour and under-shade lighting.',
          'Rain water exit and floor fall.',
        ],
        after: [`We build cantilever and double-side shades for showrooms, dealer yards and commercial car parks in Lahore, Islamabad and Rawalpindi. Free site survey; call ${company.phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for commercial buildings'],
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'],
          ['/blog/pvc-fabric-colours-guide', 'PVC fabric colours guide'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Showroom ke liye kaunsa shade behtar hai?',
        answer:
          'Aam tor par cantilever ya double-side shade, kyun ke columns peeche ya beech me hotay hain aur road ki taraf se gaariyan saaf nazar aati hain. Final layout site survey par tay hota hai.',
      },
      {
        question: 'Does a shade protect car paint and interiors?',
        answer:
          'It keeps direct sun, rain and much of the dust off, which reduces fading and heat build-up inside the cars. It does not replace normal cleaning.',
      },
      {
        question: 'How high should a dealer yard shade be?',
        answer:
          'Plan about 2.7 m or more of clear height at the low edge for SUVs and pick-ups, and more where carriers unload.',
      },
    ],
  },
  {
    key: 'blog-apartment-society-parking',
    path: '/blog/apartment-society-parking-shade-guide',
    label: 'Apartment and Society Parking Shade Guide',
    title: 'Car Shade for Apartments & Society Parking | MTE',
    description:
      'Planning a car shade over apartment or housing society common parking: committee approval, shared column lines, numbered bays, drainage and phased builds.',
    eyebrow: 'Guide · Parking shades',
    h1: 'Car Shade for Apartment and Housing Society Parking',
    lead: 'An apartment block or society common car park is best shaded with long cantilever or double-side runs on shared column lines, so every flat gets a covered bay without posts in the drive aisle. Start with written approval from the management committee, a bay plan agreed by residents and one fabric colour for the whole block, then build in phases if the budget is shared. Here is what to settle before work starts.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-07', updated: '2026-12-07', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Who needs to approve a shared parking shade?',
        paras: [
          'Common parking belongs to all residents, so the management committee or society office usually has to approve the shade in writing before any digging. Many blocks also want the design, colour and column positions shown on a drawing and agreed at a residents meeting.',
          'Ask the society office whether a separate approval or NOC is needed for structures in common areas. We provide a site drawing and written quotation after the free survey so the committee has something concrete to approve.',
        ],
      },
      {
        kind: 'section',
        h2: 'Layout: shared columns and numbered bays',
        paras: [
          'Long runs work better than many small shades. A cantilever along a boundary wall, or a double-side frame with one central column line between two rows, covers the most cars with the fewest posts.',
          'Plan about 2.6 to 2.8 m of width per bay and about 5 to 5.5 m of depth so doors open and bigger cars fit. Number the bays to match flats, so every resident knows which part of the shade is theirs. Our free parking shed size calculator gives a quick count of size and columns.',
        ],
      },
      {
        kind: 'section',
        h2: 'Keep fire lanes, gates and windows clear',
        items: [
          'Leave the fire tender route, ramps and gate swing completely free of columns.',
          'Keep the low edge high enough for SUVs and delivery vans: about 2.4 to 2.7 m clear.',
          'Do not block ground floor windows or ventilation; keep a gap to the building face.',
          'Plan lighting under the frame so the car park is not darker at night.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain water and drainage',
        paras: [
          'A long shade collects a lot of water at its low edge. Fit a gutter with downpipes that discharge into the existing drains, never onto walkways or the building wall, and check the floor falls away from the shade line so cars do not stand in water.',
        ],
      },
      {
        kind: 'section',
        h2: 'Building in phases',
        paras: [
          'If residents pay separately, the frame can be designed for the full car park and built one run at a time. Foundations and column spacing stay the same, so each phase joins the last cleanly and the colour matches.',
          'International grade PVC fabric is waterproof and heat proof, and the structure carries a warranty of up to 15 years, which matters for a shared asset the committee has to look after.',
        ],
        after: [`For a free survey of your block or society car park in Lahore, Islamabad or Rawalpindi, call ${company.phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for commercial buildings'],
          ['/contact', 'Book a free site survey'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Society ki common parking par shade lagwane ke liye kis ki ijazat chahiye?',
        answer:
          'Aam tor par management committee ya society office ki likhit ijazat chahiye hoti hai. Hum free survey ke baad drawing aur written quotation dete hain taa ke committee faisla kar sake.',
      },
      {
        question: 'Can one shade cover parking for several flats?',
        answer:
          'Yes. A long cantilever or double-side run on one column line can cover many bays, numbered to match the flats, with no posts in the drive aisle.',
      },
      {
        question: 'Can we build the shade in phases?',
        answer:
          'Yes. The frame is designed for the whole car park first, then built one run at a time with the same column spacing and fabric colour.',
      },
    ],
  },
  {
    key: 'blog-rooftop-tank-solar-shade',
    path: '/blog/rooftop-water-tank-solar-inverter-shade',
    label: 'Rooftop Water Tank and Inverter Shade',
    title: 'Shade for Rooftop Water Tank & Solar Inverter Area | MTE',
    description:
      'How to shade a rooftop water tank and solar inverter or battery area: keeping heat down, fixing against wind, leaving access for cleaning and repairs.',
    eyebrow: 'Guide · Rooftop shades',
    h1: 'Shade for a Rooftop Water Tank and Solar Inverter Area',
    lead: 'A small fabric shade over a rooftop water tank and inverter or battery corner keeps direct sun off, so the water is less hot in summer and the equipment runs cooler. It must be fixed firmly against roof-top wind, sit high enough to open the tank lid and service the inverter, and never shadow the solar panels. Here is how to plan one.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-07', updated: '2026-12-07', readMins: 4 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why shade the tank and inverter corner?',
        items: [
          'Plastic tanks in full sun heat the water and age faster; shade cuts the direct heat.',
          'Inverters and batteries work best kept out of direct sun and rain, with air around them.',
          'Cleaning, meter reading and repairs are easier when the corner is not baking in June.',
        ],
      },
      {
        kind: 'section',
        h2: 'Keep it off the solar panels',
        paras: [
          'Even a small shadow across part of a panel cuts its output. Place the shade on the side of the roof where its shadow at morning, noon and evening falls away from the panels, or keep its height low enough that the shadow never reaches them. We check sun angles on site before fixing the frame.',
        ],
      },
      {
        kind: 'section',
        h2: 'Wind on the roof',
        paras: [
          'Wind is stronger on a roof than at ground level, and a shade acts like a sail. Columns are bolted to the roof slab or a strong parapet with anchor plates, and the fabric is tensioned tight so it does not flap. Fixings are sealed so the roof waterproofing is not damaged.',
          'An open-sided design with a slope lets wind pass and rain run off in one direction, away from the stair door and the inverter.',
        ],
      },
      {
        kind: 'section',
        h2: 'Height and access for maintenance',
        items: [
          'Leave about 2.1 to 2.4 m of clear height so a person can stand and open the tank lid.',
          'Keep the ladder, hatch and walkway to the tank free of columns and guy cables.',
          'Leave space on all sides of the inverter for air and for a technician to work.',
          'Run cables in conduit along the frame, not through the fabric.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric and frame',
        paras: [
          'International grade PVC fabric is waterproof and heat proof, so the inverter stays dry in monsoon rain as well as shaded. A light colour reflects more heat. The steel frame is primed and painted against rust, which matters on a roof that stays damp after rain.',
        ],
        after: [`We fabricate rooftop shades at our Lahore and Islamabad workshops. For a free site survey, call ${company.phone}.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/restaurant-rooftop-tensile-shade', 'Rooftop tensile shades'],
          ['/pvc-fabric-shades', 'PVC fabric shades'],
          ['/blog/tensile-shade-maintenance-guide', 'How to look after a fabric shade'],
          ['/contact', 'Book a free site survey'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Kya chhat par tanki aur inverter ke upar shade lag sakta hai?',
        answer:
          'Ji haan. Chhota PVC fabric shade slab ya parapet par bolt karke lagaya jata hai, aur iski jagah aisi rakhi jati hai ke solar panels par saya na aaye.',
      },
      {
        question: 'Will the shade block my solar panels?',
        answer:
          'It should not. We check where its shadow falls through the day and place or size it so the panels stay in full sun.',
      },
      {
        question: 'Is a rooftop shade safe in strong wind?',
        answer:
          'Yes, when the columns are anchored into the slab or a strong parapet and the fabric is tensioned tight. Loose fabric is what fails in storms.',
      },
    ],
  },
  {
    key: 'blog-petrol-pump-canopy',
    path: '/blog/petrol-pump-forecourt-canopy-guide',
    label: 'Petrol Pump Forecourt Canopy Guide',
    title: 'Petrol Pump Canopy & Forecourt Parking Shade Guide | MTE',
    description:
      'Planning a petrol pump forecourt canopy or service station parking shade: clear height for trucks, column positions around dispensers, lighting and drainage.',
    eyebrow: 'Guide · Commercial shades',
    h1: 'Petrol Pump Forecourt Canopy and Parking Shade',
    lead: 'A petrol pump forecourt canopy must give enough clear height for the tallest vehicle that fuels there, keep columns on the dispenser islands rather than in the lanes, and carry lights and drainage safely. Service station parking, tyre shops and car wash bays nearby can be covered with lower cantilever shades. Here is how to plan both.',
    ogImage: '/images/commercial.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-07', updated: '2026-12-07', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'How high should a forecourt canopy be?',
        paras: [
          'Height is set by the tallest vehicle. Where only cars and pick-ups fuel, a lower canopy works; where trucks, buses and tankers fuel, plan about 5 m or more of clear height under the lowest part of the frame, lights and signage included.',
          'Separate diesel lanes for heavy vehicles are often given a taller canopy than the car lanes, so the car side does not look oversized.',
        ],
      },
      {
        kind: 'section',
        h2: 'Columns around dispensers and lanes',
        items: [
          'Put columns on the dispenser islands, protected by the island kerb, never in a driving lane.',
          'Keep turning space for trucks entering and leaving; check the swept path on the plan.',
          'Leave the underground tank area and fill points clear for tanker unloading.',
          'Keep columns away from air and water points and the shop entrance.',
        ],
      },
      {
        kind: 'section',
        h2: 'Approvals and safety',
        paras: [
          'Fuel stations follow the safety rules of the oil marketing company and the local authority. Their approved site layout decides where the canopy, islands and tank area go. We design the canopy to the approved layout and provide structural drawings for their review.',
          'Lighting and wiring near the dispensers must follow the station safety requirements; cables are run in conduit inside or along the frame.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain, wind and drainage',
        paras: [
          'A large flat canopy collects a lot of rain. It needs internal or edge gutters with downpipes running down the columns into the forecourt drains, so water does not fall on customers at the dispensers. Large open canopies also catch wind, so foundations and bracing are sized for it.',
        ],
      },
      {
        kind: 'section',
        h2: 'Shades for the rest of the station',
        paras: [
          'Customer and staff parking, tyre and oil change bays, car wash areas and truck rest areas can use cantilever or double-side tensile shades. International grade PVC fabric is waterproof and heat proof, and the structures carry a warranty of up to 15 years.',
        ],
        after: [`We survey and build commercial canopies and parking shades in Lahore, Islamabad and on the GT Road and motorway belt. Call ${company.phone} for a free site survey and written quotation.`],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for commercial buildings'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/industrial-sheds', 'Industrial and warehouse sheds'],
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Petrol pump canopy kitni oonchi honi chahiye?',
        answer:
          'Agar truck, bus ya tanker bhi fuel karte hain to canopy ke sab se neeche wale hissay ke neeche takreeban 5 meter ya us se zyada clear height rakhi jati hai. Sirf cars ke liye kam height kaafi hai.',
      },
      {
        question: 'Where do the canopy columns go?',
        answer:
          'On the dispenser islands, protected by the island kerb, so no column stands in a driving lane or the tanker unloading area.',
      },
      {
        question: 'Can you shade parking and car wash bays at a service station?',
        answer:
          'Yes. Cantilever or double-side tensile shades suit customer parking, tyre bays and car wash areas around the forecourt.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-sundar-shed',
    path: '/blog/industrial-shed-sundar-estate',
    label: 'Industrial Shed Sundar Estate',
    title: 'Industrial Shed in Sundar Industrial Estate Lahore | MTE',
    description:
      'Industrial shed planning for Sundar Industrial Estate Lahore: drawing approval, span and columns, crane loads, roof and drainage. Free survey, written quote.',
    eyebrow: 'Guide · Industrial',
    h1: 'Industrial Shed in Sundar Industrial Estate, Lahore: What to Plan',
    lead: 'A shed in Sundar Industrial Estate is normally a steel portal frame with a sheeted roof and walls, sized around your machines, truck access and any crane. Before you fix the size, confirm the drawing and setback rules with the estate office, then set the span and column spacing around how the floor will really be used. Most owners get the layout right when they decide the floor plan first and the steel second.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-14', updated: '2026-12-14', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Drawings and approval first',
        paras: [
          'Estate rules, plot use and building lines decide what can be built, so start there before any steel is ordered. Ask the estate office which drawings they need, whether a site plan with setbacks is required, and how long their review takes. A frame that is fabricated before approval can mean changes that cost more than the drawings did.',
        ],
      },
      {
        kind: 'section',
        h2: 'Span, bays and column spacing',
        paras: [
          'The span is the distance across the building, and the bay is the spacing between frames along its length. Wider spans need deeper rafters and heavier columns, so a clear floor with no internal columns costs more steel. Many workshops choose bays that suit the machine layout and the turning space for trucks, and the engineer confirms the final numbers after the survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'Cranes and heavy machines',
        paras: [
          'If you plan an overhead crane, give the engineer the crane capacity, hook height and span before the frame is designed. Crane runway beams and bracket columns carry extra load, and they are much harder to add later without strengthening the main frame.',
        ],
      },
      {
        kind: 'section',
        h2: 'Roof, walls and ventilation',
        paras: [
          'Sandwich panels keep the inside cooler and quieter than bare PPGI sheet, while PPGI is the lighter budget option. Ridge ventilators and high side openings let hot air leave during the Lahore summer, which matters for workers and for machines that run all day. Compare the two roof types before you choose.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drainage and floor levels',
        paras: [
          'Set the finished floor above the road or yard level and slope it away from the building. Gutters and downpipes should discharge into a proper drain, not onto the walkway, and the foundation pads should be checked against the soil before the steel arrives.',
        ],
      },
      {
        kind: 'section',
        h2: 'Maintenance before the monsoon',
        paras: [
          'Check bolts, sheet laps, gutters and seals before the monsoon. Loose screws and blocked gutters are the usual causes of roof leaks in sheds, and both are cheap to fix when found early.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds-lahore', 'Industrial sheds in Lahore'],
          ['/blog/sandwich-panel-vs-ppgi-roof', 'Sandwich panel vs PPGI roof'],
          ['/blog/factory-shed-design-lahore', 'Factory shed design in Lahore'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Sundar Industrial Estate mein shed ke liye drawing approval zaroori hai?',
        answer: 'Aam tor par haan. Estate ke rules, plot ka use aur setback estate office se confirm karein, phir hi steel ka order dein. Approved drawing ke baghair banai gayi shed baad mein tabdeel karni pad sakti hai.',
      },
      {
        question: 'How many columns does a workshop shed need?',
        answer: 'It depends on the width, the bay spacing and the machines inside. Our engineer sets the column layout after the free site survey, so the floor stays usable.',
      },
      {
        question: 'Do you give a quote before the work starts?',
        answer: 'Yes. After a free site survey we give a written quotation for the size, frame, roof and doors you choose. Cost depends on span, height, sheet type and steel, so no fixed price is given in this guide.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-godown-rwp',
    path: '/blog/godown-shed-rawalpindi',
    label: 'Godown Shed Rawalpindi',
    title: 'Godown Shed in Rawalpindi and Islamabad: Design Guide | MTE',
    description:
      'Godown shed planning for Rawalpindi and Islamabad: truck door width, stacking height, roof, ventilation, drainage and approvals. Free survey, written quote.',
    eyebrow: 'Guide · Storage',
    h1: 'Godown Shed in Rawalpindi and Islamabad: What to Plan',
    lead: 'A godown is a covered storage shed for stock, goods and small warehouse work, usually built on a steel frame with a sheeted roof and walls. Start from how goods move in and out: the door width for trucks, the height needed for stacking and the space for loading. Then choose the roof, ventilation and floor level to suit that daily work.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-14', updated: '2026-12-14', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Size the godown from the goods',
        paras: [
          'Measure the stock you will keep, the racking or stacking height and the aisles that forklifts or trolleys need. A godown that is only long enough for today stock will feel tight within a year, so plan room to extend the frame at one end.',
        ],
      },
      {
        kind: 'section',
        h2: 'Doors and truck access',
        paras: [
          'Plan the roller shutter or door width for the largest vehicle that will load there, and check the turning space outside. A level loading apron and a short ramp save far more daily effort than a steep step at the threshold.',
        ],
      },
      {
        kind: 'section',
        h2: 'Height and ventilation',
        paras: [
          'Eave height should follow the stacking plan and the forklift mast height, which the engineer needs before the frame is designed. Ridge ventilators or high side openings let hot air out in summer and reduce heat build-up under a metal roof.',
        ],
      },
      {
        kind: 'section',
        h2: 'Roof and walls',
        paras: [
          'PPGI sheet is the lower-cost option. Sandwich panels cost more but cut the noise of rain and the heat of the sun, which matters for stored goods and for the people working inside. Read the sandwich panel and PPGI comparison before you decide.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drainage, plinth and floor',
        paras: [
          'Raise the floor above the road level and slope it outward so rainwater does not enter at the door. Gutters and downpipes should discharge into a proper drain, and the foundation pads should be checked against the soil.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fire exits and approvals',
        paras: [
          'Check the local building and fire requirements with the relevant authority before construction, including exit positions and clear space around the building. Requirements depend on the use of the building, so do not assume a standard layout is approved.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/industrial-sheds', 'Industrial sheds'],
          ['/blog/cold-storage-shed-guide', 'Cold storage shed guide'],
          ['/blog/sandwich-panel-vs-ppgi-roof', 'Sandwich panel vs PPGI roof'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Godown ke liye kitni height kaafi hai?',
        answer: 'Ye stacking height aur forklift ke mast par depend karti hai. Engineer ko bataein ke kitni oonchai tak saman rakhna hai, phir eaves height tay hogi.',
      },
      {
        question: 'Is a steel godown better than a masonry one?',
        answer: 'A steel shed is usually quicker to build and gives a wide, clear floor with less foundation work. Masonry can suit some sites, so compare both with the approval rules and a written quotation.',
      },
      {
        question: 'Do you visit the site before quoting?',
        answer: 'Yes. We do a free site survey, then give a written quotation for the size, frame, roof and doors you choose.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-sail-garden-lahore',
    path: '/blog/sail-shade-garden-lahore',
    label: 'Sail Shade Garden Lahore',
    title: 'Sail Shade for Garden and Lawn in Lahore: Design Guide | MTE',
    description:
      'Sail shades for gardens, lawns and terraces in Lahore: sail shape, post heights, shade net or coated fabric, and drainage. Free site survey.',
    eyebrow: 'Guide · Designs',
    h1: 'Sail Shade for a Garden or Lawn in Lahore',
    lead: 'A sail shade is a triangular or four-cornered piece of fabric stretched between posts or walls, and in a Lahore garden it gives shade over a lawn, seating or a pool edge. Choose the fabric by how much rain you need to keep off, place the corners so water runs to a safe edge, and keep posts clear of trees and walking paths.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-14', updated: '2026-12-14', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why sails suit gardens',
        paras: [
          'A sail is held at a few points, so it takes up little ground space and does not need a heavy roof. Its angle can be set to block the low afternoon sun from the west, which makes it useful over lawns, terraces and pool edges.',
        ],
      },
      {
        kind: 'section',
        h2: 'Choosing the sail shape',
        paras: [
          'Triangles suit a single corner or a small seating area. Squares and four-corner hyper sails cover more ground and look modern. For a bigger garden, several sails at different heights can overlap, but keep the low corners where people will not walk into them.',
        ],
      },
      {
        kind: 'section',
        h2: 'Post heights and anchor points',
        paras: [
          'Corners must be high enough for a person to walk under and for water to run off. Posts need footings sized for the fabric tension, and any wall anchor must be checked for strength. Ask the engineer for the height and footing details before fabrication.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric: shade net or coated membrane',
        paras: [
          'Shade net lets light and air through and gives good shade, but rain passes through it. A coated PVC or PVDF membrane keeps rain off when the sail has a proper slope, and it resists UV and dust for longer. Choose by whether you need rain protection, not by look alone.',
        ],
      },
      {
        kind: 'section',
        h2: 'Lahore summer heat and airflow',
        paras: [
          'Under a sail the air should still move, so leave sides open where you can and keep the fabric clear of hot walls. Light colours reflect more heat than dark ones, which helps the seating area stay usable in the afternoon.',
        ],
      },
      {
        kind: 'section',
        h2: 'Care after storms',
        paras: [
          'Check tension and corner fixings after strong wind or pre-monsoon storms. Clear leaves and dust from the fabric so water does not pool on it.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/tensile-shapes-explained', 'Tensile shapes explained'],
          ['/car-porch-shades', 'Car porch shades'],
          ['/blog/monsoon-shade-checklist', 'Monsoon shade checklist'],
          ['/tensile-structures-lahore', 'Tensile structures in Lahore'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Garden sail shade ka size kaise tay karein?',
        answer: 'Pehle wo jagah napein jo shade mein rehni hai, phir corners ki height aur post ki jagah tay karein. Chhote lawn ke liye ek ya do sails aksar kaafi hote hain, aur final size engineer site survey par batata hai.',
      },
      {
        question: 'Will a sail shade stop rain?',
        answer: 'Only a coated membrane with a proper slope keeps rain off. Open shade net gives shade and airflow but lets rain through.',
      },
      {
        question: 'Can a sail shade go over a pool deck?',
        answer: 'Yes, many pool decks use sails. Check the drainage, the chlorine and UV exposure of the fabric, and keep posts clear of the pool edge.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-bus-van-shelter',
    path: '/blog/bus-and-van-shelter-shades',
    label: 'Bus and Van Shelter Shades',
    title: 'Bus and Van Shelter Shades for Schools and Factories | MTE',
    description:
      'Bus and van shelter shades for schools and factories: length, boarding side, height clearance, drainage and lighting. Free survey, written quote.',
    eyebrow: 'Guide · Transport',
    h1: 'Bus and Van Shelter Shades for Schools and Factories: What to Plan',
    lead: 'A bus or van shelter is a covered bay where vehicles stop and passengers or staff board, load or wait out the sun and rain. Answer the length, height and boarding-side questions first, because they decide the frame and where the posts can stand. Then choose the roof and lighting so the bay stays dry, bright and safe at pick-up time.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-15', updated: '2026-12-15', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Length and boarding side',
        paras: [
          'Measure the longest vehicle you park, then add room for its doors to open and for people to walk around the back. Decide which side passengers board from, because posts on that side can block doors and steps. Many schools put the posts on the far side and keep the boarding side open.',
        ],
      },
      {
        kind: 'section',
        h2: 'Height clearance',
        paras: [
          'Measure the tallest vehicle including roof racks and roof-mounted air conditioning units, then add a safe margin. Check the lowest point of the roof beam, because a shelter that sits too low can catch a vehicle roof. Our engineer confirms the final height at the free site survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'Shade, rain and drainage',
        paras: [
          'PVC tensile fabric sheds rain and blocks much of the heat, and a sloped roof lets water run to a gutter. Keep the drip line away from the walkway so children do not stand under it, and place drains where vehicles will not pool water.',
        ],
      },
      {
        kind: 'section',
        h2: 'Lighting and safety at pick-up time',
        paras: [
          'Pick-up often happens at dusk or in the evening. Plan light fittings on the posts or along the roof edge, keep the walkway clear of posts so people can be seen, and mark the boarding zone clearly. Keep bins and carts out of the path.',
        ],
      },
      {
        kind: 'section',
        h2: 'Layout for factory vans',
        paras: [
          'For staff vans, plan one bay per vehicle with a turning space at one end of the row. A row of cantilever bays is often easier to drive under than one wide roof held up by many posts, because the front of each bay stays open.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/school-shade-structures-guide', 'School shade structures guide'],
          ['/blog/school-shades-islamabad-rawalpindi', 'School shades in Islamabad and Rawalpindi'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
        ],
      },
    ],
    faqs: [
      {
        question: 'How long should a school bus shelter be?',
        answer: 'Start from the longest vehicle you park, add room for doors and walking space, then add a margin for future growth. The exact length is fixed at the free site survey, when we measure the bays and access.',
      },
      {
        question: 'Bus ke shelter mein height kitni honi chahiye?',
        answer: 'Sab se unchi gaari ki height, roof rack samet, naap kar us mein safe margin shamil karein. Survey mein engineer height confirm karta hai taake gaari ki chhat shade se na takraye.',
      },
      {
        question: 'Do you give a quote for a factory van shelter?',
        answer: 'Yes. After a free site survey we give a written quotation for the length, height, roof and posts you choose. Cost depends on span and steel, so this guide gives no fixed price.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-nursery-shade',
    path: '/blog/nursery-plant-sales-shade',
    label: 'Nursery and Plant Sales Shade',
    title: 'Nursery and Plant Sales Shade: Shade Net vs PVC Guide | MTE',
    description:
      'Shade for nursery and plant sales areas: shade net vs PVC fabric, shade percentage, airflow, drainage and layout. Free survey, written quote.',
    eyebrow: 'Guide · Nursery',
    h1: 'Shade for Nursery and Plant Sales Areas: Shade Net or PVC?',
    lead: 'A nursery or plant sales area needs shade that cuts the harshest sun without trapping heat around young plants. Shade net and PVC fabric both work, but they behave differently in rain, wind and airflow. Most owners use net over the plant beds and fabric over the sales counters, and the mix depends on what you grow and how customers walk through the area.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-15', updated: '2026-12-15', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Shade net or PVC fabric?',
        paras: [
          'Shade net lets air and some water pass through, which suits seedling and plant beds. PVC tensile fabric blocks rain and gives a finished, weather-proof roof over counters, display tables and walkways. Many nurseries combine the two, with net over the beds and fabric over the customer area.',
        ],
      },
      {
        kind: 'section',
        h2: 'Shade percentage',
        paras: [
          'Shade nets are sold by shade percentage. Ask your supplier for the exact figure on the product sheet and match it to your plant list, because sun-loving plants need a lower figure than seedlings. Do not copy a percentage from one plant to another without checking it first.',
        ],
      },
      {
        kind: 'section',
        h2: 'Airflow and heat',
        paras: [
          'Open sides and a higher roof let hot air escape. Leave the sides partly open, and keep the lowest edge high enough that people and trolleys pass without touching it.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drainage and ground level',
        paras: [
          'Slope the roof so rain runs to a gutter and away from the beds and walkways. Check the ground level as well, so wet soil does not flood the sales area after heavy rain.',
        ],
      },
      {
        kind: 'section',
        h2: 'Layout for busy sales days',
        paras: [
          'Plan a clear walkway, a shaded counter for payment and a separate covered spot for loading. Covered display tables keep plants out of the midday sun, which helps them look better when customers visit.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/pvc-fabric-shades', 'PVC tensile fabric shades'],
          ['/tensile-structures', 'Tensile structures in Pakistan'],
          ['/blog/sail-shade-garden-lahore', 'Sail shade for a garden or lawn'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Is shade net or PVC better for a plant nursery?',
        answer: 'Both have a place. Shade net suits plant beds because air moves through it, while PVC tensile fabric suits covered sales areas where rain protection matters. Tell us your plant list at the survey and we will suggest the mix.',
      },
      {
        question: 'Nursery mein shade net aur PVC mein kya farq hai?',
        answer: 'Shade net hawa aur kuch had tak paani guzarne deta hai, is liye paudon ke beds par munasib hai. PVC fabric barish se bachata hai aur sales counter ke liye behtar hai. Dono ko mila kar bhi istemal kiya ja sakta hai.',
      },
      {
        question: 'Do you give a written quote for a nursery shade?',
        answer: 'Yes. After a free site survey we give a written quotation for the size, frame, roof and fabric you choose. Cost depends on span, height and steel, so no fixed price is given in this guide.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-hotel-parking',
    path: '/blog/hotel-guest-house-parking-shade',
    label: 'Hotel and Guest House Parking Shade',
    title: 'Hotel and Guest House Parking Shade: Layout Guide | MTE',
    description:
      'Parking shade for hotels and guest houses: a covered drop-off plus parking rows, bay sizes, turning space and drainage. Free survey, written quote.',
    eyebrow: 'Guide · Hospitality',
    h1: 'Hotel and Guest House Parking Shade: What to Plan',
    lead: 'A hotel or guest house usually needs two things from its shade: a covered drop-off where guests step out dry, and parking rows that protect cars all day. Plan the drop-off first, because it sets the width and height of the entrance canopy. Then add parking bays behind it, sized to your car mix and to the turning space your staff need.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-15', updated: '2026-12-15', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Drop-off canopy first',
        paras: [
          'The drop-off should be wide enough for a car to stop with its doors clear of posts, and high enough for the tallest car plus a margin. Keep posts out of the stopping point, and light the entrance so late arrivals are easy to see.',
        ],
      },
      {
        kind: 'section',
        h2: 'Parking rows and bays',
        paras: [
          'Measure your largest car and plan bay widths from it, then add room for doors to open. A row of posts down the centre is usually cheaper but blocks doors, while a cantilever row keeps the bays open. Our engineer checks both options at the survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'Turning space and staff access',
        paras: [
          'Leave a turning space at the end of each row and a clear lane for staff cars and delivery vans. Mark the lane clearly so parked cars do not block the drop-off.',
        ],
      },
      {
        kind: 'section',
        h2: 'Drainage and water',
        paras: [
          'Slope the roof so rain runs to a gutter, not onto the drop-off or the parked cars. Check where the downpipes discharge, because pooled water at the entrance is one of the first things guests notice.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric, lighting and yearly checks',
        paras: [
          'PVC tensile fabric is waterproof and keeps parked cars cooler than an open bay in summer. Plan light fittings on the posts or along the roof edge, and schedule a yearly check of fabric tension and fixings.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'],
          ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a hotel get a drop-off canopy and parking rows on one plan?',
        answer: 'Yes. We usually design the drop-off first, then add parking rows that connect to it, so the whole layout works as one plan. Every plan is confirmed at the free site survey.',
      },
      {
        question: 'Hotel ki parking shade ki warranty kitni hai?',
        answer: 'Structural warranty up to 15 saal tak hoti hai. Exact shartein written quotation mein likhi jati hain.',
      },
      {
        question: 'Do you give a written quote for a guest house shade?',
        answer: 'Yes. After a free site survey we give a written quotation for the size, frame and fabric you choose. No fixed price is given in this guide, because cost depends on span, height and steel.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-sloping-driveway-shade',
    path: '/blog/car-shade-sloping-driveway',
    label: 'Car Shade on a Sloping Driveway',
    title: 'Car Shade on a Sloping Driveway in Islamabad | MTE',
    description:
      'Car shade for a sloping driveway: column heights, footings, fabric fall and drainage. Measure the slope at the parking bay. Free survey, written quote.',
    eyebrow: 'Guide · Installation',
    h1: 'Car Shade on a Sloping Driveway: What to Plan',
    lead: 'A car shade on a sloping driveway needs posts cut to different heights so the roof still drains the right way. The engineer sets column heights, footing depth and fabric fall at a free site survey, after you measure the drop across the parking bay itself, because the car stands there and that is the spot the design must serve.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-16', updated: '2026-12-16', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Measure the slope where the car parks',
        paras: [
          'Measure the drop from the front to the back of the parking bay, and across its width. A bay that is level at the car door but sloped at the back needs a different plan from one that drops evenly along its length.',
        ],
      },
      {
        kind: 'section',
        h2: 'Column heights on a slope',
        paras: [
          'On a slope the posts are usually different heights, while the top frame stays level or follows a planned fall. The taller columns sit on the lower side. Column height is one of the first things we fix, because it changes the steel and the footings.',
        ],
      },
      {
        kind: 'section',
        h2: 'Footings and steps',
        paras: [
          'Footings must stay stable as the ground drops away. On steep ground a stepped footing may be needed, so no post rests on loose soil at its low side. The free site survey covers ground conditions before the design is confirmed.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric fall and drainage',
        paras: [
          'PVC tensile fabric has to shed water toward a gutter or a planned low corner, not let it collect in the middle. The fall comes from the frame, so the drainage side is chosen before the frame is fixed.',
        ],
      },
      {
        kind: 'section',
        h2: 'Where the water goes',
        paras: [
          'Check where the downpipe discharges on a sloped site. Water from a higher roof should not run across the parking bay, the gate or a neighbour’s entrance. Plan a clear drain path before the work starts.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'],
          ['/blog/tensile-shade-water-ponding-fix', 'Tensile shade water ponding fix'],
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a car shade be built on a sloping driveway?',
        answer:
          'Yes. The posts are sized and cut for the slope, and the frame is planned so the fabric drains. The exact design is confirmed at a free site survey.',
      },
      {
        question: 'Sloped driveway ke liye car shade ka survey zaroori hai?',
        answer:
          'Haan. Slope ka asal farq naap lene par hi pata chalta hai. Survey free hai, aur uske baad likhit quotation milta hai.',
      },
      {
        question: 'Do you give a written quote for a sloped site?',
        answer:
          'Yes. After the free survey we send a written quotation that covers column heights, footings and fabric. No fixed price is given in this guide, because cost depends on the site.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-tensile-water-ponding',
    path: '/blog/tensile-shade-water-ponding-fix',
    label: 'Tensile Shade Water Ponding',
    title: 'Tensile Shade Water Ponding: Causes and Fixes | MTE',
    description:
      'Tensile shade holding water after rain? Causes, quick checks, re-tensioning, drainage fixes and when a re-pattern is needed. Free survey, written quote.',
    eyebrow: 'Guide · Maintenance',
    h1: 'Tensile Shade Water Ponding: Causes and Fixes',
    lead: 'Water that stays on a tensile shade usually means the fabric has lost tension or the surface has no fall toward a drain. Check the low spots and edges first, then decide whether the fix is re-tensioning, a small change in slope, or a new panel pattern, and a quick walk after rain shows which one you need before any work is quoted.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-16', updated: '2026-12-16', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why fabric holds water',
        paras: [
          'Tensile fabric is curved so that water runs off it. A sagging area acts like a bowl, and water collects there. Pooling usually starts where tension is lost, or where an edge, seam or fixing point has moved.',
        ],
      },
      {
        kind: 'section',
        h2: 'Quick checks after rain',
        paras: [
          'Walk the shade after the next rain and mark every dip with chalk. Check whether the fabric edge is pulled tight along the frame, and whether the gutter and downpipe are blocked. Note whether water drains to one corner or stays in the middle.',
        ],
      },
      {
        kind: 'section',
        h2: 'Re-tensioning',
        paras: [
          'If the fabric has stretched or the edge cables are slack, re-tensioning can restore the curve. This is a job for the installer, who adjusts the tension evenly so no corner is overloaded.',
        ],
      },
      {
        kind: 'section',
        h2: 'Adding a slope or a drain point',
        paras: [
          'If one bay is flat, a small change in column height or a drain point at the low side can move water away. The engineer checks any such change against the frame before work starts, so the rest of the shade is not weakened.',
        ],
      },
      {
        kind: 'section',
        h2: 'When the pattern needs changing',
        paras: [
          'If water keeps collecting in the same place after re-tensioning, the panel layout may not suit that roof. In that case a re-pattern or a new panel is the honest fix, and we explain it at the survey.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/car-shade-flapping-fix', 'Car shade flapping in wind'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
          ['/pvc-fabric-shades', 'PVC tensile fabric shades'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does my tensile shade hold water after rain?',
        answer:
          'Usually the fabric has lost tension or the surface has no fall toward a drain, so water sits in the low spots.',
      },
      {
        question: 'Pani jama ho to kya fabric badalna zaroori hai?',
        answer:
          'Zaroori nahi. Pehle tension aur drainage check hote hain. Agar masla ek hi jagah par bar bar aaye, to pattern ya panel badalne ka faisla free survey ke baad hota hai.',
      },
      {
        question: 'Can you fix water ponding without rebuilding the whole shade?',
        answer:
          'Often yes. Re-tensioning, a drain point or a small column change can fix many cases. The survey shows which fix suits your shade, and the written quotation lists it.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-car-shade-flapping',
    path: '/blog/car-shade-flapping-fix',
    label: 'Car Shade Flapping in Wind',
    title: 'Car Shade Flapping in Wind: Causes and Fixes | MTE',
    description:
      'Car shade flapping or booming in wind? Loose edges, cables and fixings, worn corners and pre-monsoon checks. Free site survey and written quotation.',
    eyebrow: 'Guide · Maintenance',
    h1: 'Car Shade Flapping in Wind: Causes and Fixes',
    lead: 'A car shade that flaps or booms in wind usually has loose tension, a worn edge or a moved fixing. Check the edges and cables first, because a small tension fault makes far more noise than the wind itself, and do it before pre-monsoon storms start, since re-tensioning and checking fixings solve most cases and new fabric is usually not the first step.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-16', updated: '2026-12-16', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Why the fabric flaps',
        paras: [
          'A loose panel moves freely, so each gust lifts it and drops it again. That movement is what you hear as flapping or a booming sound, and it is strongest on open sites with no wall nearby.',
        ],
      },
      {
        kind: 'section',
        h2: 'Check the edges and cables',
        paras: [
          'Walk around the shade and look at the edge cables and edge ties. A loose edge cable, a slack corner or a point where the fabric rubs on the frame are the most common sources of noise.',
        ],
      },
      {
        kind: 'section',
        h2: 'Worn corners and fixings',
        paras: [
          'Corners take the most load. Look for stretched holes, worn fabric around fixing points, and bolts or clamps that have backed off. Tighten what is loose, and report anything torn to the installer.',
        ],
      },
      {
        kind: 'section',
        h2: 'Gusts and pre-monsoon storms',
        paras: [
          'Sudden gusts and pre-monsoon storms test a shade hard. Check it before the first big storms of the season, and again after any strong wind that moved it.',
        ],
      },
      {
        kind: 'section',
        h2: 'When to call the installer',
        paras: [
          'If re-tensioning does not stop the noise, or a corner has torn, ask for a site check. The free site survey covers the repair, and we give a written quotation for any work before it starts.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [
          ['/blog/tensile-shade-water-ponding-fix', 'Tensile shade water ponding fix'],
          ['/blog/tensile-shade-maintenance-guide', 'Tensile shade maintenance guide'],
          ['/contact', 'Free site survey'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is my car shade making a loud noise in wind?',
        answer:
          'Most often a loose panel or edge cable lets the fabric move each time a gust passes.',
      },
      {
        question: 'Hawa mein shade ki awaaz kaise band karein?',
        answer:
          'Pehle edges, cables aur fixings check karein. Aksar masla tension theek karne se hal ho jata hai. Agar awaaz jaari rahe, to free survey karwayein.',
      },
      {
        question: 'Is a flapping shade a safety risk?',
        answer:
          'A shade that moves a lot can loosen its fixings over time, so do not ignore it. Ask for a site check and a written quotation for any repair.',
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    key: 'blog-car-shade-installation-process',
    path: '/blog/car-shade-installation-process',
    label: 'Car Shade Installation Process',
    title: 'Car Shade Installation Process: Step by Step | MTE',
    description: 'How a car parking shade is installed: free site survey, approved drawing, footing cure, workshop fabrication and fixing. What the owner must arrange.',
    eyebrow: 'Guide · Installation',
    h1: 'Car Shade Installation Process: Step by Step',
    lead: 'A car parking shade is installed in a fixed order: site survey, approved drawing, footings, workshop fabrication, then fabric fixing and handover. Each step depends on the one before, so nothing is cast or cut until the survey and drawing are agreed in writing. Your part is mostly to clear the site, confirm gate and society rules, and keep cars out of the work area on fixing days.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-17', updated: '2026-12-17', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Step 1: Free site survey',
        paras: ['The engineer visits the site and measures the bay width, the bay depth and the clear height under the roof. The survey also notes where the drain or lawn is, where the gate swings and where posts can stand without blocking a door or footpath. It ends with a written quotation, so the plan is on paper before any work starts.'],
      },
      {
        kind: 'section',
        h2: 'Step 2: Approved drawing before fabrication',
        paras: ['The drawing shows column positions, roof height, the slope of the fabric and the drain side. Check it against the rules of your society or housing scheme, and keep the approved copy with the quotation. A change on paper costs far less than a change after fabrication.'],
      },
      {
        kind: 'section',
        h2: 'Step 3: Footings and concrete cure',
        paras: ['Column footings are dug to the drawing depth and filled with concrete. The concrete needs time to cure before steel is fixed to it, and the shade is not loaded until that is done. Weather changes the cure time, so the installer confirms it on your site rather than by a fixed calendar.'],
      },
      {
        kind: 'section',
        h2: 'Step 4: Workshop fabrication',
        paras: ['The steel frame is cut and joined in our workshop to the drawing, so most of the cutting happens away from your gate and parking area. Fabric panels are cut to the measured sizes, so the edges and tension are right when they reach site.'],
      },
      {
        kind: 'section',
        h2: 'Step 5: Fixing, tensioning and handover',
        paras: ['The frame is set on the footings, and the fabric is fixed to the edge cables and tensioned so the roof keeps its slope. Tension is checked again after the first days, because new fabric settles. Edges and fixings are tightened and checked before handover.'],
      },
      {
        kind: 'section',
        h2: 'What the owner arranges',
        paras: ['Clear the parking bay and the access path on fixing day. Have the gate, society and approval papers ready before fabrication starts. Show where water should go, and mark any underground pipes or cables. Keep people and cars out of the work area while steel is lifted and fabric is fixed.'],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [['/car-parking-shades', 'Car parking shades'], ['/blog/monsoon-shade-checklist', 'Pre-monsoon shade checklist'], ['/contact', 'Free site survey']],
      },
    ],
    faqs: [
      { question: 'How long does a car parking shade installation take?', answer: 'The time depends on the size, the site and how long the footings take to cure, so the written quotation gives the plan for your site. We do not give a fixed number of days before the survey.' },
      { question: 'Installation se pehle owner ko kya tayyar karna hota hai?', answer: 'Pehle site clear karein, gate aur society ke papers ready rakhein, aur batayein ke pani kahan jana chahiye. Survey mein engineer sab kuch confirm karta hai aur likhit quotation deta hai.' },
      { question: 'Can I park the car during installation?', answer: 'Not in the work area. Keep cars out while the footings cure and while steel and fabric are being fixed, and agree a temporary parking spot with the installer.' },
    ],
  },
  {
    key: 'blog-removable-car-shade-rented-house',
    path: '/blog/removable-car-shade-rented-house',
    label: 'Removable Car Shade for a Rented House',
    title: 'Removable Car Shade for a Rented House | MTE',
    description: 'Renting a house and want a car shade you can take down? Bolted base plates, wall brackets, what can be moved and why landlord permission matters.',
    eyebrow: 'Guide · Rented homes',
    h1: 'Removable Car Shade for a Rented House',
    lead: 'Some car shade designs are bolted to a pad or wall instead of set in concrete footings, so they can be taken down when you move. Before you choose one, get the landlord written permission, because even a bolted shade leaves holes in walls and paving. The sections below cover what can be moved, what usually stays and what to ask the installer for.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-17', updated: '2026-12-17', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Bolted base plates instead of footings',
        paras: ['Instead of concrete footings, some designs sit each post on a steel base plate bolted to a firm, level concrete pad or paving slab. This avoids digging, but the pad must be strong and level, and the engineer checks it at the free site survey.'],
      },
      {
        kind: 'section',
        h2: 'Wall brackets and what they leave behind',
        paras: ['A bracket fixed to a wall carries load into the wall, which can work well on a sound brick or concrete wall. It also leaves anchor holes, so ask the installer which wall type your house has. A weak plaster or thin brick wall may need a different layout.'],
      },
      {
        kind: 'section',
        h2: 'What can be moved and what stays',
        paras: ['The steel frame and fabric panels of a bolted design can usually be unbolted and moved to another house. Base plates, brackets and anchors usually stay, and the holes they leave need filling. Ask the quotation to list which parts are reusable before you commit.'],
      },
      {
        kind: 'section',
        h2: 'Landlord permission in writing',
        paras: ['Get the landlord written consent for the fixings, the position on the plot and removal when your tenancy ends. A short letter with a simple sketch of the shade avoids a dispute when you move out.'],
      },
      {
        kind: 'section',
        h2: 'Slope and drainage still matter',
        paras: ['A removable shade still needs a clear slope to a drain or lawn, and tight edges. Loose fabric flaps in wind and holds water, so the same checks apply as for a fixed shade.'],
      },
      {
        kind: 'section',
        h2: 'Before you choose',
        paras: ['Measure the parking bay, check the paving or wall, and get the landlord position in writing. Then ask for a written quotation that lists the fixings, the removal steps and the holes to be filled.'],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [['/car-parking-shades', 'Car parking shades'], ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'], ['/blog/tensile-shade-water-ponding-fix', 'Tensile shade water ponding fix'], ['/contact', 'Free site survey']],
      },
    ],
    faqs: [
      { question: 'Can a car shade be removed when I move house?', answer: 'Some bolted designs can be unbolted and moved. Base plates or brackets often stay behind, and the holes need filling. Confirm what can be reused in the written quotation.' },
      { question: 'Kiraye ke ghar mein car shade lagwa sakte hain?', answer: 'Haan, lekin pehle makaan malik ki likhit ijazat lein. Fixings, position aur ghar khali karte waqt hatane ka plan likhwa lein, taake baad mein jhagra na ho.' },
      { question: 'Does a bolted shade need a foundation?', answer: 'It needs a firm, level base rather than deep footings. The engineer confirms the surface and the load at the free site survey, and the quotation states what the base must be.' },
    ],
  },
  {
    key: 'blog-ev-charging-parking-shade',
    path: '/blog/ev-charging-parking-shade',
    label: 'EV Charging Under a Parking Shade',
    title: 'EV Charging Under a Parking Shade: Layout Tips | MTE',
    description: 'Planning an EV charger under a car parking shade? Charger position, cable routing, bay layout and drainage. Electrical work by a licensed electrician.',
    eyebrow: 'Guide · EV parking',
    h1: 'EV Charging Under a Parking Shade: Layout Tips',
    lead: 'A parking shade can cover an EV charging point, but the charger, its cable and the bay layout must be planned before the steel goes in. Position the charger on a column clear of the car door, keep the cable route short and dry, and let a licensed electrician do the electrical connection. The shade team plans the structure, and the free survey confirms each position.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-17', updated: '2026-12-17', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Where the charger sits',
        paras: ['A wall-mounted charger is usually fixed to a column or a wall at a height that suits the car charging port. Mark its position during the survey, so it does not sit where a car door opens or where a car has to stop.'],
      },
      {
        kind: 'section',
        h2: 'Cable routing',
        paras: ['Run the cable in conduit from the meter or distribution board to the charger, and keep the route out of the drive where cars and water pass. A protected, dry route lasts longer than a loose cable under the fabric.'],
      },
      {
        kind: 'section',
        h2: 'Bay width and turning space',
        paras: ['Leave enough width for the car door, and for the charging cable to reach the port without strain. Check the turning path and the clearance to each column before the posts are fixed.'],
      },
      {
        kind: 'section',
        h2: 'Keep the charger away from water',
        paras: ['Keep the charger and its box clear of the drip line and the drain side. Water that runs off the fabric should go to a drain or lawn, never onto the charger or its cable entry.'],
      },
      {
        kind: 'section',
        h2: 'Electrical work and approvals',
        paras: ['The circuit, earthing and breaker are electrical work and need a licensed electrician. Follow the charger manual for mounting height and clearances. The shade work covers the steel and fabric, not the electrical connection.'],
      },
      {
        kind: 'section',
        h2: 'What to ask for in the quotation',
        paras: ['Ask the quotation to show the charger column, the conduit route and the clearance to each bay. Ask who does the electrical connection, so no step is missed between the two trades.'],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [['/car-parking-shades', 'Car parking shades'], ['/cantilever-car-parking-shades', 'Cantilever car parking shades'], ['/blog/car-shade-installation-process', 'Car shade installation process'], ['/contact', 'Free site survey']],
      },
    ],
    faqs: [
      { question: 'Can a parking shade cover an EV charger?', answer: 'Yes. The shade protects the car and the charger from sun and rain, provided the charger position, cable route and drainage are planned before fabrication.' },
      { question: 'EV charger ka cable kahan se guzarna chahiye?', answer: 'Cable conduit mein, meter ya distribution board se charger tak, chhota aur khushk raasta chunein. Bijli ka kaam licensed electrician hi kare.' },
      { question: 'Who installs the charger?', answer: 'A licensed electrician installs and connects the charger. The shade team plans the column and the bay layout, and the free site survey confirms the position.' },
    ],
  },
  {
    key: 'blog-house-entrance-gate-canopy',
    path: '/blog/house-entrance-gate-canopy',
    label: 'Tensile Canopy for a House Entrance Gate',
    title: 'Tensile Canopy for a House Entrance Gate: Clearance | MTE',
    description: 'Planning a tensile canopy over a house entrance gate? Gate swing, vehicle clearance, post position, drainage and matching porch. Checked at a free site survey.',
    eyebrow: 'Guide · Entrance canopy',
    h1: 'Tensile Canopy for a House Entrance Gate',
    lead: 'Yes, a tensile canopy can sit over a house entrance gate, but the gate swing, the height of the tallest vehicle and the walking path must be measured first. The posts must stand clear of the gate and the drive, and the fabric must drain away from the entrance. The free site survey confirms all three before any steel is cut, and the canopy line can match the front porch.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-18', updated: '2026-12-18', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Measure the gate swing first',
        paras: ['Note how far the gate swings in and out, and where the hinge and latch sit. The canopy posts must stay outside that arc, so the gate opens fully without hitting a column or the fabric edge.'],
      },
      {
        kind: 'section',
        h2: 'Height for cars and people',
        paras: ['Measure the tallest vehicle that uses the gate, including any roof rack, and add clearance above it. People walking in need headroom too, so the lowest edge of the canopy should suit both.'],
      },
      {
        kind: 'section',
        h2: 'Where the posts can stand',
        paras: ['Posts usually sit beside the gate piers or along the wall line, not in the middle of the drive. The survey checks for pipes, drains and the boundary wall before any footing is marked.'],
      },
      {
        kind: 'section',
        h2: 'Drainage away from the entrance',
        paras: ['Fabric sheds water toward its lowest edge. Set the slope so rain runs to the lawn or the drain side, not onto the gate track, the doorbell or the steps.'],
      },
      {
        kind: 'section',
        h2: 'Matching the porch',
        paras: ['If the house already has a porch or a car porch shade, a matching frame line and fabric colour make the entrance look like one design. Ask for both to be drawn together in the quotation.'],
      },
      {
        kind: 'section',
        h2: 'What to ask for in the quotation',
        paras: ['Ask the quotation to show the gate width, the canopy height, the post positions and the drainage side. Ask also who handles any wall or gate work that a fixing point needs, so no step is missed.'],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [['/car-porch-shades', 'Car porch shades'], ['/car-parking-shades', 'Car parking shades'], ['/blog/car-shade-installation-process', 'Car shade installation process'], ['/contact', 'Free site survey']],
      },
    ],
    faqs: [
      { question: 'Can a tensile canopy go over a gate?', answer: 'Yes. It is planned after the gate swing, the height of the tallest vehicle and the walking path are measured. The free site survey confirms the layout before fabrication.' },
      { question: 'Gate par canopy lagane ke liye kya dekha jata hai?', answer: 'Gate ka swing, sabse uncha gaari ki height, posts ki jagah aur paani ka rukh dekha jata hai. Ye sab survey mein check hote hain, phir quotation mein likha jata hai.' },
      { question: 'Who decides the post position?', answer: 'The post position is agreed at the site survey. Our engineer checks the gate, the drive and the ground, then shows the post positions in the written quotation.' },
    ],
  },
  {
    key: 'blog-cattle-mandi-shade-guide',
    path: '/blog/cattle-mandi-shade-guide',
    label: 'Shade for a Cattle Mandi or Livestock Area',
    title: 'Shade for a Cattle Mandi: Open Sides and Ventilation | MTE',
    description: 'Shade for a cattle mandi or livestock area: open sides for airflow, roof height for animals and trucks, drainage and cleaning. Planned at a free site survey.',
    eyebrow: 'Guide · Livestock shade',
    h1: 'Shade for a Cattle Mandi or Livestock Area',
    lead: 'Yes, a tensile shade can cover a cattle mandi or livestock area, but it has to stay open on the sides so air moves and animals are not closed in. The roof must sit high enough for the animals and the vehicles that enter, and the floor drain must be planned before the posts are fixed. The free survey settles each point on your site.',
    ogImage: '/images/detail.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-18', updated: '2026-12-18', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Keep the sides open',
        paras: ['Open sides let hot air leave and stop animals from crowding into a closed corner. Any side walls are a separate decision, made at the survey based on how the area is used.'],
      },
      {
        kind: 'section',
        h2: 'Roof height for animals and trucks',
        paras: ['Set the lowest edge of the fabric above the tallest animal and above any truck or trailer that enters. Measure the entry height with the vehicles that really use the gate during the survey.'],
      },
      {
        kind: 'section',
        h2: 'Fabric and heat',
        paras: ['PVC fabric is waterproof and reflects much of the sun heat, which suits a shade over open pens. Ask for the fabric grade and the seam type in the quotation, because the fabric must handle dust and regular washing.'],
      },
      {
        kind: 'section',
        h2: 'Cleaning and drainage',
        paras: ['Wash water and dung must run to a drain away from the pens. Plan the floor slope and the drain before the steel is set, because a floor that holds water is hard to fix later.'],
      },
      {
        kind: 'section',
        h2: 'Post positions that do not block the pens',
        paras: ['Posts placed between pens cut the usable space. Mark the post positions against the pen layout at the survey, so the posts fall on the walls or along the aisle edge.'],
      },
      {
        kind: 'section',
        h2: 'What to ask for in the quotation',
        paras: ['Ask for the roof height, the post spacing, the drain side and the fabric grade in writing. These four points decide how the area works over the years.'],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [['/industrial-sheds', 'Industrial sheds'], ['/blog/godown-shed-rawalpindi', 'Godown shed in Rawalpindi and Islamabad'], ['/blog/factory-shed-design-lahore', 'Factory shed design in Lahore'], ['/contact', 'Free site survey']],
      },
    ],
    faqs: [
      { question: 'Can a tensile shade cover a livestock area?', answer: 'Yes, with open sides and a roof high enough for the animals and vehicles. The survey confirms the height, the drainage and the post positions.' },
      { question: 'Mandi ke shed mein fabric kaisa hona chahiye?', answer: 'Fabric waterproof aur heat proof PVC ho, aur seams achi tarah welded hon. Quotation mein fabric grade likha ho, taake saaf karne ke baad bhi chhat theek rahe.' },
      { question: 'Is the shade open on all sides?', answer: 'It can be. The sides are left open for airflow, and any side walls are decided at the survey, based on the use of the area.' },
    ],
  },
  {
    key: 'blog-factory-loading-bay-canopy',
    path: '/blog/factory-loading-bay-canopy',
    label: 'Factory Loading Bay Canopy',
    title: 'Factory Loading Bay Canopy: Truck Heights and Rain | MTE',
    description: 'Factory loading bay canopy: truck heights, dock levellers, turning path and rain cover for goods and drivers. Planned at a free site survey.',
    eyebrow: 'Guide · Loading bay',
    h1: 'Factory Loading Bay Canopy: Truck Heights and Rain Protection',
    lead: 'A loading bay canopy keeps rain off trucks, goods and loaders while a vehicle is backed in. It has to clear the tallest truck and its load, leave room for the dock leveller and the turning path, and drain water away from the bay. The site survey measures these points before the steel is fixed.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-18', updated: '2026-12-18', readMins: 5 },
    blocks: [
      {
        kind: 'section',
        h2: 'Truck height and load',
        paras: ['Measure the tallest truck that backs in, including its loaded height and any cover. Add clearance above that height, so the canopy edge does not strike the load while the truck is parked.'],
      },
      {
        kind: 'section',
        h2: 'Dock levellers and the bay floor',
        paras: ['A dock leveller sits in the bay floor and must stay clear of the canopy posts. Mark the leveller position and the bay edge during the survey, so the posts fall outside the truck path.'],
      },
      {
        kind: 'section',
        h2: 'Turning path and post placement',
        paras: ['Trucks need a straight path when they back in. Posts placed along the bay edge keep that path open, while posts in the middle of the bay block it.'],
      },
      {
        kind: 'section',
        h2: 'Rain and drainage',
        paras: ['Water from the canopy should run to the yard drain, not onto the bay floor or the dock door. Set the fabric slope toward the drain side.'],
      },
      {
        kind: 'section',
        h2: 'Fabric and frame',
        paras: ['PVC fabric keeps the bay dry and cool in sun and rain. Ask for the frame coating and the seam type in the quotation, because a loading bay sees heavier daily use than a car shade.'],
      },
      {
        kind: 'section',
        h2: 'What to ask for in the quotation',
        paras: ['Ask the quotation to show the canopy height, the post positions, the bay width and the drain side. Ask who handles the dock leveller and any floor work, so no step is missed between trades.'],
      },
      {
        kind: 'links',
        h2: 'Related',
        links: [['/industrial-sheds', 'Industrial sheds'], ['/blog/factory-shed-design-lahore', 'Factory shed design in Lahore'], ['/blog/extend-existing-factory-shed', 'How to extend an existing factory shed'], ['/contact', 'Free site survey']],
      },
    ],
    faqs: [
      { question: 'Can a tensile canopy go over a factory loading bay?', answer: 'Yes. It is planned around the tallest truck, the dock leveller and the turning path, and the free site survey confirms each point.' },
      { question: 'Factory ke loading bay ki chhat ki height kaise tay hoti hai?', answer: 'Sabse uncha truck aur us ka load mapa jata hai, phir upar clearance di jati hai. Dock leveller aur turning path ke baad hi height final hoti hai.' },
      { question: 'Does the canopy keep rain off the truck?', answer: 'It covers the bay, so goods and loaders stay dry during loading. Water is drained away from the bay, and the exact slope is set at the survey.' },
    ],
  },
  {
    key: 'blog-shopfront-tensile-canopy',
    path: '/blog/shopfront-tensile-canopy',
    label: 'Tensile Canopy for a Shopfront',
    title: 'Shopfront Tensile Canopy Lahore: Signage and Drainage | MTE',
    description: 'Planning a tensile canopy for a shop front in Lahore? Check signage clearance, drainage onto the pavement, plaza rules and fabric choice at a free site survey.',
    eyebrow: 'Guide · Shopfront canopy',
    h1: 'Tensile Canopy for a Shopfront in Lahore',
    lead: 'A tensile canopy over a shopfront gives customers shade and rain cover at the entrance, and it can be sized for a plaza or a main-road frontage. The canopy height, signage clearance, drainage direction and any plaza or market rules must be checked on site before the frame is fixed. The free site survey measures the frontage, the pavement and the sign position, and the written quotation then shows the layout.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-19', updated: '2026-12-19', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Frontage aur signage ki jagah', paras: ['Measure the frontage width and the fascia height first. A signboard needs clear space above the canopy edge, so the fabric does not hide the shop name or the light box.'] },
      { kind: 'section', h2: 'Clearance over the pavement', paras: ['Customers and trolleys walk under the lower edge, so set a height that gives comfortable headroom. Posts on the pavement must leave a clear walking width, and the survey checks utility lines and drains before any footing is marked.'] },
      { kind: 'section', h2: 'Drainage onto the footpath', paras: ['Fabric sheds water toward its lowest edge. Set the slope so rain runs to the gutter or the roadside drain, not onto the entrance step, the shop sign or the neighbouring frontage.'] },
      { kind: 'section', h2: 'Plaza aur market ke qawaid', paras: ['Some plazas and markets limit fixings, colours and projection beyond the shop line. Ask the building owner or the plaza office before the design is final, and bring the approved layout to the survey.'] },
      { kind: 'section', h2: 'Fabric aur frame ka chunao', paras: ['International grade PVC fabric is waterproof and heat proof, so it suits a shopfront that faces direct sun and rain. The steel frame is sized for the span and wind load, and the written quotation lists the fabric and frame used.'] },
      { kind: 'section', h2: 'What to ask for in the quotation', paras: ['Ask the quotation to show the frontage width, the canopy height, the post positions, the drainage side and the sign clearance. A clear drawing avoids changes after installation.'] },
      { kind: 'links', h2: 'Related', links: [['/tensile-structures-lahore', 'Tensile structures in Lahore'], ['/pvc-fabric-shades', 'PVC fabric shades'], ['/blog/house-entrance-gate-canopy', 'Tensile canopy for a house entrance gate'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'Can a tensile canopy go over a shop front?', answer: 'Yes. It is planned after the frontage width, the sign position, the pavement width and the drainage side are measured. The free site survey confirms the layout before the written quotation.' },
      { question: 'Shop ke saamne canopy lagane se pehle kya dekha jata hai?', answer: 'Frontage ki chaurai, sign ki jagah, footpath par chalne ki jagah aur paani ka rukh dekha jata hai. Plaza ke qawaid bhi check hote hain, phir written quotation diya jata hai.' },
      { question: 'Do plaza rules affect a shopfront canopy?', answer: 'They can. Fixings, colours and projection beyond the shop line are often limited, so ask the building owner or plaza office first and bring their rules to the free site survey.' },
    ],
  },
  {
    key: 'blog-factory-shed-cooling-ventilation',
    path: '/blog/factory-shed-cooling-ventilation',
    label: 'Factory Shed Cooling and Ventilation',
    title: 'Factory Shed Cooling and Ventilation Options | MTE',
    description: 'Hot factory shed in summer? Compare ridge vents, turbo ventilators, insulated panels and roof colour, and plan the airflow at a free site survey.',
    eyebrow: 'Guide · Factory shed cooling',
    h1: 'Factory Shed Cooling and Ventilation in Punjab',
    lead: 'A factory shed gets hot mainly because heat from the roof collects under the sheets and has no way out. Ridge vents, turbo ventilators, insulated panels and a light roof colour each lower that heat, and the right mix depends on the shed size, its height and the work done inside.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-19', updated: '2026-12-19', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Garmi ka raasta samjhein', paras: ['Hot air rises, so it needs an exit at the top of the shed. A closed roof with no outlet traps heat under the sheets, and the people working below feel it most at midday.'] },
      { kind: 'section', h2: 'Ridge vents aur turbo ventilators', paras: ['Ridge vents run along the top of the roof and let warm air leave while cooler air enters from low openings. Turbo ventilators are round roof units that turn with the wind and draw air out, and they work best with openings low on the walls.'] },
      { kind: 'section', h2: 'Insulated panels ya roof lining', paras: ['An insulated roof panel slows the heat that reaches the work area below. It costs more at the start, so compare it with ventilation first when the shed is already open on its sides.'] },
      { kind: 'section', h2: 'Roof colour aur shade', paras: ['A light roof colour reflects more sun than a dark one. Shade above the roof, with a gap between the shade and the sheets, cuts the heat load further where the sun hits hardest.'] },
      { kind: 'section', h2: 'Airflow ke liye openings', paras: ['Air needs an inlet as well as an outlet. Keep wall openings at a low level and clear of stored goods, so air moves across the floor instead of stalling.'] },
      { kind: 'section', h2: 'Survey mein kya check hota hai', paras: ['The survey notes the shed size, height, orientation, the work inside and the existing openings. The written quotation then shows which cooling options are included, so the choice is clear before installation.'] },
      { kind: 'links', h2: 'Related', links: [['/industrial-sheds-lahore', 'Industrial sheds in Lahore'], ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad'], ['/blog/factory-loading-bay-canopy', 'Factory loading bay canopy'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'How do you cool a factory shed in Pakistan?', answer: 'Start with the exit: ridge vents or turbo ventilators at the top, plus low wall openings for incoming air. Add roof insulation or shade if heat still builds up after that.' },
      { question: 'Factory mein garmi kam karne ke liye sab se pehle kya karein?', answer: 'Hawa ka raasta banayein: chhat ke upar nikasi (ridge vent ya turbo ventilator) aur neechay ki deewar par khuli jagah. Phir chhat ki rangat aur shade ka faisla karein.' },
      { question: 'Is a light roof colour enough on its own?', answer: 'It helps, because a light colour reflects more sun, but it does not replace ventilation. For a hot shed, use colour together with an exit for hot air.' },
    ],
  },
  {
    key: 'blog-overhead-crane-shed-design',
    path: '/blog/overhead-crane-shed-design',
    label: 'Shed with Overhead Crane',
    title: 'Shed with Overhead Crane: What to Tell the Engineer | MTE',
    description: 'Planning a shed with an overhead crane? Note the crane capacity, span, runway beams, bracket columns and hook height before the design starts.',
    eyebrow: 'Guide · Crane shed',
    h1: 'Shed with Overhead Crane: What to Tell the Engineer',
    lead: 'A shed with an overhead crane needs a structural design, and the crane capacity, its span and the hook height set the size of the beams, columns and footings. Give these numbers to the structural engineer before the layout is fixed, because changing them later costs more than getting them right at the start.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-19', updated: '2026-12-19', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Crane capacity aur span', paras: ['Tell the engineer the maximum lifting load and the crane span, which is the distance the bridge crosses. These two numbers decide the size of the runway beams and the main columns.'] },
      { kind: 'section', h2: 'Runway beams aur bracket columns', paras: ['The runway beams carry the crane rails, so they sit on columns or brackets that can take side and vertical loads. Bracket columns are fixed to the main frame, and their position follows the crane path.'] },
      { kind: 'section', h2: 'Hook height', paras: ['Hook height is the distance from the floor to the lowest point of the hook at its highest lift. It sets the eaves height, so mention the tallest load and any stacking on the floor.'] },
      { kind: 'section', h2: 'Roof aur hawa ka dabao', paras: ['A crane shed still needs a roof that handles wind and rain. Open sides and tall walls change the wind load, so the roof and the column design are checked together.'] },
      { kind: 'section', h2: 'Foundation aur floor', paras: ['Crane columns carry concentrated loads, so footings and the floor slab are designed for them. Share the soil details or existing slab information with the engineer early.'] },
      { kind: 'section', h2: 'Engineer ko kya batayein', paras: ['Give the engineer the crane capacity, span, hook height, how often it lifts, and the shed width and length. A written brief leads to a clearer design and a clearer quotation.'] },
      { kind: 'links', h2: 'Related', links: [['/industrial-sheds-lahore', 'Industrial sheds in Lahore'], ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad'], ['/engineering', 'Engineering'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'What does the engineer need to design a crane shed?', answer: 'The crane capacity, span, hook height, how often it lifts, the shed size and any soil or slab details. These set the beams, columns and footings.' },
      { question: 'Crane shed ke liye kaun si maloomat deni chahiye?', answer: 'Crane ki capacity, span, hook height, shed ki lambai aur chaurai, aur mitti ya slab ki maloomat. Ye sab engineer ko design shuru hone se pehle dein.' },
      { question: 'Is a crane shed the same as a tensile shade?', answer: 'No. A crane shed is a structural building with beams for the crane, so it needs a full structural design. A tensile shade is a fabric roof on a steel frame and suits covered parking or open areas.' },
    ],
  },
  {
    key: 'blog-cricket-net-shade-guide',
    path: '/blog/cricket-net-shade-guide',
    label: 'Cricket Net Shade',
    title: 'Cricket Net Shade: Net or Fabric Roof | MTE',
    description: 'Planning shade for cricket nets or a sports academy? Compare shade net and PVC fabric roofs, check roof height, airflow and drainage before the site survey.',
    eyebrow: 'Guide · Sports shade',
    h1: 'Cricket Net Shade: Net or Fabric Roof',
    lead: 'A cricket net shade is an open-sided roof over the practice lanes, and the main choice is between a shade net, which lets air and light through, and a PVC fabric roof, which keeps out rain and direct sun. Choose by use: a net suits open practice where airflow matters most, while a fabric roof suits areas that must stay dry in rain and heat. The roof height, net length and side openings are measured at the free site survey and confirmed in a written quotation.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-20', updated: '2026-12-20', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Net ya PVC fabric: kya chunein', paras: ['Shade net sunlight aur hawa ko kuch had tak guzarne deta hai, isliye open practice ke liye ye behtar hota hai. PVC fabric roof barish aur tez dhoop se bachata hai, isliye jahan ground hamesha sukha rehna ho wahan ye zyada munasib hai.'] },
      { kind: 'section', h2: 'Roof ki height aur clearance', paras: ['Roof ki height batsman, bowler aur ball ki unchai ke hisaab se socha jata hai. Sides aur ends par kaafi clearance rakhi jati hai taake hawa guzar sake aur players ki safety bani rahe.'] },
      { kind: 'section', h2: 'Lambai aur lanes', paras: ['Nets ki lambai pitch ki jagah ke hisaab se rakhi jati hai. Har lane ki chaurai aur lanes ki tadad site par naap kar layout tay karein.'] },
      { kind: 'section', h2: 'Drainage aur zameen', paras: ['Fabric roof par pani ka rukh aur edges ki drainage zaroori hai. Zameen par pani khara na ho, is ke liye slope aur drain ka plan survey mein dekha jata hai.'] },
      { kind: 'section', h2: 'Maintenance', paras: ['Net ya fabric ko waqt waqt par dhoyein, bolts aur tension check karein, aur koi damage ho to jaldi repair karayein.'] },
      { kind: 'links', h2: 'Related', links: [['/tensile-structures', 'Tensile structures'], ['/pvc-fabric-shades', 'PVC fabric shades'], ['/blog/tensile-shade-water-ponding-fix', 'Tensile shade water ponding fix'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'Cricket nets ke liye shade net ya PVC fabric mein kya behtar hai?', answer: 'Open practice ke liye shade net hawa deta hai, jabke barish aur tez dhoop se bachne ke liye PVC fabric roof behtar hai. Survey mein use ke hisaab se tay hota hai.' },
      { question: 'What roof height is needed for a cricket net shade?', answer: 'The height depends on the ball, the batting and bowling space, and the air clearance you need. It is confirmed with measurements at the free site survey.' },
      { question: 'Does a fabric roof on a cricket net need a structural design?', answer: 'Yes. A fabric roof on a steel frame is designed for wind and rain loads, so the frame, footings and fabric are checked before fabrication.' },
    ],
  },
  {
    key: 'blog-car-parking-shed-installation-day',
    path: '/blog/car-parking-shed-installation-day',
    label: 'Installation Day',
    title: 'Car Parking Shed Installation: What Happens on Site | MTE',
    description: 'What happens on installation day for a car parking shed? Read the site prep, footings, steel frame, fabric fitting and safety steps in order.',
    eyebrow: 'Guide · Installation',
    h1: 'Car Parking Shed Installation: What Happens on Site',
    lead: 'On installation day a car parking shed is built in a fixed order: site preparation, footings and steel frame, then fabric fitting and tensioning, and a final check before handover. The work is planned from the free site survey, so the gate, driveway and wall are already measured and the quotation is in writing. Knowing these steps helps you plan parking, power and access for the day.',
    ogImage: '/images/project_cantilever_parking.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-20', updated: '2026-12-20', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Site prep: pehle kya hota hai', paras: ['Driveway ya jagah saaf ki jati hai, aur bijli ke taar, paani ki pipes aur boundary ka rukh check kiya jata hai. Parked gaariyan kahan rakhni hain, ye plan pehle se bana lein.'] },
      { kind: 'section', h2: 'Footings aur steel frame', paras: ['Posts ke liye footings banti hain jo mitti aur load ke hisaab se design hoti hain. Steel frame level aur sahi jagah par fix hota hai, phir bolts ko tight kiya jata hai.'] },
      { kind: 'section', h2: 'Fabric fitting aur tension', paras: ['PVC fabric frame par khinch kar lagaya jata hai taake pani ruk na jaye. Edges aur joints sahi tension mein rakhe jate hain, phir fabric ke kinaron par drainage check hoti hai.'] },
      { kind: 'section', h2: 'Safety aur access', paras: ['Unchai par kaam ke liye safety ke intezam, jaise harness aur ground par barrier, zaroori hain. Ghar ke logon ke liye raasta aur gaari ka access pehle se plan kiya jata hai.'] },
      { kind: 'section', h2: 'Handover aur aftercare', paras: ['Kaam ke baad frame, fabric aur bolts ka final check hota hai. Handover par maintenance ke 3 kaam samjhaye jate hain: safai, tension check aur drainage.'] },
      { kind: 'links', h2: 'Related', links: [['/car-parking-shades', 'Car parking shades'], ['/cantilever-car-parking-shades', 'Cantilever car parking shades'], ['/blog/car-parking-shade-size-guide', 'Car parking shade size guide'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'What do I need to prepare before installation day?', answer: 'Clear the driveway or site, plan the route for parked cars, and check power lines and water pipes. The free site survey gives you the full list.' },
      { question: 'Installation ke din gaari kahan khari karein?', answer: 'Gaari ko kaam wali jagah se door kisi khali jagah par khari karein. Kaam ka plan survey mein tay hota hai.' },
      { question: 'What should I check after the shed is installed?', answer: 'Check that the fabric is tight, the bolts are secure and water runs off the edges. These checks are done at handover.' },
    ],
  },
  {
    key: 'blog-factory-shed-roof-leak-repair',
    path: '/blog/factory-shed-roof-leak-repair',
    label: 'Factory Shed Roof Leak Repair',
    title: 'Factory Shed Roof Leak Repair: Where Water Gets In | MTE',
    description: 'Factory shed roof leaking? Check sheet laps, screws and washers, gutters and skylight joints before replacing sheets. Free site survey from MTE.',
    eyebrow: 'Guide · Factory shed roof leak',
    h1: 'Factory Shed Roof Leak Repair: Where Water Gets In',
    lead: 'Most factory shed roof leaks start at a few known points: the overlaps between sheets, the screw and washer holes, the gutters and the joints around skylights and ventilators. Find the exact point first, then repair that point. Water seen on a ceiling is not always directly below the leak, because it can run along a purlin before it drips, so trace the path during rain.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-21', updated: '2026-12-21', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Leak ka asal point kaise dhoondein', paras: ['Barish ke dauran chhat ke upar dekhein, jahan paani chalta hai aur kahan rukta hai. Chhat ki sab se oonchi jagah se shuru karke neeche tak raasta dhoondein, kyunki paani aksar sheet ke neeche se chal kar kisi aur jagah tapakta hai.'] },
      { kind: 'section', h2: 'Sheet ke laps aur overlap', paras: ['Har sheet ka overlap us taraf hona chahiye jidhar hawa aur barish aati hai, taake paani upar se neeche behta rahe. Overlap chhota ho ya ulta ho to paani andar jata hai; ye point sealant ya lap tape se bhi band kiya jata hai.'] },
      { kind: 'section', h2: 'Screws, washers aur fixings', paras: ['Rubber washer dhoop mein sakht ho kar phat jata hai, aur zyada kasi hui screw sheet ko dabata hai jisse chhed ban jata hai. Aise point par sirf kasna kaafi nahi; washer badal kar screw ko seedha bithana zaroori hai.'] },
      { kind: 'section', h2: 'Gutters aur downpipes', paras: ['Blocked gutter paani ko overflow karta hai, aur ye paani sheet ke laps se andar chala jata hai. Gutter ka slope, downpipe ka outlet aur joints barish se pehle dekhein, aur patton ko saaf rakhein.'] },
      { kind: 'section', h2: 'Skylight aur ventilator ke joints', paras: ['Skylight ka frame aur turbo ventilator ka flange chhat mein aisi jagah hote hain jahan leak aksar hota hai. Purana sealant utar kar naya sealant lagayein jo sheet aur frame dono ke saath chal sake.'] },
      { kind: 'section', h2: 'Kab sheet badalni chahiye', paras: ['Sheet badalna tab behtar hai jab wo cracked ho, rust se chhed ban gaye hon, ya itni mudi hui ho ke seal na ho sake. Sound sheet par repair sasta padta hai, isliye pehle point ki repair likhwayein aur phir faisla karein.'] },
      { kind: 'links', h2: 'Related', links: [['/industrial-sheds-lahore', 'Industrial sheds in Lahore'], ['/industrial-sheds-islamabad', 'Industrial sheds in Islamabad'], ['/blog/factory-shed-cooling-ventilation', 'Factory shed cooling and ventilation'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'How do you find a leak in a factory shed roof?', answer: 'Watch the roof during rain and mark where water appears, then trace the path upward toward the highest point of the leak. Most leaks sit at laps, screw holes, gutters or skylight joints.' },
      { question: 'Factory shed ki chhat se paani tapakne ki wajah kya hoti hai?', answer: 'Aksar wajah sheet ke laps, screw ke washer, gutter ya skylight ke joint hoti hai. Survey mein in points ko ek ek kar ke check kiya jata hai.' },
      { question: 'Can a shed roof leak be fixed without replacing the whole roof?', answer: 'Usually yes. Most leaks are at one joint, fixing or gutter, so the repair targets that point and only cracked or badly corroded sheets are replaced.' },
    ],
  },
  {
    key: 'blog-rooftop-parking-shade-plaza',
    path: '/blog/rooftop-parking-shade-plaza',
    label: 'Rooftop Parking Shade for Plazas',
    title: 'Rooftop Parking Shade: Slab, Wind and Drainage | MTE',
    description: 'Planning shade for top-floor parking on a plaza or building roof? Check the slab, base plates, wind uplift and roof outlets with an engineer first.',
    eyebrow: 'Guide · Rooftop parking',
    h1: 'Rooftop Parking Shade for Plazas and Buildings',
    lead: 'A rooftop parking shade puts steel columns and a fabric roof on a slab that was built for cars and people, so the slab, the beams under the columns and the roof drainage must be checked first. Wind is also stronger on a top floor, so the fixings must resist uplift as well as the weight. Share the building drawings and roof details at the start, and the shade is designed around them rather than fitted afterwards.',
    ogImage: '/images/hero.jpg',
    breadcrumbParent: ['/blog', 'Blog'],
    article: { published: '2026-12-21', updated: '2026-12-21', readMins: 5 },
    blocks: [
      { kind: 'section', h2: 'Slab aur beams ki jaanch', paras: ['Ek engineer pehle dekhta hai ke slab aur neeche ke beams column ka bojh utha sakte hain ya nahi. Columns aksar existing beams ya structural points par rakhe jaate hain, aur kisi bhi slab par seedha fixing se pehle check zaroori hai.'] },
      { kind: 'section', h2: 'Base plates aur column fixing', paras: ['Column ki base plate ya to beam par bolt hoti hai, ya moti slab par anchor ke saath fix hoti hai. Plate ke aas paas ki waterproofing bhi plan mein shamil hoti hai, taake chhat ke andar leak na ho.'] },
      { kind: 'section', h2: 'Hawa ka uplift: top floor par zyada zor', paras: ['Chhat par hawa neeche ki nisbat zyada tez chalti hai, aur tez hawa fabric ko oopar kheench sakti hai. Isliye fabric ka tension, frame ki bracing aur anchorage hawa ke uplift ko dekh kar design hote hain, sirf gaari ke wazan par nahi.'] },
      { kind: 'section', h2: 'Drainage: roof outlets khuli rakhein', paras: ['Fabric par barish ka pani jama hone ke bajaye slope ke saath roof outlets ki taraf jana chahiye. Column ko outlet ke oopar ya bilkul paas nahi rakhna chahiye, aur downpipe ka raasta layout ke saath hi plan hota hai.'] },
      { kind: 'section', h2: 'Parking flow aur clear height', paras: ['Ramp ki turning, gaari ka dhakka aur darwaza kholne ki jagah column ki spacing tay karte hain. Clear height itni rakhni hai ke bade vehicle bhi aaram se nikal sakein aur ramp par koi cheez na lage.'] },
      { kind: 'section', h2: 'Survey ke liye kya tayar rakhein', paras: ['Building ke structural drawings, slab ki details, roof outlets ki position aur chhat ki tasveerein survey se pehle tayar rakhein. Survey ke baad engineer ka design aur likhi hui quotation milti hai, jis mein scope saaf likha hota hai.'] },
      { kind: 'links', h2: 'Related', links: [['/blog/car-parking-shades-for-commercial-buildings', 'Parking shades for plazas and societies'], ['/blog/restaurant-rooftop-tensile-shade', 'Restaurant rooftop tensile shade in Lahore'], ['/blog/rooftop-water-tank-solar-inverter-shade', 'Rooftop water tank and inverter shade'], ['/contact', 'Free site survey']] },
    ],
    faqs: [
      { question: 'Can a shade be fixed on a building roof slab?', answer: 'Yes, if the engineer confirms that the slab and beams can take the column loads and wind uplift. The fixing is designed for that roof, not copied from a ground job.' },
      { question: 'Rooftop parking ke liye engineer kyun zaroori hai?', answer: 'Chhat ko sirf log aur gaariyan uthane ke liye design kiya jata hai. Columns aur hawa ka uplift slab aur beams par alag bojh dalte hain, isliye engineer ka check pehle hota hai.' },
      { question: 'Does a rooftop shade need drainage changes?', answer: 'Often yes. Rain from the fabric must reach the roof outlets, so the layout keeps outlets clear and sets the fabric slope to send water toward them.' },
    ],
  },
];
