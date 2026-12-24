// One unique car parking shade page per extra city. Each page is written around
// what that city's conditions and typical buyers need; no local office or
// project is claimed (workshops: Lahore and Islamabad only). No prices.
import type { TopicDef } from './topics';
import { company } from '../data/siteData';

const PHONE = '0302 4001063';
const IMG = '/images/project_cantilever_parking.jpg';

export const CITY_TOPICS: TopicDef[] = [
  // ---------------------------------------------------------------- MULTAN
  {
    key: 'car-parking-shades-multan',
    path: '/car-parking-shades-multan',
    label: 'Multan',
    title: 'Car Parking Shade Multan | Tensile Shed | MTE',
    description:
      'Car parking shade in Multan: heat-reflecting tensile shed design, fabric colour and height advice, free site survey. Call or WhatsApp for a written quotation.',
    eyebrow: 'Multan · Heat-first parking shades',
    h1: 'Car Parking Shade in Multan',
    lead: `A car parking shade in Multan should be designed around the summer sun first and the rain second. ${company.name} builds tensile shade sheds in Multan from a steel frame and heat-reflecting PVC fabric, planned after a free site survey, and you can start by sending photos of your parking area on WhatsApp at ${PHONE}.`,
    ogImage: IMG,
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: [
      {
        kind: 'section',
        h2: 'Why the sun decides the design in Multan',
        paras: [
          'Multan summers are very hot and dry, so a parking shade here is mostly about keeping direct sun off the paint, the dashboard and the steering wheel for as many hours of the day as possible. A shade that looks good at noon but leaves the car exposed from three in the afternoon has missed the point.',
          'That is why we start with the path of the sun over your driveway rather than with a catalogue shape. The same driveway can need the cover pushed further to the west side, a lower edge on the side the afternoon sun comes from, or a deeper projection over the bonnet. We note which wall or neighbouring building already throws shade, and which does not.',
        ],
        items: [
          'Where the sun falls on the car in the morning, at noon and in the late afternoon.',
          'Which side needs the lowest edge and which side can stay high for ventilation.',
          'Whether a wall, tree or neighbouring house already gives shade at some hours.',
          'How far the cover must extend past the bumpers so the sun does not creep under it.',
        ],
      },
      {
        kind: 'section',
        h2: 'Fabric colour and sun exposure',
        paras: [
          'Colour matters more in a hot dry city than most buyers expect. Lighter fabric reflects more of the sunlight and keeps the space under it cooler, while a dark fabric looks sharp but warms up more. For a shade that sits right over a parked car in Multan we usually talk the customer through lighter and mid-tone choices first and show how the colour sits against the house or the shop front.',
          'Our fabric is international-grade PVC, waterproof and heat proof, with a surface finish that sheds dust. Two sites with the same fabric can still feel different, because airflow under the shade matters as much as colour. A frame that is open on at least two sides lets hot air move out instead of collecting under the roof.',
        ],
        after: [
          'For a longer look at how colour changes the heat under a shade, read our fabric colour guide and the heat proof shade guide linked below.',
        ],
      },
      {
        kind: 'section',
        h2: 'Dust, dry wind and keeping the fabric clean',
        paras: [
          'Dry weather brings dust, and dust settles on any roof. On a tensioned, sloped fabric the dust washes off with the next rain, and between rains it can be rinsed with plain water and a soft cloth. We do not recommend harsh cleaners or hard brushes, because they damage the surface finish.',
          'Dry winds can also lift the edge of a loose roof, so the frame, the footings and the edge fixings are designed with the fabric properly tensioned. Ask us to explain the fixing details in the quotation if you want to see how the shade is held down.',
        ],
      },
      {
        kind: 'section',
        h2: 'Homes, shops and offices in Multan',
        paras: [
          'Most car parking shade enquiries from a city like Multan fall into three groups, and each one is planned a little differently.',
        ],
        items: [
          'House driveways: a wall-mounted or cantilever shade keeps the front clear so the gate and car doors still open freely.',
          'Shops, clinics and small plazas: a longer run of shade along the frontage so customers can park under cover, with column positions that do not block the entrance.',
          'Offices and schools: double-side or multi-bay sheds that cover more cars per column and leave the drive aisle open.',
        ],
        after: [
          'Not sure how much space your cars need? Our free calculator gives a rough size and column count before the survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'Photos and details that speed up a Multan quotation',
        paras: ['A short list is enough to get a written quotation moving. The more of it you send, the fewer questions we need to ask.'],
        items: [
          'Number of cars and the size of the largest one (SUV, double-cabin pickup).',
          'Freestanding or fixed to a wall, and whether the wall is sound.',
          'Gate width, door swing and any spot where you do not want a pole.',
          'Which direction the driveway faces, with two or three photos from different angles.',
          'A map pin or address so we can plan the survey.',
        ],
      },
      {
        kind: 'section',
        h2: 'From WhatsApp photos to survey day in Multan',
        paras: [
          `We do not run a workshop or office in Multan. Fabrication and planning are done from our Lahore workshop, and the survey team travels from there to your site. The steps are short:`,
        ],
        items: [
          `Send photos of the parking area on WhatsApp at ${PHONE}, with the number of cars.`,
          'We confirm the visit and the timeline by phone before anyone travels.',
          'On site the engineer measures the space, checks the wall or ground, and notes where the sun falls and where the gate swings.',
          'A written quotation follows the visit. The survey is free and carries no obligation.',
        ],
      },
      {
        kind: 'section',
        h2: 'How big should a car parking shade be for a Multan driveway?',
        paras: [
          'Size the shade from the car, not from the plot. Allow the car width plus door-opening room on each side, and extend the roof past the bumpers so the low morning and evening sun does not reach the paint. In Multan heat, a slightly deeper projection on the west side is usually worth more than extra width.',
          'Height matters for comfort and access. Keep the lowest edge clear of SUVs and roof racks, and leave gaps or a high ridge so hot air can leave. Our free parking shed size calculator gives a first estimate, and photos of the driveway on WhatsApp let the engineer suggest a layout before the survey.',
        ],
        items: [
          'Number of cars now, and whether a second car may be added later.',
          'Width and depth of the space, and where the gate swings.',
          'Tallest vehicle that will park under the shade.',
          'Which side the afternoon sun comes from.',
        ],
      },
      {
        kind: 'section',
        h2: 'Before you order in Multan: colour, airflow, sun path, dust',
        paras: ['Four points we ask Multan customers to settle before fabrication starts.'],
        items: [
          'Fabric colour: choose a lighter or mid-tone fabric for the roof over the car, because it reflects more summer heat than a dark one.',
          'Airflow: keep at least two sides open, or leave a gap at the ridge, so hot air can leave instead of collecting under the roof.',
          'Sun path: note where the afternoon sun comes from, because a low west-side edge or a deeper projection may be needed.',
          'Dust: plan an easy way to rinse the fabric with plain water, since dry weather leaves dust on any roof.',
        ],
      },
      {
        kind: 'links',
        h2: 'Useful next steps',
        links: [
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/car-parking-shade-price', 'What decides the price'],
          ['/blog/pvc-fabric-colours-guide', 'Fabric colour and heat'],
          ['/blog/heat-proof-shade-lahore', 'Heat proof shade guide'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/car-parking-shades', 'All car parking shades'],
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I choose the size of a car parking shade in Multan?',
        answer: `Measure the car width plus door-opening room, and extend the roof beyond the bumpers so low sun does not reach the paint. Use our parking shed size calculator, then send photos on WhatsApp ${PHONE} so the engineer can suggest a layout before the free survey.`,
      },
      {
        question: "Does a lighter fabric really make a difference in Multan's heat?",
        answer: 'A lighter fabric reflects more sunlight than a dark one, so the space under it stays cooler. Airflow matters as much as colour, so we also keep the sides open where the site allows. We show the options at the survey; call 0302 4001063 to arrange it.',
      },
      {
        question: 'Which fabric colour is better for a car parking shade in Multan?',
        answer:
          'A lighter or mid-tone fabric suits Multan because it reflects more sunlight than a dark one. We show you the options against your house or shop front at the survey, so you can balance heat and looks.',
      },
      {
        question: 'Do you have a workshop in Multan?',
        answer: `No. We do not have a Multan office or workshop. Your shade is planned and fabricated from our Lahore workshop and installed by our crew on your site. Call or WhatsApp ${PHONE} to arrange the survey.`,
      },
      {
        question: 'Does the dust in Multan damage a tensile shade?',
        answer:
          'No, dust does not damage the fabric. A sloped, tensioned roof lets rain wash most of it off, and a plain-water rinse with a soft cloth clears the rest. Avoid harsh cleaners and hard brushes.',
      },
      {
        question: 'Multan mein car parking shade ke liye survey kaise hota hai?',
        answer: `Pehle aap WhatsApp par parking ki photos aur car ki tadaad bhejein: ${PHONE}. Phir hum phone par survey ka din tay karte hain, hamari team Lahore workshop se aap ki site par aati hai, naap leti hai aur likhi hui quotation deti hai. Survey free hai.`,
      },
      {
        question: 'Is the shade covered by a warranty?',
        answer: 'Yes. The steel structure carries a structural warranty of up to 15 years. The exact terms are written in your quotation, so ask for them before you decide.',
      },
    ],
  },

  // ------------------------------------------------------------- PESHAWAR
  {
    key: 'car-parking-shades-peshawar',
    path: '/car-parking-shades-peshawar',
    label: 'Peshawar',
    title: 'Car Parking Shade Peshawar | Hail & Wind Proof | MTE',
    description:
      'Car parking shade in Peshawar built for hail, strong wind and rain: tensile shed with sloped fabric, drainage and strong footings. Free site survey.',
    eyebrow: 'Peshawar · Hail, wind and rain',
    h1: 'Car Parking Shade in Peshawar',
    lead: `A car parking shade in Peshawar has to cope with more than sun: hail, sudden strong wind and heavy rain are part of the design brief. ${company.name} designs tensile shade sheds with a firm slope, a steel frame and proper rain drainage, and surveys Peshawar sites free of charge after photos and a phone call at ${PHONE}.`,
    ogImage: IMG,
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: [
      {
        kind: 'section',
        h2: 'What is a tensile shade, and does it suit Peshawar?',
        paras: [
          'A tensile shade is a roof made of PVC coated fabric pulled tight over a steel frame, so it sheds rain, blocks direct sun and stays light. For Peshawar it suits well when the fabric has a clear slope and the frame is anchored for gusty wind, because hail, wind and rain are the conditions that test it, more than sun.',
          'Compared with a flat metal sheet roof, a tight fabric roof is lighter on the frame and quieter in rain, and its curved or sloped shape lets water and small hail run to a low edge instead of sitting on the roof. It is not hail-proof: very large hail can damage any roof, so we judge each plot and explain the limits openly at the survey.',
        ],
        items: [
          'Fabric: international grade PVC, waterproof and heat proof, welded and tensioned to the pattern.',
          'Frame: steel, primed and painted, with footings and anchor bolts sized for the wind exposure of your plot.',
          'Shape: a sloped or curved roof with a defined low edge, never a flat, slack sheet.',
          'Cover: homes, offices, clinics, schools and shop frontages, wall-mounted, cantilever or multi-bay.',
        ],
      },
      {
        kind: 'section',
        h2: 'Planning a shed for hail, wind and rain',
        paras: [
          'Storms in Peshawar can arrive quickly, so the shade is judged on the worst afternoon, not the average one. The three things that matter most are how tight the fabric is, how steeply it falls and how well the frame is anchored.',
          'A tight, sloped fabric sheds water and lets small hail roll off. A slack or flat one holds water in pockets, which adds weight and strains the edges. We therefore set a clear fall in the design and pre-tension the fabric during installation.',
        ],
        items: [
          'Slope: the fabric should fall towards a defined low edge so water and hail leave the roof.',
          'Tension: a properly tensioned membrane does not flap in gusts and does not hold water.',
          'Frame: the columns, base plates and footings are sized for wind pushing and lifting on the roof.',
          'Edges and fixings: the corners and edge cables are where a roof is held, so we check them first.',
        ],
      },
      {
        kind: 'section',
        h2: 'Rain drainage: where does the water go?',
        paras: [
          'In a rainy spell the question is not only whether the fabric is waterproof, but where the runoff lands. Water falling off the low edge should not run into the neighbour, onto the gate track or across the footpath.',
          'At the survey we look at the ground level of the driveway, existing drains and the direction the rain will fall off the roof. Sometimes the answer is to turn the slope the other way, move the low edge to the garden side or add a channel along the low edge. We agree this with you before fabrication.',
        ],
      },
      {
        kind: 'section',
        h2: 'Winter and wet-season practicalities',
        paras: [
          'Winter brings cold mornings, fog and wet days. They do not harm the fabric, but they affect the work: footing concrete needs time to cure properly before the frame is loaded, and wet or damp ground can delay fixing the frame. We plan the installation around that and tell you the realistic schedule by phone before the crew travels, instead of promising a date that the weather would break.',
          'If you are building before a known wet spell, tell us. Sometimes it is sensible to fix the frame first and tension the fabric once the ground is dry.',
        ],
        after: ['A pre-monsoon checklist for existing shades is linked below and applies to any wet season.'],
      },
      {
        kind: 'section',
        h2: 'Where a Peshawar shade is used',
        paras: ['Peshawar enquiries usually come from a few places, and the design shifts a little with each.'],
        items: [
          'Home driveways and porches: wall-mounted or cantilever cover that leaves the gate and car doors free.',
          'Offices, clinics and schools: multi-bay sheds with a central column line to cover cars on both sides.',
          'Shops and plazas: a long run of cover along the frontage so customers park in shade.',
        ],
      },
      {
        kind: 'section',
        h2: 'Details to send for a Peshawar quotation',
        paras: ['Send these details on WhatsApp and the quotation moves faster.'],
        items: [
          'Number and size of cars, and wall-mounted or freestanding.',
          'Photos of the driveway from the gate and from the house, and the ground at the proposed column positions.',
          'Where rain water can safely run off the roof.',
          'Whether an open or an enclosed side is preferred, and the gate or door swing.',
          'Your location, so we can plan travel and the survey day.',
        ],
      },
      {
        kind: 'section',
        h2: 'Survey steps when your site is in Peshawar',
        paras: [
          `Peshawar has no MTE office or workshop. The frame and fabric are made in our workshops, and the survey crew travels from our Islamabad or Lahore workshop. Everything starts with a call and WhatsApp photos to ${PHONE}; that lets us agree the visit date, the likely design and the timeline before the crew leaves.`,
          'When the engineer arrives, the first job is the roof water: where it will run and where it will land. Then comes the ground and wall check, the wind exposure of the plot, and the final layout agreed with you. The written quotation follows the visit.',
        ],
      },
      {
        kind: 'section',
        h2: 'Before you order in Peshawar: hail, wind, heat and access',
        paras: ['Peshawar sites usually come down to these four points; agree them in the quotation.'],
        items: [
          'Hail and rain: ask for a firm slope and a clear low edge so rain and small hail run off, and decide where that water will land.',
          'Wind: footings and edge fixings must be sized for sudden strong wind, so tell us how open the site is.',
          'Summer heat and dust: Peshawar summers are hot and dry, so a lighter fabric and a plain-water rinse for dust help.',
          'Access: we have no office in Peshawar, so send photos on WhatsApp and call 0302 4001063 for a site visit arrangement.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related pages',
        links: [
          ['/car-parking-shades', 'All car parking shades'],
          ['/blog/hail-proof-car-shade-islamabad', 'Hail proof car shade guide'],
          ['/blog/monsoon-shade-checklist', 'Monsoon shade checklist'],
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/car-parking-shades-islamabad', 'Car parking shades in Islamabad'],
          ['/tensile-structures-islamabad', 'Tensile shade structures in Islamabad'],
          ['/tensile-structures-lahore', 'Tensile shade structures in Lahore'],
          ['/car-parking-shades-rawalpindi', 'Car parking shades in Rawalpindi'],
          ['/car-parking-shade-price', 'What decides the price'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a tensile shade and is it good for Peshawar weather?',
        answer: 'A tensile shade is a tight PVC coated fabric roof on a steel frame. It suits Peshawar when the roof has a clear slope, the fabric is properly tensioned and the footings are sized for gusty wind. Call 0302 4001063 for a free site survey.',
      },
      {
        question: 'Peshawar mein tensile shade kitne arse tak chalta hai aur kis cheez par depend karta hai?',
        answer: 'Ye fabric ki quality, tension, frame ke footings aur dekh-bhal par depend karta hai. Hamara structure warranty up to 15 years hai, exact terms quotation mein likhi hoti hain. Free survey ke liye 0302 4001063 par call/WhatsApp karein.',
      },
      {
        question: 'Is a lighter fabric a good idea for Peshawar summers?',
        answer: 'Yes. Summers are hot and dry, and a lighter or mid-tone fabric reflects more sunlight than a dark one. Slope for rain and hail still comes first, and we explain the trade-off at the survey. Call 0302 4001063 for a site visit arrangement.',
      },
      {
        question: 'Can a tensile car parking shade stand up to hail in Peshawar?',
        answer:
          'A tight, sloped PVC fabric on a strong steel frame is designed to shed small hail. Very large hail can still damage any roof, so we judge each site and explain the limits openly at the survey.',
      },
      {
        question: 'How do you stop rain water pooling on the shade?',
        answer:
          'We design a clear slope and tension the fabric so water runs to a defined low edge. At the survey we also decide where that water will land so it does not flood the gate or the neighbour.',
      },
      {
        question: 'Do you have an office in Peshawar?',
        answer: `No, we do not have a Peshawar office or workshop. Survey and installation teams travel from our Islamabad or Lahore workshop after the visit is confirmed by phone on ${PHONE}.`,
      },
      {
        question: 'Peshawar mein barish aur hawa ke liye kaun sa shed theek hai?',
        answer:
          'Dhalwan wala, achhi tarah tension kiya hua tensile shed aur mazboot footings wala steel frame barish aur tez hawa ke liye munasib hota hai. Aap photos WhatsApp karein, hum survey par site ki dhalwan aur paani ke nikaas ko dekh kar design tay karte hain.',
      },
      {
        question: 'Is there a warranty on a Peshawar installation?',
        answer: 'The steel structure carries a structural warranty of up to 15 years. Terms are written in your quotation, so you can read them before you confirm.',
      },
    ],
  },

  // ----------------------------------------------------------- FAISALABAD
  {
    key: 'car-parking-shades-faisalabad',
    path: '/car-parking-shades-faisalabad',
    label: 'Faisalabad',
    title: 'Car Parking Shade Faisalabad | Factory & Office | MTE',
    description:
      'Car parking shade in Faisalabad for mills, factories and offices: tensile shed bays for staff and visitor parking. Free site survey and written quotation.',
    eyebrow: 'Faisalabad · Mills, factories and offices',
    h1: 'Car Parking Shade in Faisalabad',
    lead: `For mills, factories and offices in Faisalabad, a car parking shade is a layout job as much as a roof: staff, visitors, bikes and delivery vehicles all need cover without blocking the yard. ${company.name} builds tensile shade sheds in wide bays for this kind of site, and the survey starts with a call to ${PHONE}.`,
    ogImage: '/images/project_factory_canopy.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: [
      {
        kind: 'section',
        h2: 'Parking for mills and factories',
        paras: [
          'A textile mill or factory has a different rhythm from a house. Shifts start and end together, so a lot of cars and bikes arrive at once, and trucks and loaders still need clear lanes. The shade has to fit around that movement, not the other way around.',
          'We therefore ask for the yard plan first: gate positions, truck turning paths, loading areas and where staff currently park. Column lines are then fitted between the lanes, and the roof is drawn to cover the bays and not the traffic.',
        ],
        items: [
          'Staff parking: long multi-bay runs, with the column line chosen so doors can open fully.',
          'Visitor and buyer parking: a smaller, tidier shed near the gate or reception.',
          'Motorcycle bays: low-height rows with a separate entry so bikes do not cut through the car area.',
          'Delivery vehicles: clearance above the highest vehicle that enters the shed, agreed in writing.',
        ],
      },
      {
        kind: 'section',
        h2: 'Wide industrial bays',
        paras: [
          'On an industrial site the main trade-off is between the number of columns and the width of each bay. Fewer columns leave more room to manoeuvre, but they need heavier members and footings. We show the options on the drawing and explain what each does to the parking lane, so the choice is made with the layout in view.',
          'For long runs we also discuss expansion. A shed that can be extended bay by bay later, as the mill adds staff or a new gate, is better than one that has to be replaced.',
        ],
      },
      {
        kind: 'section',
        h2: 'Offices and showrooms in town',
        paras: [
          'Office blocks, banks and clinics need a cleaner look than a mill yard. A double-side shade with one central column line covers two rows of cars and leaves a neat drive aisle. For a showroom or corporate frontage we match the fabric colour and the frame finish to the building, and we keep the front clear for signage.',
          'Homes in Faisalabad follow the same logic as elsewhere: a wall-mounted or cantilever shade that keeps the gate and car doors free.',
        ],
      },
      {
        kind: 'section',
        h2: 'Safety, lighting and keeping the yard working',
        paras: [
          'A parking shed in an operating yard must be safe for people on foot as well as for vehicles. We discuss clear walking routes from the bays to the gate and the mill entrance, so staff do not cross a truck lane to reach their bikes.',
          'Lighting is worth planning at the same time. Fixing light points to the frame during installation is cleaner than adding cables later, and it makes the shed usable for night shifts. We also note where fire lanes, hydrants and emergency exits must stay clear, and the drawing keeps the roof edge and columns away from them.',
          'If the yard must stay in use during the work, we agree a phased plan, so one section is built while the other stays open.',
        ],
      },
      {
        kind: 'section',
        h2: 'Heat, dust and monsoon rain: what a Faisalabad parking shade must handle',
        paras: [
          'A car parking shade in Faisalabad has three jobs: cut the summer sun on cars and staff, shed monsoon rain without pooling, and stay tight when dust-laden wind pushes on the fabric. The frame and footings are sized for that wind load, and the fabric is tensioned so it never flaps or sags.',
          'For heat, a light fabric colour reflects more sun, and an open gap between the roof edge and any wall lets hot air escape instead of trapping it over the cars. For rain, the roof needs a clear slope to a low edge, with the water released to a drain or a gutter, never across a walkway or a loading lane. In a dusty yard a smooth, coated PVC fabric washes clean with plain water, so we avoid designs with deep folds where dust collects.',
        ],
        items: [
          'Wind: footings and anchor bolts are checked for uplift, and posts are kept out of truck turning paths.',
          'Rain: slope toward a drain, with the low edge pointing away from gates and walkways.',
          'Hail and storms: a tight, sloped roof sheds hail; loose fabric is the usual weak point.',
          'Heat: light fabric colour and open air gaps keep the area under the shade cooler.',
        ],
      },
      {
        kind: 'section',
        h2: 'Site details we need for a Faisalabad factory or office quote',
        paras: ['For a commercial or industrial quotation we need a little more than for a house. Send what you can; we will ask for the rest at the survey.'],
        items: [
          'A rough sketch or site plan with gates, lanes and building lines.',
          'Number of cars, bikes and any larger vehicles that will park under the shade.',
          'Which hours the area is busiest and how traffic moves at shift change.',
          'Ground type and whether any underground service or drain crosses the area.',
          'Whether the work must happen while the yard stays open.',
          'Any approval or sign-off your management or landlord needs before work starts.',
        ],
      },
      {
        kind: 'section',
        h2: 'Survey and installation for a Faisalabad yard',
        paras: [
          `There is no Faisalabad office or workshop. Surveys and installation are run from our Lahore workshop. Send a sketch or photos on WhatsApp to ${PHONE} and we will confirm the survey date and a realistic timeline before the team sets off.`,
        ],
        items: [
          'Survey: we measure the bays, check the ground and watch how vehicles move through the yard.',
          'Layout: the column line and bay widths are agreed with you on site.',
          'Quotation: a written quotation follows, and nothing is fabricated until you approve it.',
          'Installation: our crew installs on your site, in phases if the yard has to keep working.',
        ],
      },
      {
        kind: 'section',
        h2: 'Yard planning points to settle before ordering in Faisalabad',
        paras: ['A factory yard has more moving parts than a house, so settle these four points first.'],
        items: [
          'Yard plan: mark gates, truck turning paths and loading areas so columns sit between the lanes.',
          'Clear height: agree the clearance above the tallest vehicle that enters the shed, in writing.',
          'Shifts: staff arrive and leave together, so check that bay width lets doors open and bikes have their own entry.',
          'Future growth: tell us if the factory may expand, so footings allow extra bays later.',
        ],
      },
      {
        kind: 'links',
        h2: 'Planning guides',
        links: [
          ['/car-parking-shades', 'All car parking shades'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Commercial parking shade checklist'],
          ['/blog/motorcycle-parking-shed-guide', 'Motorcycle parking shed guide'],
          ['/industrial-sheds', 'Industrial sheds'],
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/car-parking-shade-price', 'What decides the price'],
          ['/pvc-fabric-shades', 'PVC fabric for parking shades'],
          ['/cantilever-car-parking-shades', 'Cantilever car parking shades'],
          ['/blog/monsoon-shade-checklist', 'Monsoon shade checklist'],
          ['/blog/car-parking-shade-designs-pakistan', 'Car parking shade designs in Pakistan'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you build a parking shed for a textile mill with several gates?',
        answer: 'Yes. We plan the column lines around each gate and truck lane, so the roof covers the bays and not the traffic. Call 0302 4001063 for a site visit arrangement and a written quotation.',
      },
      {
        question: 'Can you cover a whole mill or factory parking area in Faisalabad?',
        answer:
          'Yes. We design multi-bay tensile sheds for staff, visitor and bike parking, planned around your gates and truck lanes. We confirm the layout at the free survey and send a written quotation.',
      },
      {
        question: 'Will the shed block trucks and loaders?',
        answer:
          'No, if it is planned correctly. We agree column positions and clear height against the largest vehicle on the yard before fabrication, and the numbers are written in the quotation.',
      },
      {
        question: 'Do you have an office in Faisalabad?',
        answer: `No. We have workshops in Lahore and Islamabad only, and we serve Faisalabad from the Lahore workshop. Call or WhatsApp ${PHONE} to book the survey.`,
      },
      {
        question: 'Faisalabad mein factory ya mill ke liye parking shed ka survey kaise hota hai?',
        answer: `Aap WhatsApp par site ka naqsha ya photos aur gari-bike ki tadaad bhejein: ${PHONE}. Phir hum phone par survey ka din aur waqt tay karte hain, Lahore workshop se team aap ki site par aati hai, naap leti hai aur likhi hui quotation deti hai. Survey free hai.`,
      },
      {
        question: 'Will a parking shade in Faisalabad handle summer heat, dust and monsoon rain?',
        answer: 'Yes, if it is planned for them: a tightly tensioned, sloped PVC roof on a steel frame with wind-rated footings sheds rain, resists dust-laden gusts and gives shade, and a light fabric colour reflects more sun. We confirm slope, drainage and footings at the free survey. Call 0302 4001063.',
      },
      {
        question: 'Faisalabad mein garmi aur barish ke liye car parking shade mein kya dekhna chahiye?',
        answer: `Fabric tight ho, dhalwan paani ko drain ki taraf le jaye, footings hawa ke hisaab se hon aur halka rang garmi kam kare. Free survey ke liye ${PHONE} par call ya WhatsApp karein.`,
      },
      {
        question: 'Can the shed be extended later?',
        answer: 'Usually yes. If you tell us at the start that the parking may grow, we design the column line and footings so extra bays can be added later without rebuilding the first ones.',
      },
    ],
  },

  // --------------------------------------------------------------- SIALKOT
  {
    key: 'car-parking-shades-sialkot',
    path: '/car-parking-shades-sialkot',
    label: 'Sialkot',
    title: 'Car Parking Shade Sialkot | Factory & Home | MTE',
    description:
      'Car parking shade in Sialkot for factories, export units and homes: tensile shed for staff and visitor parking, free site survey and written quotation.',
    eyebrow: 'Sialkot · Factories, export units and homes',
    h1: 'Car Parking Shade in Sialkot',
    lead: `A car parking shade in Sialkot usually serves one of two places: a factory or export unit with staff and visitor parking, or a family home with a narrow driveway. ${company.name} makes tensile shade sheds for both, planned after a free site survey that you can arrange on ${PHONE}.`,
    ogImage: '/images/project_factory_canopy.jpg',
    solutionSlug: 'cantilever',
    breadcrumbParent: ['/car-parking-shades', 'Car Parking Shades'],
    blocks: [
      {
        kind: 'section',
        h2: 'Factories and export units',
        paras: [
          'Many Sialkot workshops are compact units where the yard is small, the gate is narrow and every square metre is in use. Parking is squeezed along the boundary wall or in the corner of the compound. A shade here has to fit the space that is left without blocking the way for goods vehicles.',
          'An export unit also has visitors. Buyers, auditors and agents arrive in cars, and a tidy shaded visitor bay near the gate gives a good first impression. We often suggest a neat, wall-mounted or cantilever shed for visitors, and a separate, simpler run for staff.',
        ],
        items: [
          'Staff parking along a boundary wall, using the wall as one support where it is sound.',
          'A separate covered bay for visitors and buyers close to the entrance.',
          'Bike rows kept apart from car bays so entry stays orderly.',
          'Lanes for goods vehicles marked and left clear by the column layout.',
        ],
      },
      {
        kind: 'section',
        h2: 'Staff parking, step by step',
        paras: [
          'In a working unit the parking plan comes before the roof. We start by counting how many staff come by car and how many by bike, and where they stop now. Then we place the column line where it will not trap anyone in a bay, and we agree the roof edge with the factory manager.',
          'Because work does not stop for construction, we also discuss which days and hours suit the unit, so installation does not clash with dispatch.',
        ],
      },
      {
        kind: 'section',
        h2: 'Homes in Sialkot',
        paras: [
          'Family houses in Sialkot often have a narrow frontage and a gate that opens inward. A wall-mounted shade keeps the driveway clear because the wall carries one side of the roof. A cantilever shade is the alternative when the wall cannot carry load: the columns stand at the back and nothing sits in front of the car.',
          'In both cases the roof is sloped so rain drains to a side you agree with us, not onto the neighbour or into the gate track.',
        ],
      },
      {
        kind: 'section',
        h2: 'Looking after the shade once it is built',
        paras: [
          'A tensile parking shade needs little care, but a short routine keeps it looking right. Rinse the fabric with plain water and a soft cloth when dust or dirt builds up, and avoid hard brushes and harsh cleaners that damage the surface.',
          'After a storm, look at the corners and the edge fittings, check that no bolt has loosened and that no water sits in a pocket of the roof. If you see a sag or a loose edge, call us on the number above and send a photo; re-tensioning is a normal part of owning a tensile structure.',
          'In a factory compound, add the shade to the unit\'s routine maintenance list so someone checks it each season.',
        ],
      },
      {
        kind: 'section',
        h2: 'What to send for a Sialkot quotation',
        paras: ['A few details make a quotation faster and more accurate.'],
        items: [
          'Factory or home, number of cars and bikes, and any pickups or vans.',
          'Which wall could carry a side of the roof, and its construction (brick, block, RCC).',
          'Gate width and swing, and where goods vehicles need to turn.',
          'Photos of the area from two or three sides, taken in daylight.',
          'Your preferred weekdays for the survey and installation.',
        ],
      },
      {
        kind: 'section',
        h2: 'Survey day for a Sialkot compound or home',
        paras: [
          `Sialkot has no office or workshop of ours, so the engineer comes to you from Lahore. We speak by phone and look at the photos you send on WhatsApp (${PHONE}) first, which fixes the survey date and the likely timeline.`,
          'On the day, expect the engineer to measure the gate and boundary wall, test the wall or ground that will carry the roof, and confirm where goods vehicles turn. The visit is free, and the written quotation arrives after it.',
        ],
      },
      {
        kind: 'section',
        h2: 'Space and bay decisions before you order in Sialkot',
        paras: ['In a tight Sialkot compound these four decisions save rework later.'],
        items: [
          'Compound space: measure the gate, boundary wall and goods-vehicle lanes; a wall-mounted or cantilever design suits tight space.',
          'Staff and visitor bays: decide whether to keep them separate so visitors get a neat bay near the entrance.',
          'House driveways: check the wall is sound if the shade will be fixed to it, and where the gate swings.',
          'Site visit: we handle Sialkot from Lahore, so send photos on WhatsApp and call 0302 4001063 for a site visit arrangement.',
        ],
      },
      {
        kind: 'links',
        h2: 'Related guides',
        links: [
          ['/car-parking-shades-faisalabad', 'Car parking shades in Faisalabad'],
          ['/car-parking-shades', 'All car parking shades'],
          ['/blog/wall-mounted-car-shade-guide', 'Wall mounted car shade guide'],
          ['/blog/car-parking-shades-for-commercial-buildings', 'Commercial parking shade checklist'],
          ['/car-parking-shed-size-calculator', 'Parking shed size calculator'],
          ['/car-parking-shade-price', 'What decides the price'],
          ['/car-parking-shades-lahore', 'Car parking shades in Lahore'],
          ['/industrial-sheds', 'Industrial sheds'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you build shades for an export factory and for a home in Sialkot?',
        answer: 'Yes. Factory yards and house driveways are planned differently: lanes and shifts for a factory, gate and wall for a home. Call 0302 4001063 for a site visit arrangement.',
      },
      {
        question: 'Can you build a parking shade inside a small factory compound in Sialkot?',
        answer:
          'Yes. We plan around the gate, the boundary wall and the goods vehicle lanes, and use a wall-mounted or cantilever design when space is tight. The layout is confirmed at the survey.',
      },
      {
        question: 'Can one shed cover both staff and visitor parking?',
        answer:
          'It can, but we usually suggest separate bays: a neat one near the entrance for visitors and a simpler run for staff. We show the options on the layout before you decide.',
      },
      {
        question: 'Do you have an office in Sialkot?',
        answer: `No. We have workshops in Lahore and Islamabad only. Sialkot jobs are handled from the Lahore workshop; call or WhatsApp ${PHONE} to arrange the survey.`,
      },
      {
        question: 'Sialkot mein ghar ya factory ke liye car shed ka survey free hai?',
        answer: `Ji haan, survey free hai. Pehle parking ki photos WhatsApp karein: ${PHONE}. Hum phone par din tay karte hain, Lahore workshop se team aap ki site par aati hai aur survey ke baad likhi hui quotation deti hai.`,
      },
      {
        question: 'What warranty comes with the shed?',
        answer: 'The steel structure has a structural warranty of up to 15 years. The terms are written in the quotation, so please read them before you confirm.',
      },
    ],
  },
];
