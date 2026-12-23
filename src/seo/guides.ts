// Long-form, page-specific guide sections for the highest-value keyword pages.
// Rendered by <PageGuide path=…/>; the FAQs are merged into each page's visible
// FAQ list and FAQPage schema. No prices anywhere (business rule).

export interface GuideSection {
  h2: string;
  paras?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}
export interface PageGuideDef {
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}

const PHONE = '0302 4001063';
const LHR_WS = 'Salman Park, Ashiana Road, Bank Stop, Ferozepur Road, Lahore';
const ISB_WS = 'G-12/4, near Suzuki Stop, Islamabad';

export const GUIDES: Record<string, PageGuideDef> = {
  '/car-parking-shades-lahore': {
    sections: [
      {
        h2: 'Is a tensile parking shed a good choice in Lahore?',
        paras: [
          'Yes, for most houses, offices and plazas in Lahore a tensile parking shed is a good choice: a steel frame carries a tight, waterproof PVC fabric roof that shades the car in summer and keeps monsoon rain off it. It is the wrong choice where the roof must carry people or storage, or where you need a closed, lockable garage.',
        ],
        bullets: [
          'May and June heat: pick a light fabric colour and keep the sides open so hot air can leave from under the roof.',
          'Monsoon: the roof needs a clear fall towards a drain or lawn; ask for a gutter where water would otherwise land on the gate, the footpath or a neighbour’s wall.',
          'Dust storms (andhi): ask for post size, base plates, anchor bolts and footing details in writing, and look for loose edges after a bad storm.',
          'Hail: a sloped, tensioned roof lets hailstones roll off. Shade net is not a substitute, because water and melt pass through it.',
          'Winter smog and dust: rinse the fabric with water and a soft brush, and do not use acid or a hard broom.',
        ],
        links: [
          { label: 'Hail and car shade net: what protects a car', href: '/blog/hail-proof-car-shade-islamabad' },
          { label: 'Pole parking shed: 2-post vs 4-post', href: '/blog/pole-parking-shed-guide' },
          { label: 'Tensile shade maintenance guide', href: '/blog/tensile-shade-maintenance-guide' },
          { label: 'Car parking sheds in Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Car parking shade price', href: '/car-parking-shade-price' },
        ],
      },
      {
        h2: 'Parking shade for hotels and guest houses in Lahore',
        paras: [
          'Hotels and guest houses need a covered drop-off plus parking rows. We plan the entrance first, then the bays behind it, and check turning space for staff cars and delivery vans at the free survey.',
        ],
        links: [
          { label: 'Hotel and guest house parking shade guide', href: '/blog/hotel-guest-house-parking-shade' },
          { label: 'Bus and van shelter shades', href: '/blog/bus-and-van-shelter-shades' },
        ],
      },
      {
        h2: 'Types of car parking shades we build in Lahore',
        paras: [
          'Every Lahore site is different: a one-kanal house in DHA, a 5-marla house in Johar Town, a plaza on MM Alam Road and a society market all need a different kind of car shed. These are the designs we make most often, all fabricated at our Ferozepur Road workshop.',
        ],
        bullets: [
          'Cantilever car parking shade: the frame stands at the back, so there are no poles at the front of the car. Best for driveways and plazas where doors must open freely.',
          'Pole parking shed (4-post or 2-post): the simplest and strongest layout for open lawns, farmhouses and large parking lots.',
          'Wall mounted car shade: the fabric is fixed to your boundary or house wall, so no space is lost in narrow driveways and small porches.',
          'Car porch shade: a neat canopy over the porch of a house, matched to the front elevation.',
          'Double-side (butterfly) parking shade: one central row of columns covering cars on both sides, used for offices, hospitals and housing society parking.',
          'Multi-bay commercial parking sheds: long runs of shade for plazas, factories, schools and showrooms.',
        ],
        links: [
          { label: 'Cantilever car parking shades', href: '/cantilever-car-parking-shades' },
          { label: 'Car porch and wall mounted shades', href: '/car-porch-shades' },
          { label: 'Design ideas', href: '/blog/car-parking-shade-designs-pakistan' },
          { label: 'Car parking shed size calculator', href: '/car-parking-shed-size-calculator' },
        ],
      },
      {
        h2: 'Which car shed suits your Lahore house?',
        bullets: [
          'Kanal and 2-kanal houses in DHA, Bahria Town, Lake City and Valencia: a cantilever shade along the driveway keeps the front clear and looks clean against modern elevations.',
          '5 to 10 marla houses in Johar Town, Wapda Town, Model Town and Gulberg: a wall mounted or compact cantilever shade fits where poles would block the car door.',
          'Plazas and offices on Main Boulevard, MM Alam Road and Ferozepur Road: double-side or multi-bay parking sheds cover more cars per column.',
          'Factories and warehouses in Sundar, Kot Lakhpat and along Raiwind and Multan Road: heavy-duty pole parking sheds for staff cars, bikes and loading vehicles.',
          'Schools, hospitals and mosques: long walkway-style shades that cover parking and the path to the building together.',
        ],
      },
      {
        h2: 'Why fabric, not metal sheet, for Lahore’s summer',
        paras: [
          'A metal or fiberglass roof absorbs the sun and radiates heat onto the car. Our international-grade tensile fabric reflects most of the sunlight instead, so the space underneath stays noticeably cooler. The fabric is heat proof and waterproof, it is quiet in monsoon rain, and it designed for long service with basic care.',
          'Lahore’s smog season also matters: top-lacquered fabric sheds dust in the rain, so it keeps its colour longer than cheap cloth.',
        ],
        links: [
          { label: 'Tensile vs fiberglass vs polycarbonate', href: '/blog/tensile-vs-fiberglass-vs-polycarbonate-shades' },
          { label: 'How long a tensile shade lasts', href: '/blog/how-long-does-a-tensile-shade-last' },
          { label: 'Pre-monsoon car shade checklist', href: '/blog/monsoon-shade-checklist' },
          { label: 'کار پارکنگ شیڈ لاہور (اردو)', href: '/blog/car-parking-shade-lahore-urdu' },
        ],
      },
      {
        h2: 'We start from your car layout',
        paras: [
          'Before a quotation we need the layout: how many cars, where the frame can stand and how the doors and gate open. Our online calculator gives a rough idea of the space each design needs, and our engineer confirms it on site.',
        ],
        bullets: [
          'Number and size of cars, with room to open the doors fully.',
          'Wall mounted or freestanding: whether the boundary or house wall is sound enough to carry one side.',
          'Gate and driveway width, and any spot where you want no pole.',
          'Photos of the parking area sent on WhatsApp help us plan before the visit.',
          'Then we book the free site survey and send a written quotation.',
        ],
        links: [{ label: 'Car parking shed size calculator', href: '/car-parking-shed-size-calculator' }],
      },
      {
        h2: 'How big should a car parking shade in Lahore be?',
        paras: [
          'For one car plan about 3 m wide and 5.5 m deep; for two cars about 5.5 to 6 m wide and 5.5 m deep. Add overhang on the open side and keep clear height at 2.4 to 2.7 m on the low side so SUVs and vans fit under the fabric. Your driveway, gate and wall decide the final layout at the free site survey.',
        ],
        bullets: [
          '1 car: a wall mounted shade (no posts) if the house wall is sound, otherwise a slim 2-post frame.',
          '2 cars: a cantilever with posts on one side so both doors open freely, or a 4-post frame on an open lawn.',
          '3 or more cars: a cantilever row with posts along the back, or a double-side shade from a central spine for plazas and offices.',
          'Bikes and rickshaws: a separate low bay at the side keeps car doors clear.',
          'Slope and drainage: always toward the lawn or a drain, never toward the gate or the neighbour’s wall.',
        ],
        links: [
          { label: 'Car parking shade size guide', href: '/blog/car-parking-shade-size-guide' },
          { label: 'Car parking shed size calculator', href: '/car-parking-shed-size-calculator' },
          { label: 'Cantilever car parking shades', href: '/cantilever-car-parking-shades' },
        ],
      },
      {
        h2: 'How a car parking shade project runs in Lahore',
        bullets: [
          `Call or WhatsApp ${PHONE}. We book a free site survey anywhere in Lahore.`,
          'Our engineer measures the site, checks the wall, slab or ground where the frame will sit, and discusses designs and fabric colours with you.',
          'You receive a written quotation with the design. In DHA, Bahria Town and LDA schemes we prepare drawings for approval if needed.',
          `The steel frame is cut, welded and painted at our workshop (${LHR_WS}).`,
          'Our own team installs it on site. A standard residential shade is usually installed in a day.',
        ],
        links: [
          { label: 'DHA, LDA and CDA approval guide', href: '/blog/car-shade-approval-dha-lda-cda' },
          { label: 'Car parking shades in DHA Lahore', href: '/car-parking-shades-dha-lahore' },
          { label: 'Car parking shades in Bahria Town', href: '/car-parking-shades-bahria-town' },
        ],
      },
      {
        h2: 'What to check before you hire any car shade company in Lahore',
        bullets: [
          'Fabric brand and grade written in the quotation, not just “PVC”.',
          'Steel pipe size and thickness, and how the frame is painted or galvanized against rust.',
          'Foundation details: how deep, and how it is anchored to your wall or ground.',
          'Who fabricates: a company with its own workshop controls the welding and finish.',
          'Warranty on fabric and on steel, given in writing.',
        ],
        links: [{ label: 'How to choose a tensile shade company', href: '/blog/how-to-choose-a-tensile-shade-company' }],
      },

      {
        h2: 'Car parking shades in Gulberg, Lahore',
        paras: [
          'Gulberg mixes old kanal houses, newer apartments and busy commercial strips like MM Alam Road and Main Boulevard. Houses here often have a wide front lawn but a short driveway behind a high boundary wall, so a cantilever shade that stands at the back, or a wall mounted shade fixed to a strong boundary wall, keeps the gate area clear. For offices and restaurants on the commercial roads, parking is usually in front of the building, where long cantilever runs cover several cars without poles in the way of doors.',
          'Many Gulberg owners want the shade to match the elevation of the house, so we offer white, off-white and grey fabric with a clean, painted steel frame. We check the boundary wall, setbacks and underground lines during the free survey before any design is fixed.',
        ],
        links: [
          { label: 'Wall mounted car shade guide', href: '/blog/wall-mounted-car-shade-guide' },
          { label: 'Mosque shed in Lahore: planning guide', href: '/blog/mosque-shed-lahore' },
          { label: 'Restaurant rooftop shade guide', href: '/blog/restaurant-rooftop-tensile-shade' },
        ],
      },
      {
        h2: 'Car parking shades in Johar Town, Lahore',
        paras: [
          'Johar Town has a lot of 5, 10 and 1-kanal houses on fairly narrow plots, plus plazas and hospitals along the main boulevards. On a 5 or 10 marla house, the driveway is often only one car wide, so the choice is usually between a wall mounted shade and a compact 2-post shade that leaves room to open both doors. A light colour helps here because houses are close together and the shade is close to bedroom windows.',
          'We have also worked on commercial projects in Johar Town, including the tensile entrance canopy at Emporium Plaza. For plazas, the same cantilever and walkway systems can cover visitor parking and the path to the entrance.',
        ],
        links: [
          { label: 'Car shade size guide', href: '/blog/car-parking-shade-size-guide' },
          { label: 'Pole parking shed: 2-post vs 4-post', href: '/blog/pole-parking-shed-guide' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Lahore mein 2 gaariyon ke liye car parking shade kitna bara chahiye?',
        answer: 'Do gaariyon ke liye aam tor par takreeban 5.5 se 6 meter chaura aur 5.5 meter gehra shade chahiye, aur khuli taraf thora overhang. Aap ke gate aur driveway ke hisaab se final naap free site survey mein confirm hoti hai. Call 0302 4001063.',
      },
      {
        question: 'Is a tensile parking shed better than a chadar (metal sheet) shed in Lahore?',
        answer: 'For car parking it usually is: coated PVC fabric is waterproof, does not rust and is much quieter than metal sheet in rain. A chadar shed can still suit a store or workshop, so tell us what will sit under the roof at the free survey.',
      },
      {
        question: 'Can a parking shed be built in front of a shop or plaza without closing the business?',
        answer: 'Often yes. The frame is fabricated at our workshop, and site work can be planned bay by bay so part of the parking stays open. Posts, access and any permission needed are checked at the survey.',
      },
      {
        question: 'Andhi ya tez barish ke baad parking shed mein kya check karein?',
        answer: 'Dekhein ke fabric par paani jama na ho, koi kinara ya cable dheeli na ho, aur base plate ya bolt hil na rahe hon. In mein se kuch nazar aaye to 0302 4001063 par call karein, khud upar na charhein.',
      },
      {
        question: 'Do you build parking shades for hotels in Lahore?',
        answer: 'Yes. We plan a covered drop-off and parking rows for hotels and guest houses, starting with a free site survey and a written quotation before any work begins.',
      },
      {
        question: 'Car parking shade ki warranty kitni hoti hai?',
        answer:
          'Structural warranty up to 15 saal tak hoti hai. Exact shartein written quotation mein likhi jati hain.',
      },
      {
        question: 'Where can the posts go on my Lahore driveway?',
        answer:
          'On a narrow driveway a wall-mounted or cantilever shed keeps the entrance clear of posts. A freestanding 4-post shed suits an open lawn or wide frontage. We mark post positions around your gate and door swing at the free survey.',
      },
      {
        question: 'Lahore mein car parking shade kitne din mein lag jata hai?',
        answer:
          'Site survey ke baad design final hote hi frame hamari Ferozepur Road workshop mein tayyar hota hai, aur ghar ka aam shade site par aksar ek din mein lag jata hai. Sahi waqt survey ke baad quotation mein likh kar dete hain.',
      },
      {
        question: 'Wall mounted car shade aur pole parking shed mein kya farq hai?',
        answer:
          'Wall mounted shade aap ki deewar ke saath fix hota hai, is liye tang driveway mein jagah bachti hai. Pole parking shed apne poles par khara hota hai aur khuli jagah, lawn ya bari parking ke liye behtar hai.',
      },
      {
        question: 'Do you cover all areas of Lahore?',
        answer:
          'Yes. We work across Lahore, including DHA, Bahria Town, Gulberg, Johar Town, Model Town, Lake City, Valencia, Wapda Town, Cantt and the industrial areas, with a free site survey everywhere.',
      },
      {
        question: 'Kya aap dome shed, hyper shed aur folding shade bhi banate hain?',
        answer:
          'Dome, hyper aur pyramid shapes hum banate hain. Folding shade ke liye survey mein batayein; hum imaandari se bata dete hain ke aap ki jagah ke liye fixed ya folding design behtar hai.',
      },
    ],
  },

  '/car-parking-shades-islamabad': {
    sections: [
      {
        h2: 'Which car parking shade is best for an Islamabad house?',
        paras: [
          'For most Islamabad houses the best car parking shade is a waterproof PVC fabric shade on a steel frame: wall mounted where a solid wall and a narrow driveway leave no room for posts, cantilever where the front should stay open, and pole supported where several cars or a farmhouse yard need covering. Slope, fabric tension and foundations matter as much as the shape, because of monsoon rain, hail and wind.',
        ],
        links: [
          { label: 'Wall mounted car shade guide', href: '/blog/wall-mounted-car-shade-guide' },
          { label: 'Pole parking shed guide', href: '/blog/pole-parking-shed-guide' },
        ],
      },
      {
        h2: 'Types of car parking shades we build in Islamabad',
        paras: [
          `All Islamabad shades are fabricated at our own workshop at ${ISB_WS}, and installed by the same team. The most requested designs in the capital are:`,
        ],
        bullets: [
          'Cantilever car parking shade with no front poles, for houses in the F, E and G sectors and for office drop-offs.',
          'Pole parking shed for farmhouses in Chak Shahzad, Park Road and Bani Gala, and for large open parking.',
          'Wall mounted car shade for narrow driveways where a pole would block the car door.',
          'Car porch shade designed to match the front elevation, popular in DHA Islamabad and Bahria Town.',
          'Double-side and multi-bay parking sheds for offices, hospitals, schools and housing societies.',
        ],
        links: [
          { label: 'Cantilever car parking shades', href: '/cantilever-car-parking-shades' },
          { label: 'Car porch and wall mounted shades', href: '/car-porch-shades' },
        ],
      },
      {
        h2: 'Built for Islamabad weather: rain, hail and Margalla wind',
        paras: [
          'Islamabad gets heavier rain than Lahore and occasional spring hail, and gusts come down off the Margalla Hills. We give the fabric a proper slope and higher tension so water and hail slide off instead of collecting, and size the frame and anchors for wind.',
          'The fabric is international grade, heat proof and waterproof, and the structure carries a structural warranty of up to 15 years. Unlike fiberglass sheet, it does not crack in winter cold or under hail.',
        ],
        links: [{ label: 'Can tensile shades survive storms?', href: '/blog/can-tensile-shades-survive-storms' }],
      },
      {
        h2: 'Which shade suits your Islamabad property?',
        bullets: [
          'F-6, F-7, F-8, F-10 and F-11 houses: a slim cantilever or wall mounted shade that keeps the elevation clean.',
          'E-7, E-11, G-10, G-11, G-13 and G-15: compact cantilever or 2-post shades for one or two cars.',
          'DHA Islamabad and Bahria Town: porch and cantilever designs drawn to suit society rules.',
          'Gulberg Greens, Chak Shahzad and Park Road farmhouses: pole parking sheds for several cars, tractors and SUVs.',
          'Blue Area offices, I-9 and I-10 industrial units: multi-bay parking and loading-area shades.',
        ],
      },
      {
        h2: 'Car parking sheds for plazas and offices in Islamabad',
        paras: [
          'For plazas, offices, hospitals and schools in Blue Area, I-8, I-9, I-10 and along the Expressway, the usual choice is a row of bays on one line of columns. A double cantilever puts the columns in the middle so cars park on both sides with no front posts to hit, and a multi-bay 4-post shed suits long open parking where posts are not a problem.',
          'We plan the bays from your parking layout: number of cars, driving aisle, entry and exit, light poles and drains. The low edge of each bay falls towards a drain so monsoon water does not run into the aisle. Work can be done in stages so part of the parking stays open, and the survey and fabrication run from our Islamabad workshop near Suzuki Stop, G-12/4.',
        ],
        bullets: [
          'Double cantilever: columns on the centre line, cars on both sides.',
          'Single cantilever along a boundary wall: one row of cars, open front.',
          'Multi-bay 4-post shed: long rows in open parking lots.',
          'Society and apartment parking: shared bays planned with the management.',
        ],
        links: [
          { label: 'Parking shades for offices and plazas in Islamabad', href: '/blog/commercial-parking-shades-islamabad' },
          { label: 'Apartment and society parking shade guide', href: '/blog/apartment-society-parking-shade-guide' },
          { label: 'Car parking shed size calculator', href: '/car-parking-shed-size-calculator' },
        ],
      },
      {
        h2: 'CDA and society approvals',
        paras: [
          'In CDA sectors, DHA Islamabad and Bahria Town, a permanent structure in front of the house can need permission and must respect setback and height rules. We design within these rules and prepare drawings when an application is needed.',
        ],
        links: [{ label: 'DHA, LDA and CDA approval guide', href: '/blog/car-shade-approval-dha-lda-cda' }],
      },

      {
        h2: 'Car parking shades in the F-sectors, Islamabad',
        paras: [
          'Houses in F-6, F-7, F-8, F-10 and F-11 usually sit on large plots with green frontages, and CDA rules on frontage and setbacks matter. A cantilever or arch cantilever shade placed inside the boundary keeps the front clear and suits the clean look of these sectors. One of our own projects is an arch cantilever driveway canopy in F-7/2.',
          'The F-sectors get heavy monsoon rain and occasional hail, so we keep a clear slope on the fabric and high tension so water and hailstones run off instead of collecting. The fabric is waterproof coated PVC or PVDF in a light colour.',
        ],
        links: [
          { label: 'Car shade approval: DHA, LDA, CDA', href: '/blog/car-shade-approval-dha-lda-cda' },
          { label: 'Cantilever car parking shades', href: '/cantilever-car-parking-shades' },
        ],
      },
      {
        h2: 'Car parking shades in DHA Islamabad',
        paras: [
          'DHA Islamabad phases have newer houses with planned driveways and society rules about what can be built in front of the house. Before starting we check the society’s current requirements with the owner, and design the shade to stay within the plot line. Two-car cantilever shades and wall mounted shades are the most common choices for DHA houses, because they keep the driveway open and look neat from the street.',
          'For commercial areas and society markets, longer runs of cantilever or 4-post shades cover rows of cars. Our Islamabad workshop in G-12/4 handles the survey, fabrication and installation.',
        ],
        links: [
          { label: 'Double car shade size guide', href: '/blog/car-parking-shade-size-guide' },
          { label: 'Hail and storm resistance', href: '/blog/can-tensile-shades-survive-storms' },
          { label: 'Parking shades for offices and plazas', href: '/blog/commercial-parking-shades-islamabad' },
          { label: 'Double car shade size for SUVs', href: '/blog/double-car-shade-size-guide' },
        ],
      },
      {
        h2: 'Islamabad mein survey kaise hota hai',
        paras: [
          'Survey ke liye hamari team G-12/4 workshop se Islamabad ke ghar ya plaza par aati hai, aur ye bilkul free hai. Hum driveway ki chaurai aur lambai, gate ka khulna, gaari ki height aur barish ka pani kahan jayega, sab naap kar dekhte hain.',
          'Survey ke baad aapko likhi hui quotation milti hai, jis mein fabric, steel ki spec aur kaam ka scope shamil hota hai, taake aap dusri quotations ke saath line by line muqabla kar sakein.',
        ],
        links: [
          { label: 'What decides the price', href: '/car-parking-shade-price' },
          { label: 'Tensile structures Islamabad', href: '/tensile-structures-islamabad' },
        ],
      },
      {
        h2: 'Before the survey: what to measure at an Islamabad house',
        paras: [
          'A few measurements before our visit make the first drawing much closer to final. Measure the driveway width wall to wall, the depth from the gate to the porch or house wall, and the gate opening and swing. Note where the main drain, gas meter, water tank and any underground lines run, because cantilever columns sit at the back and their footings go deep.',
          'In Islamabad, also look at where rain water will go. A waterproof PVC shade over a two-car driveway collects a lot of water in a monsoon downpour, so the low edge should fall towards a drain or lawn, not the gate or the neighbour’s wall. On sloping plots in E-11, Bani Gala and parts of DHA, the column heights are set so the fabric keeps a proper fall despite the slope.',
        ],
        bullets: [
          'Driveway width, depth and gate opening.',
          'Cars to cover now and later, including SUVs and double cabins.',
          'Position of drains, meters and underground lines.',
          'Where rain water can safely run off.',
          'Society or CDA rules that apply to your plot.',
        ],
        links: [
          { label: 'Hail proof car shades in Islamabad', href: '/blog/hail-proof-car-shade-islamabad' },
          { label: 'What a PVC tensile shade should include', href: '/blog/pvc-tensile-shade-explained' },
          { label: 'Car shade approval: DHA, LDA, CDA', href: '/blog/car-shade-approval-dha-lda-cda' },
        ],
      },
      {
        h2: 'Summer heat, winter leaves and after-storm care in Islamabad',
        paras: [
          'A shade needs little work, but a few checks keep water running off and the fabric tight. In summer, a light coloured roof reflects more sun and open sides let hot air leave. In tree-lined sectors, clear leaves and branches before they hold water on the fabric.',
        ],
        bullets: [
          'Wash dust and leaves off with water and a soft brush; avoid sharp tools and harsh chemicals.',
          'After hail or strong wind, look for pooled water, a loose edge or cable and movement at the base plates.',
          'Keep tree branches clear so they do not rub the fabric in wind.',
          'Have the fabric tension and fixings checked if you see sagging.',
        ],
        links: [
          { label: 'Tensile shade maintenance guide', href: '/blog/tensile-shade-maintenance-guide' },
          { label: 'Monsoon shade checklist', href: '/blog/monsoon-shade-checklist' },
        ],
      },
      {
        h2: 'What to check in a car parking shade quotation',
        paras: ['Compare written quotations line by line, so two offers for the same driveway really cover the same work.'],
        bullets: [
          'Number of cars, covered width and depth, and clear height at the low edge.',
          'Fabric type and weight, and the colour.',
          'Steel sections, paint or rust protection, and foundation or wall fixing details.',
          'Where rain water will fall, and whether a gutter is included.',
          'What the warranty covers: our structural warranty is up to 15 years.',
        ],
        links: [{ label: 'What changes a car parking shade price', href: '/car-parking-shade-price' }],
      },
      {
        h2: 'Size planning before you ask for a quote',
        paras: [
          'Pehle car bay ki lambai aur chaurai naap lein, phir sabse lambi gaari ki height dekhein. Parking shed size calculator se pehla andaza mil jata hai, aur engineer free survey par use confirm karta hai.',
        ],
        links: [
          { label: 'Parking shed size calculator', href: '/car-parking-shed-size-calculator' },
          { label: 'Car parking shade size guide', href: '/blog/car-parking-shade-size-guide' },
        ],
      },
      {
        h2: 'Tensile parking shed or steel sheet shed in Islamabad?',
        paras: [
          'Both are a steel frame with a different roof, so compare how each roof handles sun, rain, hail and wind on your own plot. A tensioned PVC fabric roof is waterproof and heat proof, sheds water on a clear slope and can be shaped to the house front; a flat sheet roof can radiate heat onto the car in summer.',
        ],
        bullets: [
          'Hail and Margalla gusts: ask how the fabric is tensioned and what foundation and anchor bolts the quotation includes.',
          'Summer heat: ask the roof colour and finish, since light colours reflect more sun.',
          'Quotation: it should name the fabric, steel sections, paint and foundation so two offers compare like for like.',
        ],
        links: [
          { label: 'Can tensile shades survive storms?', href: '/blog/can-tensile-shades-survive-storms' },
          { label: 'Tensile structures in Islamabad', href: '/tensile-structures-islamabad' },
          { label: 'Pole parking shed guide', href: '/blog/pole-parking-shed-guide' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a tensile parking shed in Islamabad?',
        answer:
          'A tensile parking shed is a steel frame with a tensioned PVC coated fabric roof that is waterproof and heat proof. It suits Islamabad because the sloped, tight fabric sheds rain and hail, and our engineer checks the wall, ground and wind at a free site survey before the design is fixed.',
      },
      {
        question: 'Islamabad ke ghar ke liye tensile shed behtar hai ya sheet wala shed?',
        answer:
          'Agar halka rang, achi shape aur kam garmi chahiye to PVC tensile fabric shed theek rehta hai. Survey mein engineer deewar, driveway aur Margalla ki hawa ka rukh dekh kar batata hai ke aap ki jagah ke liye kaun sa design sahi hai.',
      },
      {
        question: 'Parking shed ya parking shade mein kya farq hai?',
        answer:
          'Koi bada farq nahi: dono lafz ek hi cheez ke liye use hote hain, yaani gaari ke liye covered bay. Hum dono naam istemal karte hain, aur aapke liye asal faisla size aur design se hota hai.',
      },
      {
        question: 'Do I need CDA or society approval for a car parking shade in Islamabad?',
        answer:
          'It depends on the sector or society and on whether the shade is inside the plot line. In CDA sectors, DHA Islamabad and Bahria Town, permanent structures in front of the house can need permission and must respect setback and height rules. We check this with you at the survey and prepare drawings when an application is needed.',
      },
      {
        question: 'Islamabad mein site survey kaise hota hai?',
        answer:
          `Survey free hai aur hamari G-12/4 workshop se hota hai. Engineer driveway naapta hai, columns ki jagah aur pani ke nikas ka point dekhta hai aur fabric samples dikhata hai. Waqt tay karne ke liye ${PHONE} par call ya WhatsApp karein.`,
      },
      {
        question: 'Islamabad mein aap ki workshop kahan hai?',
        answer: `Hamari Islamabad workshop ${ISB_WS} par hai. Islamabad aur Rawalpindi ka survey, fabrication aur installation yahin se hota hai.`,
      },
      {
        question: 'Kya car parking shade Islamabad ki barish aur olay (hail) bardasht kar leta hai?',
        answer:
          'Ji haan. Fabric ko sahi dhalwan aur zyada tension ke saath lagaya jata hai taake pani aur olay ruk na sakein, aur fabric waterproof hai. Fiberglass ki tarah olon se toot ta nahi.',
      },
      {
        question: 'Office ya plaza ki parking ke liye kaun sa shed behtar hai?',
        answer:
          'Agar parking dono taraf ho to double cantilever shed behtar hai, kyun ke columns beech mein aate hain aur aage koi pole nahi hota. Khuli lambi parking ke liye multi-bay 4-post shed theek rehta hai. Free site survey mein cars, aisle aur drain dekh kar layout aur written quotation di jati hai.',
      },
      {
        question: 'Do you install car shades in Rawalpindi too?',
        answer:
          'Yes. Rawalpindi, including Bahria Town, DHA Rawalpindi, Cantt, Saddar and Chaklala, is served from our Islamabad workshop with a free site survey.',
      },
      {
        question: 'Heat proof aur waterproof shade mein kaun sa fabric hota hai?',
        answer:
          'Coated PVC ya PVDF fabric waterproof bhi hota hai aur garmi bhi wapas phenkta hai. HDPE net dhoop rokta hai lekin barish ka pani guzarne deta hai. Hamara international fabric heat proof aur waterproof hai.',
      },
      {
        question: 'Islamabad ki garmi mein car shade ke neeche gaari thandi rehti hai?',
        answer:
          'Shade seedhi dhoop rokta hai, is liye gaari khuli dhoop ke muqable mein kaafi kam garam hoti hai. Light colour fabric, khuli sides aur munasib height se garam hawa nikalti rehti hai.',
      },
      {
        question: 'How do I look after a car parking shade after a hailstorm?',
        answer:
          'Check from the ground for pooled water, tears, a loose edge or cable and any movement at the base plates. Do not climb on the fabric. If you see a problem, call us for a check before the next rain.',
      },
    ],
  },

  '/car-parking-shades-karachi': {
    sections: [
      {
        h2: 'What is a tensile shade, and does it suit Karachi?',
        paras: [
          'A tensile shade is a roof of PVC coated fabric pulled tight over a steel frame. It keeps direct sun and rain off cars, bikes and walkways, and because the fabric is light, the frame can be slim with fewer posts. It suits Karachi when the frame is protected against salt air and the fabric is tensioned and sloped so sea breezes do not make it flap and rinse water does not sit on it.',
          'Compared with a flat metal sheet roof, a tight fabric roof is lighter on the frame, quieter in rain and easier to rinse. It is not a solid concrete roof, so in severe storms it depends on correct tension and anchoring, and we explain how your site\'s exposure affects the design at the survey.',
        ],
        bullets: [
          'Fabric: international grade PVC, waterproof and heat proof, welded and tensioned to the pattern.',
          'Frame: steel with a corrosion-resistant coating system and fixings chosen for coastal air.',
          'Shape: a sloped or curved roof with a defined low edge, never a flat or slack sheet.',
          'Cover: house frontages, apartment lanes, offices, showrooms and staff parking.',
        ],
        links: [
          { label: 'Tensile shade structures in Lahore', href: '/tensile-structures-lahore' },
          { label: 'Tensile shade structures in Islamabad', href: '/tensile-structures-islamabad' },
          { label: 'What is a tensile structure?', href: '/blog/what-is-a-tensile-structure' },
        ],
      },
      {
        h2: 'What salt air and humidity do to a parking shed',
        paras: [
          'Near the sea the air carries fine salt and a lot of moisture. On a car parking shed the damage starts at the steel: salt settles on the frame, damp keeps it wet overnight, and any scratch or weak spot in the coating becomes the first place rust appears. The fabric itself is not what rusts, so a shed in a coastal city is mostly won or lost on the frame, the coating and the fixings.',
          'Humidity also lets dirt and mildew sit on the roof, which is why a sloped, tensioned fabric that drains well and can be rinsed is a better choice than a flat or slack one.',
        ],
        bullets: [
          'Frame: a corrosion-resistant coating on every steel member, including cut ends, welds and the inside of tubes.',
          'Fixings: bolts, base plates and edge fittings chosen for coastal air, not plain plated hardware.',
          'Water paths: details that let water drain away so it does not sit in joints and corners.',
          'Washing: a simple routine of rinsing salt off the fabric and frame with fresh water.',
        ],
      },
      {
        h2: 'Coating and fixing details we specify for a coastal site',
        paras: [
          'We write the coating and the fixing material into the quotation so you can compare it line by line with any other offer. Cheaper sheds often differ exactly here: the frame looks the same on day one, but the coating system and the bolts are different.',
          'Ask for these points in any Karachi quotation, ours included.',
        ],
        bullets: [
          'What coating is applied to the steel, and whether it covers welds and the cut ends.',
          'What grade of bolts, anchor bolts and cable fittings is used, and where stainless parts are fitted.',
          'How the base plate is isolated from standing water and tied to the footing.',
          'Who touches up damaged coating after installation, and how.',
        ],
        links: [
          { label: 'Galvanized vs painted steel frames', href: '/blog/galvanized-vs-painted-steel-frame' },
          { label: 'Coastal Karachi car shade guide', href: '/blog/car-shade-karachi-coastal-guide' },
        ],
      },
      {
        h2: 'Wind in Karachi and how the shade is held down',
        paras: [
          'Sea winds can be steady and strong, and a roof is pulled upward as well as pushed sideways. The fabric must be tensioned so it does not flap, the edge cables must be sound, and the columns and footings must be sized for uplift as well as weight. We confirm the footing design on site, because the ground and the neighbouring buildings change how the wind reaches your driveway.',
          'On a rooftop or an open plot the exposure is higher than in a walled lane, and we treat the two differently.',
        ],
        links: [{ label: 'Foundation and footing guide', href: '/blog/car-shade-foundation-guide' }],
      },
      {
        h2: 'Quotation checklist for Karachi',
        bullets: [
          'Number of cars, and the size of the largest one.',
          'Ground floor driveway, plot or rooftop, and how close the site is to the sea.',
          'Wall-mounted or freestanding, and the condition of the wall.',
          'Photos of the area and of any rust on existing metalwork nearby, which shows how the air treats steel there.',
          'Any society or building permission that applies; we can describe the structure so you can seek it.',
        ],
      },
      {
        h2: 'How the free survey works for a Karachi site',
        paras: [
          `We do not have a Karachi office or workshop. Frames and fabric are made at our Lahore workshop, and our crew travels to Karachi for the survey and installation. First we talk by phone and look at the photos you send on WhatsApp (${PHONE}), so the survey date and the timeline are confirmed before anyone travels.`,
          'At the visit we measure, check the wall or ground, note the exposure to wind and sea air and agree the coating and fixing specification with you. The written quotation follows.',
        ],
        links: [
          { label: 'Car parking shades in Lahore', href: '/car-parking-shades-lahore' },
          { label: 'Car parking shed size calculator', href: '/car-parking-shed-size-calculator' },
          { label: 'What decides the price', href: '/car-parking-shade-price' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a tensile shade and is it suitable for Karachi?',
        answer:
          'A tensile shade is a tight PVC coated fabric roof on a steel frame. It suits Karachi when the frame has a corrosion-resistant coating with fixings chosen for coastal air, and the roof has a clear slope and proper tension for sea breezes. Call 0302 4001063 for a free site survey.',
      },
      {
        question: 'Karachi mein tensile shade ke liye kaun si cheez sab se zaroori hai?',
        answer:
          'Frame ki corrosion protection, fixings, roof ka dhalwan aur fabric ki tension. Photos WhatsApp karein: 0302 4001063, design survey se pehle suggest ho jata hai aur survey free hai.',
      },
      {
        question: 'Will a car parking shed rust near the sea in Karachi?',
        answer:
          'Bare or lightly painted steel can rust quickly in salt air. A properly coated frame with fixings chosen for coastal air resists it far better, and rinsing off the salt now and then helps. The coating and fixing details are written in your quotation.',
      },
      {
        question: 'How is a shade held down in Karachi winds?',
        answer:
          'The fabric is tensioned, the edges are fixed with cables and fittings, and the columns sit on footings sized for uplift as well as weight. We check the ground and exposure at the survey before fixing the design.',
      },
      {
        question: 'Do you have an office in Karachi?',
        answer: `No. We work from our Lahore and Islamabad workshops and travel to Karachi after confirming the visit by phone. Call or WhatsApp ${PHONE}.`,
      },
      {
        question: 'Karachi mein samandar ki hawa se shed ko kya hota hai?',
        answer:
          'Namak aur nami se loha jaldi zang pakadta hai, isliye frame par achhi coating aur saltwater ke mutabiq bolts zaroori hain. Hum quotation mein coating aur fixing likh kar dete hain, aur survey se pehle aap ki photos WhatsApp par dekh lete hain.',
      },
    ],
  },

  '/car-parking-shades-rawalpindi': {
    sections: [
      {
        h2: 'Car parking sheds for Rawalpindi homes, shops and societies',
        paras: [
          `Rawalpindi projects are run from our Islamabad workshop at ${ISB_WS}, close enough for quick surveys and installation by our own crew.`,
        ],
        bullets: [
          'Bahria Town Phase 1–8 and DHA Rawalpindi: cantilever and porch shades designed to suit society rules.',
          'Saddar, Commercial Market and Satellite Town: shopfront and parking canopies for shops and plazas.',
          'Westridge, Chaklala and Askari housing: wall mounted shades for tighter driveways.',
          'Adyala Road, Chakri Road and GT Road: pole parking sheds for farmhouses, marquees and workshops.',
        ],
        links: [
          { label: 'Car parking shades in Bahria Town', href: '/car-parking-shades-bahria-town' },
          { label: 'Car parking shade in Peshawar', href: '/car-parking-shades-peshawar' },
          { label: 'Tensile structures in Rawalpindi', href: '/tensile-structures-rawalpindi' },
          { label: 'Industrial sheds in Rawalpindi', href: '/industrial-sheds-rawalpindi' },
          { label: 'Old shade? Fabric replacement guide', href: '/blog/tensile-fabric-replacement-guide' },
        ],
      },
      {
        h2: 'Which parking shed suits a Rawalpindi car: tensile, cantilever or pole shed?',
        paras: [
          'For most Rawalpindi homes and shops, a tensile parking shed (a steel frame with a tensioned PVC fabric roof) is the better fit, because it reflects more sun than a metal sheet roof, sheds rain and hail when it is sloped and tight, and can be shaped around a narrow plot. A pole parking shed still makes sense for a workshop, a farmhouse or a long row of vehicles where the lowest covered area matters more than the look.',
          'Whatever the name, these are the buyer questions that decide the design:',
        ],
        bullets: [
          'Width and depth of the space, and how many cars, SUVs or vans must fit with room to open the doors.',
          'Height of the tallest vehicle, so posts and the low edge of the roof never get in the way.',
          'Cantilever (one side of posts, open driveway) or four-post: a cantilever keeps the entry free, a four-post suits an open yard.',
          'Rain and hail: a visible slope and a clear water outlet, so water does not run onto the gate, the wall or the neighbour.',
          'Wind: footings and anchor bolts sized for gusts on an open plot, not only for the weight of the roof.',
          'Summer heat: light fabric colours, a high roof and a gap at the top so hot air can leave.',
          'Society rules: in Bahria Town, DHA or Askari housing, ask the society office about roof height, colour and boundary distance before the survey.',
        ],
        links: [
          { label: 'Cantilever car parking shades', href: '/cantilever-car-parking-shades' },
          { label: 'Car parking shade size guide', href: '/blog/car-parking-shade-size-guide' },
          { label: 'Pole parking shed guide', href: '/blog/pole-parking-shed-guide' },
          { label: 'Car parking shades in Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Free car parking shed size calculator', href: '/car-parking-shed-size-calculator' },
        ],
      },
      {
        h2: 'What to have ready before the Rawalpindi site survey',
        bullets: [
          'Photos of the driveway, gate and nearby walls, and a rough width and depth.',
          'The number and type of vehicles, including any van or double-cabin that is taller than a car.',
          'The side where rain or sun hits hardest and where water can safely run off.',
          'Any society rule or boundary limit you already know about.',
        ],
        paras: [
          `Send these on WhatsApp to ${PHONE}. We fabricate at our Islamabad workshop, survey free and give a written quotation after the visit.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'Tensile parking shed aur sheet wala shed mein kya farq hai?',
        answer: 'Tensile shed mein steel frame par tension wala PVC fabric lagta hai jo dhoop zyada wapas karta hai aur driveway ki shape ke mutabiq banta hai. Sheet shed workshop ya store ke liye theek hai. Free survey par engineer aap ki jagah dekh kar tay karta hai.',
      },
      {
        question: 'Which car parking shed is best for Rawalpindi weather?',
        answer: `A sloped, tightly tensioned PVC tensile shed on a steel frame with strong footings suits Rawalpindi: it handles summer sun, rain and the occasional hail, and a gutter keeps the driveway dry. Call ${PHONE} for a free survey.`,
      },
      {
        question: 'Rawalpindi mein car shed ka survey free hai?',
        answer: `Ji haan. Rawalpindi mein kahin bhi site survey free hai. Call ya WhatsApp karein: ${PHONE}.`,
      },
    ],
  },

  '/industrial-sheds-lahore': {
    sections: [
      {
        h2: 'Industrial sheds we build in Lahore',
        bullets: [
          'Factory sheds with wide clear spans for production lines, machines and overhead cranes.',
          'Warehouse sheds with high eaves, large doors and racking-friendly layouts.',
          'PEB (pre-engineered) steel buildings designed to use only as much steel as the loads need.',
          'Dairy and cattle sheds with height and ventilation for Lahore’s summer.',
          'Cold storage and insulated sheds with PU sandwich panels.',
          'Parking and loading-bay sheds for trucks, staff cars and bikes.',
        ],
        links: [
          { label: 'PEB vs conventional steel vs RCC', href: '/blog/peb-vs-conventional-steel-vs-rcc-sheds' },
          { label: 'Dairy farm shed design guide', href: '/blog/dairy-farm-shed-design-guide' },
          { label: 'Warehouse shed construction guide', href: '/blog/warehouse-shed-construction-guide' },
          { label: 'Factory shed design in Lahore', href: '/blog/factory-shed-design-lahore' },
          { label: 'Cold storage shed guide', href: '/blog/cold-storage-shed-guide' },
          { label: 'Sandwich panel vs PPGI roof', href: '/blog/sandwich-panel-vs-ppgi-roof' },
          { label: 'Extending an existing factory shed', href: '/blog/extend-existing-factory-shed' },
          { label: 'All industrial sheds', href: '/industrial-sheds' },
        ],
      },
      {
        h2: 'What decides the cost of an industrial shed in Lahore',
        paras: [
          'We don’t publish rates because two sheds of the same size can need very different steel. The quotation depends on:',
        ],
        bullets: [
          'Covered area, clear span (width without columns) and eave height.',
          'Crane loads, mezzanine floors or heavy equipment hanging from the roof.',
          'Roof and wall cladding: plain PPGI sheet or insulated PU sandwich panels.',
          'Soil and foundation design, and whether old foundations can be reused.',
          'Doors, ventilators, skylights, gutters and any expansion planned later.',
        ],
      },
      {
        h2: 'What to have ready before the site survey in Lahore',
        paras: [
          'A survey goes faster and the quotation is more accurate when the engineer knows how the shed will be used. If you have these details ready, share them on the first visit:',
        ],
        bullets: [
          'Plot size and the exact area to cover, with any boundary walls, existing columns or old foundations marked.',
          'Machine layout and the clear span you need without columns, so production lines and forklift aisles are not blocked.',
          'Overhead crane capacity and hook height, if a crane is planned now or later, because it changes the columns and runway beams.',
          'Truck and container access: the tallest vehicle that must enter, door widths and where loading will happen.',
          'Racking or stacking height for warehouses, which sets the eave height.',
          'Heat and ventilation needs for Lahore summers: ridge vents, turbo ventilators, skylights or insulated sandwich panels.',
          'Any estate or authority approval you need, so drawings can be prepared in the right format.',
          'Plans to extend later, so the end frames can be designed to take a future bay.',
        ],
        links: [
          { label: 'Iron (pipe) shed vs engineered steel structure', href: '/blog/iron-shed-vs-steel-structure' },
          { label: 'Motorcycle parking shed for factories and offices', href: '/blog/motorcycle-parking-shed-guide' },
          { label: 'Extending an existing factory shed', href: '/blog/extend-existing-factory-shed' },
        ],
      },
      {
        h2: 'How a shed project runs',
        bullets: [
          'Free site survey and discussion of your process, machines and stock.',
          'Structural design and drawings, ready for estate or authority approval.',
          `Fabrication at our Lahore workshop (${LHR_WS}), close to the Ferozepur Road and Kot Lakhpat industrial belt.`,
          'Foundations, erection, cladding and finishing on site by our own team.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Lahore mein factory shed ya warehouse shed ka quotation kaise milta hai?',
        answer: `Pehle free site survey hota hai jis mein area, span, height aur aap ki zaroorat dekhi jati hai. Phir design ke saath likhit quotation milta hai. Call ya WhatsApp: ${PHONE}.`,
      },
      {
        question: 'Do you build PEB steel buildings in Lahore?',
        answer:
          'Yes. We design and fabricate pre-engineered steel buildings for factories, warehouses and cold stores in Lahore and across Punjab, with fabrication at our Ferozepur Road workshop.',
      },
      {
        question: 'Survey se pehle factory shed ke liye kya maloomat tayyar rakhein?',
        answer:
          'Plot ka size, machines ka layout, kitna span bina column ke chahiye, crane ho to us ki capacity, sab se oonchi truck ki height aur aage extension ka plan. In se engineer sahi design aur likhit quotation de sakta hai.',
      },
    ],
  },

  '/industrial-sheds-islamabad': {
    sections: [
      {
        h2: 'Industrial and farm sheds we build around Islamabad',
        bullets: [
          'Warehouses and stores in I-9, I-10 and on the city outskirts.',
          'Workshops with wide doors and clear height for vehicles and machinery.',
          'Cold storage sheds enclosed with insulated PU sandwich panels.',
          'Dairy, poultry and equipment sheds on farms around Islamabad and the Rawalpindi district.',
          'Steel structures for schools, sports halls and parking.',
        ],
        links: [
          { label: 'Industrial sheds in Rawalpindi', href: '/industrial-sheds-rawalpindi' },
          { label: 'Dairy farm shed design guide', href: '/blog/dairy-farm-shed-design-guide' },
          { label: 'Cold storage shed guide', href: '/blog/cold-storage-shed-guide' },
          { label: 'Extending an existing factory shed', href: '/blog/extend-existing-factory-shed' },
        ],
      },
      {
        h2: 'What decides the cost of a shed in Islamabad',
        bullets: [
          'Area, span, eave height and roof slope.',
          'Roof sheet thickness chosen with rain and hail in mind, or insulated panels.',
          'Wind bracing and anchor bolts for open plots.',
          'Foundations for the soil on your plot.',
        ],
        paras: [`Every quotation follows a free site survey. Our Islamabad workshop is at ${ISB_WS}.`],
      },
    ],
    faqs: [
      {
        question: 'Islamabad ke bahar bhi shed banate hain?',
        answer:
          'Ji haan. Islamabad ke ird gird, Rawalpindi district aur Pakistan mein kahin bhi shed bana sakte hain. Survey ke liye 0302 4001063 par rabta karein.',
      },
    ],
  },

  '/tensile-structures-lahore': {
    sections: [
      {
        h2: 'Tensile structures we build in Lahore',
        bullets: [
          'Car parking shades and long-span parking sheds.',
          'School assembly and play-area shades.',
          'Mosque courtyard (sahn) shades.',
          'Rooftop restaurant, café and food court canopies.',
          'Swimming pool shades for homes, clubs and hotels.',
          'Walkway and entrance canopies for hospitals, offices and plazas.',
          'Tensile marquee structures for wedding venues.',
          'Padel, futsal and sports court shades.',
        ],
        links: [
          { label: 'Swimming pool shades', href: '/swimming-pool-shades' },
          { label: 'Tensile marquee structures', href: '/tensile-marquee-structures' },
          { label: 'Padel court shades', href: '/padel-court-shades' },
        ],
      },
      {
        h2: 'Choosing the right fabric',
        paras: [
          'For most Lahore projects we recommend a coated PVC or PVDF membrane: heat proof and waterproof, on a steel frame backed by our structural warranty of up to 15 years. HDPE shade cloth is a lighter, breathable option for play areas and nurseries, but it is not waterproof. We show you samples during the survey.',
        ],
        links: [
          { label: 'PVC fabric shades', href: '/pvc-fabric-shades' },
          { label: 'PVC vs PVDF vs HDPE fabric', href: '/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric' },
        ],
      },
      {
        h2: 'Mosque, school and cafe roof sheds in Lahore',
        bullets: [
          'Mosque sheds: a high, well-ventilated fabric roof over the sahn keeps worshippers cool at Jumma and Eid, and the shade can be planned around existing minarets and wudu areas.',
          'School sheds: shade over assembly grounds, play areas and pick-up points. HDPE cloth is often chosen for play areas because it breathes; PVC for areas that must stay dry.',
          'Cafe roof sheds: rooftop and courtyard seating in Gulberg, MM Alam Road and Johar Town stays usable in summer and light rain, with hyper, pyramid or barrel-vault shapes for a distinctive look.',
        ],
        links: [
          { label: 'Mosque shade guide', href: '/blog/mosque-shade-guide' },
          { label: 'School shade guide', href: '/blog/school-shade-structures-guide' },
          { label: 'Restaurant rooftop shade guide', href: '/blog/restaurant-rooftop-tensile-shade' },
          { label: 'Tensile structures in Pakistan', href: '/tensile-structures' },
        ],
      },
      {
        h2: 'Planning a tensile shade in Lahore: height, slope and fixing points',
        paras: [
          'Three decisions shape every tensile shade in Lahore. First, height: in a 45°C June, hot air collects under a low roof, so for courtyards, school grounds and rooftop seating we keep the fabric well above head height and leave the sides open where possible so the air can move. Car parking shades can sit lower, as long as the low edge clears an SUV or a van.',
          'Second, slope and water: coated PVC and PVDF are waterproof, so the shape must send monsoon rain to planned points with a drain, gutter or open ground below. Hyper (twisted) and cone shapes shed water naturally; flat panels do not. Third, fixing points: on rooftops and old buildings we check whether the slab and parapets can carry the column loads and the wind uplift before fixing anything, and use separate base plates or a steel grid where they cannot.',
        ],
        bullets: [
          'Clear height chosen for the use: people, cars or vans.',
          'Water exit points shown on the drawing.',
          'Roof slab, parapet or wall checked before fixing.',
          'Fabric grade and colour agreed from samples at the survey.',
        ],
        links: [
          { label: 'Heat proof shade in Lahore', href: '/blog/heat-proof-shade-lahore' },
          { label: 'What a PVC tensile shade should include', href: '/blog/pvc-tensile-shade-explained' },
          { label: 'Dome, hyper and pyramid shapes explained', href: '/blog/tensile-shapes-explained' },
        ],
      },
      {
        h2: 'Which tensile shade shape suits your Lahore site?',
        paras: [
          'The shape is not only about looks: it decides where rain runs off, how much height the hot air gets and where the columns stand. These are the shapes we build most in Lahore and the places each one fits best. We sketch the chosen shape on your site plan at the free survey, so you can see the column positions and water points before anything is fabricated.',
        ],
        bullets: [
          'Hyper (twisted 4-point) shade: two high and two low corners, so rain runs to the low corners. Suits car porches, small courtyards, shop fronts and café seating.',
          'Cone shade: fabric pulled up to a central ring or mast, giving a high centre where hot air can escape. Suits school courtyards, mosque sahn areas and large lawns.',
          'Pyramid shade: four sides rising to one point, neat and symmetrical. Suits plaza entrances, food courts and rooftop seating.',
          'Barrel-vault shade: curved arches in a long run. Suits walkways, corridors between buildings and long rows of parking.',
          'Cantilever shade: columns at the back only, so nothing stands in front. Suits driveways, plaza parking and rooftops where the front edge must stay open.',
          'Shade sails (triangles): lighter panels fixed to walls or posts. Suit swimming pools, play areas and small rooftop corners; HDPE cloth breathes, PVC keeps the area dry.',
        ],
        links: [
          { label: 'Shade for a rooftop water tank and inverter', href: '/blog/rooftop-water-tank-solar-inverter-shade' },
          { label: 'Shop front awning shade guide', href: '/blog/shop-front-awning-shade-guide' },
          { label: 'Apartment and society parking shades', href: '/blog/apartment-society-parking-shade-guide' },
        ],
      },
      {
        h2: 'Tensile shade care in Lahore: storms, hail, smog and repairs',
        paras: [
          'A tensile shade stays reliable when it stays tight. In a June dust storm a loose panel flutters and chafes at corners and edges, while a correctly tensioned one holds its curve. In monsoon rain or hail the slope clears water and ice from the fabric; if a puddle forms, the tension or the shape needs attention.',
        ],
        bullets: [
          'Before summer and before monsoon: check corner plates, cables, bolts and base plates, and clear leaves from drain points.',
          'After a dust storm or hail: look for new sagging, a torn seam, a shifted column or water standing in the fabric.',
          'Smog season: rinse with plain water and a soft brush; avoid sharp tools and harsh chemicals on the coating.',
          'Repairs: a small tear should be seen early, because wind can widen it. Re-tensioning, patching or replacing the fabric on a sound frame is decided after inspection.',
        ],
        links: [
          { label: 'Tensile shade maintenance guide', href: '/blog/tensile-shade-maintenance-guide' },
          { label: 'Tensile fabric replacement guide', href: '/blog/tensile-fabric-replacement-guide' },
        ],
      },
      {
        h2: 'Questions to settle before you order a tensile shade',
        bullets: [
          'What must fit underneath, and how high is the tallest vehicle or doorway?',
          'Must the area stay dry (coated PVC or PVDF), or is airflow and shade enough (HDPE cloth)?',
          'Where can columns or wall fixings go without blocking a gate, drain or underground line?',
          'Does your housing society or building owner need a drawing before work starts?',
          'Does the written quotation list fabric, steel, finish, foundations, drainage, warranty terms and exclusions?',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a tensile shed?',
        answer:
          'A tensile shed is another name for a tensile shade: PVC coated fabric pulled tight over a steel frame. In Lahore it is used over car parking, porches, lawns, schools and commercial entrances, and it stays cooler and quieter in rain than a sheet roof.',
      },
      {
        question: 'Is a tensile shade the same as a tensile structure?',
        answer:
          'A tensile shade is the smaller, common form of a tensile structure, with the same tensioned fabric on a steel frame. Larger tensile structures cover entrances, pools and event areas.',
      },
      {
        question: 'Lahore mein ghar ke courtyard ya chhat ke liye kaun si tensile shade shape behtar hai?',
        answer:
          'Chhote courtyard, porch ya chhat ke kone ke liye hyper (twisted) shape aksar behtar rehti hai, kyunke barish ka pani do neeche wale konon se nikal jata hai aur kam columns lagte hain. Bari jagah, jaise school ya masjid ke sahn, ke liye cone shape achhi hai kyunke beech mein oonchai zyada hoti hai aur garam hawa nikal jati hai. Hamare engineer free site survey par aap ki jagah dekh kar shape aur columns ki jagah batate hain.',
      },
      {
        question: 'Do you make tensile shades in Lahore?',
        answer:
          `Yes. We design and build tensile shades in Lahore for homes, car parks, schools, mosques, restaurants and offices. The steel is fabricated at our workshop at ${LHR_WS}, and the site survey is free.`,
      },
      {
        question: 'Tensile shed aur tensile structure mein kya farq hai?',
        answer:
          'Dono ek hi cheez ke naam hain: steel frame par khinch kar lagaya gaya fabric. Log chhoti cheez (car shade, porch) ko aksar \"tensile shed\" kehte hain aur bare roof ya canopy ko \"tensile structure\".',
      },
      {
        question: 'Does a tensile shade hold up in Lahore dust storms and hail?',
        answer:
          'A tensile shade designed for its site, with sound footings and correct tension, is built to take wind and to let rain and hail run off. No roof is immune to very large hail or flying debris, so inspect it after a severe storm.',
      },
      {
        question: 'Can a torn tensile shade be repaired without replacing the frame?',
        answer:
          'Often yes: if the steel frame and foundations are sound, the fabric can be patched, re-tensioned or replaced on its own. An inspection decides which is sensible.',
      },
      {
        question: 'Tensile shade ki safai aur dekh bhaal kaise karein?',
        answer:
          'Saada pani aur naram brush se saal mein chand dafa dhoyein, monsoon se pehle nikasi saaf karein, aur fabric dheela lage to tension check karwayein.',
      },
      {
        question: 'Survey mein kya dekha jata hai?',
        answer:
          'Engineer site ki photo, area, clear height, columns ki possible jagah aur drainage ka rukh dekhta hai. Ye maloomat ke baad written quotation banti hai, jis mein layout likha hota hai.',
      },
    ],
  },

  '/tensile-structures-islamabad': {
    sections: [
      {
        h2: 'Short answer: tensile structures in Islamabad',
        paras: [
          'We design and build tensile fabric structures in Islamabad using international-grade PVC fabric on a steel frame. Every job starts with a free site survey and a written quotation, and the shape, size and fabric are fixed after we see your site.',
        ],
        links: [
          { label: 'Hotel and guest house parking shade', href: '/blog/hotel-guest-house-parking-shade' },
          { label: 'Bus and van shelter shades', href: '/blog/bus-and-van-shelter-shades' },
        ],
      },
      {
        h2: 'Checks before a tensile shade in Islamabad',
        paras: [
          'Before the frame is fixed, confirm the column or wall positions, the drainage path to a gutter or drain, and which direction the afternoon sun hits the area. These three checks decide most of the layout, and we review them together at the survey.',
        ],
      },
      {
        h2: 'Tensile structures we build in Islamabad',
        bullets: [
          'Office, embassy and hotel drop-off canopies.',
          'Farmhouse parking and outdoor event shades.',
          'School courtyards and play areas.',
          'Restaurant terraces and rooftop canopies.',
          'Swimming pool shades and walkway covers.',
          'Padel and sports court canopies.',
        ],
        links: [
          { label: 'Car parking shades in Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Padel court shades', href: '/padel-court-shades' },
          { label: 'Swimming pool shade guide', href: '/blog/swimming-pool-shade-guide' },
          { label: 'Hospital parking and walkway shades', href: '/blog/hospital-parking-and-walkway-shades' },
        ],
      },
      {
        h2: 'Tensile fabric vs polycarbonate vs steel sheet in Islamabad',
        bullets: [
          'Tensile PVC or PVDF fabric: light, reflects much of the sun’s heat, quiet in rain, and sheds hail when it is tensioned and sloped correctly. It needs occasional cleaning and a re-tension check.',
          'Polycarbonate sheet: lets daylight through, but thin sheets can crack under large hail and clear sheets can get hot in direct sun.',
          'Steel sheet (GI or PPGI): strong and long lasting, but heats up in summer, is loud in rain and hail, and needs a heavier frame and foundation.',
        ],
        paras: [
          'For car parking, porches and courtyards where you want shade without heat or noise, fabric usually fits best; for a fully closed roof, steel is common. Our engineers recommend one after the free site survey.',
        ],
      },
      {
        h2: 'What is a tensile shade (or tensile shed) in Islamabad?',
        paras: [
          'A tensile shade, also called a tensile shed, is PVC coated fabric pulled tight over a steel frame so it sheds rain, blocks the sun and stays quiet. In Islamabad it is used over car parking, porches, lawns, school courtyards and commercial entrances.',
        ],
        links: [
          { label: 'PVC tensile shade explained', href: '/blog/pvc-tensile-shade-explained' },
          { label: 'Tensile structures in Pakistan', href: '/tensile-structures' },
        ],
      },
      {
        h2: 'Planning a tensile shade on an Islamabad plot',
        bullets: [
          'Slope: the fabric needs a clear fall towards a drain or gutter so rain and hail run off instead of pooling.',
          'Tension: tight fabric sheds hail; a loose, sagging shade collects water and stones.',
          'Size: for a car allow about 2.6 to 2.8 m of width and 5 to 5.5 m of depth; the exact size is fixed at the survey.',
          'Fixing: we check whether a house or boundary wall can carry load, or whether free-standing posts with footings are needed.',
          'Approvals: check your society or sector rules before fixing to a boundary wall; we explain what to ask at the survey.',
        ],
        links: [
          { label: 'Hail proof car shades in Islamabad', href: '/blog/hail-proof-car-shade-islamabad' },
          { label: 'Car parking sheds in Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Parking shed size calculator', href: '/car-parking-shed-size-calculator' },
        ],
      },
      {
        h2: 'What happens at the free survey in Islamabad',
        bullets: [
          'We visit the site (our Islamabad workshop is in G-12/4 near Suzuki Stop) and measure it.',
          'We check walls, ground and access, and advise shape and fabric.',
          'You get a written quotation before any work starts.',
        ],
      },
      {
        h2: 'Mosque, school and cafe shades in the capital',
        paras: [
          'Islamabad mosques and schools often need shade that also keeps out rain, so we usually recommend coated PVC with good slope. For cafes and restaurant terraces in F-6, F-7 and the Blue Area, hyper and pyramid shapes give a modern look that suits the city’s architecture.',
        ],
        links: [
          { label: 'School canopies in Islamabad & Rawalpindi', href: '/blog/school-shades-islamabad-rawalpindi' },
          { label: 'Hail proof shades in Islamabad', href: '/blog/hail-proof-car-shade-islamabad' },
        ],
      },
      {
        h2: 'How does a tensile shade cope with heat, wind, monsoon and hail in Islamabad?',
        paras: [
          'A tensile shade handles all four when slope, tension and foundations are decided for the site before fabrication. Each season tests a different part, so ask about each one at the survey.',
        ],
        bullets: [
          'Summer heat: give the shade enough clear height and leave the sides open, so warm air can move out from under the fabric.',
          'Windstorms: exposed plots, rooftops and sites near the Margalla side catch more wind, so posts, anchor bolts and footings are checked for that exposure.',
          'Monsoon: agree where the low edge drains. Before the rains, clear leaves from the fabric, gutter and drain so water does not pool.',
          'Hail: tight, sloped fabric lets hail roll off. After a heavy storm, look for sagging, a loose cable or a small cut and get it seen early.',
          'Winter: wash off dust and leaves with plain water and a soft brush. Do not scrape the coating with anything hard or sharp.',
        ],
        links: [
          { label: 'Tensile shade maintenance guide', href: '/blog/tensile-shade-maintenance-guide' },
          { label: 'Tensile fabric replacement guide', href: '/blog/tensile-fabric-replacement-guide' },
          { label: 'Car porch shades', href: '/car-porch-shades' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you do the site survey in Islamabad as well as Lahore?',
        answer: 'Yes. Our Islamabad workshop is in G-12/4 near Suzuki Stop. The free site survey and written quotation work the same way in Islamabad as in Lahore.',
      },
      {
        question: 'Is tensile shade ka fabric waterproof aur heat proof hai?',
        answer:
          'Ji haan. Hum international-grade PVC fabric istemal karte hain jo waterproof aur heat proof hai. Exact fabric type site survey ke baad tay hoti hai.',
      },
      {
        question: 'What is a tensile shed?',
        answer:
          'A tensile shed is another name for a tensile shade: PVC coated fabric tensioned over a steel frame. It is lighter and quieter in rain than a sheet roof and suits car parking, porches and courtyards in Islamabad.',
      },
      {
        question: 'Can a tensile shade handle Islamabad hail?',
        answer:
          'Yes, when the fabric is tight and laid at a clear slope, hail bounces and rolls off. A flat or loose shade is the one that fails, so slope and tension are fixed at the design stage.',
      },
      {
        question: 'Is tensile fabric suitable for Islamabad winters?',
        answer:
          'Yes. Coated PVC and PVDF membranes stay flexible in the cold and shed rain and hail when they are properly sloped and tensioned.',
      },
      {
        question: 'What should I check on my tensile shade after a storm in Islamabad?',
        answer: 'Check for sagging fabric, water collecting on top, loose cables or bolts, and any cut near the edges or corners. Do not climb on the fabric; take photos from the ground and call 0302 4001063.',
      },
      {
        question: 'Kya Islamabad ki aandhi mein tensile shade ka fabric utarna parta hai?',
        answer: 'Aam tor par nahin, shade tensioned rehne ke liye banta hai. Aandhi se pehle shade ke neeche ya qareeb ka loose saaman hata dein, aur agar fabric dheela ya phata ho to pehle check karwayein.',
      },
    ],
  },

  '/car-parking-shades': {
    sections: [
      {
        h2: 'Car parking shade types compared',
        bullets: [
          'Cantilever: no front poles, cleanest look, needs strong foundations at the back.',
          'Pole parking (2-post or 4-post): simple, strong and easy to extend for more cars.',
          'Wall mounted: fixed to a wall, saves space in narrow driveways.',
          'Car porch canopy: designed around the front elevation of a house.',
          'Double-side (butterfly): one row of columns covering cars on both sides.',
          'Multi-bay commercial: long shaded rows for plazas, offices, hospitals and factories.',
        ],
      },
      {
        h2: 'Where we work',
        paras: [
          `Our head office and workshop are on Ferozepur Road, Lahore, and our second workshop is at ${ISB_WS}. We install car parking shades across Pakistan.`,
        ],
        links: [
          { label: 'Car parking shades Lahore', href: '/car-parking-shades-lahore' },
          { label: 'Car parking shades Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Car parking shades Rawalpindi', href: '/car-parking-shades-rawalpindi' },
          { label: 'Car parking shades Karachi', href: '/car-parking-shades-karachi' },
          { label: 'Coastal Karachi car shade guide', href: '/blog/car-shade-karachi-coastal-guide' },
          { label: 'Galvanized vs painted steel frames', href: '/blog/galvanized-vs-painted-steel-frame' },
        ],
      },
      {
        h2: 'Size planning',
        paras: [
          'As a rule of thumb, plan about 3 m of width and 5.5 m of depth per car (roughly 180 sq ft), a little more for SUVs. Leave extra width where doors open next to a wall or pole. Our size guide explains layouts for 1, 2, 4 and 10 cars.',
        ],
        links: [{ label: 'Car parking shade size guide', href: '/blog/car-parking-shade-size-guide' }],
      },
      {
        h2: 'Shade designs and the names people search for',
        paras: [
          'Sellers and buyers use many names for the same few designs. This is what each one means, so you can compare like with like:',
        ],
        bullets: [
          'Garage shade or car roof shade: any fabric roof over a parking space. It can be a cantilever, pole or wall mounted design.',
          'Car porch shade: a garage shade at the front of a house, designed to match the elevation.',
          'Pole parking or pole shed: the frame stands on its own poles, 2 or 4 per bay. Simple, strong and easy to extend.',
          'Wall mounted shed: fixed to a boundary or house wall with brackets, so no poles in a narrow driveway.',
          'Canopy shed: a general name for a free-standing fabric roof, over parking, a gate, a walkway or a cafe.',
          'Dome shed and barrel vault: the fabric is pulled over curved arches, giving a rounded roof that sheds rain well.',
          'Hyper shed (hypar): a twisted four-point sail, with two high and two low corners. A modern look for porches, cafes and gardens.',
          'Pyramid or conical shade: the fabric rises to a central peak. Popular over single bays, play areas and seating.',
          'Folding or retractable shade: the fabric can be pulled back. Tell us during the survey if you want this, and we will say honestly whether a fixed or folding design suits your site better.',
          'Awning: a small shade over a window, door or shopfront, fixed to the wall.',
        ],
        links: [
          { label: '7 car parking shade designs with photos', href: '/blog/car-parking-shade-designs-pakistan' },
          { label: 'Dome, hyper and pyramid shapes explained', href: '/blog/tensile-shapes-explained' },
          { label: 'Car porch and wall mounted shades', href: '/car-porch-shades' },
        ],
      },
      {
        h2: 'Heat proof and waterproof: what it really means',
        paras: [
          'Not every "PVC shade" is waterproof. HDPE shade cloth is a woven net: it blocks most of the sun and lets hot air out, but rain passes through. Coated PVC and PVDF membranes are fully waterproof and reflect heat. Our international-grade fabric is heat proof and waterproof and designed for long service with basic care. Ask any supplier which of these you are actually getting.',
        ],
        links: [
          { label: 'PVC fabric shades', href: '/pvc-fabric-shades' },
          { label: 'PVC vs PVDF vs HDPE fabric', href: '/blog/pvc-vs-pvdf-vs-hdpe-tensile-fabric' },
          { label: 'PVC vs PVDF fabric lifespan', href: '/blog/pvc-vs-pvdf-lifespan' },
          { label: 'Pre-monsoon car shade checklist', href: '/blog/monsoon-shade-checklist' },
          { label: 'PVC tensile shade: what to check', href: '/blog/pvc-tensile-shade-explained' },
          { label: 'Motorcycle parking sheds for staff', href: '/blog/motorcycle-parking-shed-guide' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Car parking shade ka fabric kitne saal chalta hai?',
        answer:
          'Hamara international fabric heat proof aur waterproof hai aur lambi umar ke liye, theek dekh bhaal ke saath banaya gaya hai.',
      },
    ],
  },

  '/car-parking-shade-price': {
    sections: [
      {
        h2: 'Why we quote after a site survey',
        paras: [
          'A rate per square foot sounds simple, but two shades of the same size can cost very differently. A cantilever needs heavier steel and deeper foundations than a 4-post shade; a wall mounted shade depends on the wall it is fixed to; and fabric grades differ in life and colour fastness. A free survey lets us price your exact site, so the quotation does not change halfway through the job.',
        ],
      },
      {
        h2: 'How to compare two quotations fairly',
        bullets: [
          'Same covered area? Check length and width, not only the number of cars.',
          'Same fabric? Compare the brand, grade and colour, not just the word “PVC”.',
          'Same steel? Compare pipe sizes, thickness and paint or galvanizing.',
          'Foundations and civil work included or extra?',
          'Installation, transport and approval drawings included?',
          'Warranty on fabric and on steel, in writing.',
        ],
        links: [
          { label: 'Get a free survey', href: '/contact' },
          { label: 'Urdu guide', href: '/blog/car-parking-shade-price-urdu' },
        ],
      },
      {
        h2: 'Quote ke liye kya bhejein',
        paras: [
          'Survey se pehle ye cheezein bhejein, taake quotation aapki jagah par fit ho: site ki photo, driveway ki chaurai, kitni gaadiyan khadi hoti hain, aur wall ya post kahan lagana hai. Ye info bhejne se free survey jaldi hota hai.',
        ],
        links: [
          { label: 'Free survey ke liye contact karein', href: '/contact' },
          { label: 'Parking shed size calculator', href: '/car-parking-shed-size-calculator' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Parking shed ki price kyun fix nahi hoti?',
        answer:
          'Kyunki fabric grade, span (do posts ke beech ka faasla), bays ki tadad, steel ki motai, installation aur aapki site ki shakl alag hoti hai. Free survey ke baad hum likhit quotation dete hain jis mein ye sab wazeh hota hai.',
      },
      {
        question: 'Car parking shade ki qeemat kin cheezon par depend karti hai?',
        answer:
          'Area, design (cantilever, pole ya wall mounted), fabric ki quality, steel ki motai aur foundation par. Isi liye hum free survey ke baad likhit quotation dete hain.',
      },
    ],
  },

  '/cantilever-car-parking-shades': {
    sections: [
      {
        h2: 'Where a cantilever shade makes sense',
        bullets: [
          'Driveways where front poles would block the car door or the gate.',
          'Plaza and office drop-offs where cars turn in and out all day.',
          'Houses with modern elevations where a clean look matters.',
          'Parking along a boundary wall, with the frame at the back.',
        ],
        paras: [
          'Because all the load is carried from one side, a cantilever needs stronger steel and a properly designed foundation. Our engineer checks the ground or slab during the free survey before we propose the design.',
        ],
        links: [
          { label: 'Cantilever shades in Lahore', href: '/car-parking-shades-lahore' },
          { label: 'Cantilever shades in Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Car shade foundation design', href: '/blog/car-shade-foundation-guide' },
          { label: 'Petrol pump forecourt canopies', href: '/blog/petrol-pump-forecourt-canopy-guide' },
          { label: 'Shop front awnings and shades', href: '/blog/shop-front-awning-shade-guide' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Cantilever shade mein aage pole kyun nahi hota?',
        answer:
          'Cantilever ka poora frame peeche ki taraf mazboot columns aur foundation par khara hota hai, aur fabric aage ki taraf hawa mein latka hota hai. Is liye gari ke aage koi pole nahi aata.',
      },
    ],
  },

  '/car-porch-shades': {
    sections: [
      {
        h2: 'Wall mounted vs free-standing porch shades',
        paras: [
          'A wall mounted car porch shade is fixed to the house or boundary wall with brackets, so it needs no poles in a narrow driveway. A free-standing porch shade has its own posts and suits open fronts or where the wall cannot take the load. We check the wall during the survey and recommend the safer option.',
        ],
        links: [
          { label: 'Car porch shades in Lahore', href: '/car-parking-shades-lahore' },
          { label: 'Car porch shades in Islamabad', href: '/car-parking-shades-islamabad' },
          { label: 'Wall fixing and foundations', href: '/blog/car-shade-foundation-guide' },
          { label: 'Tensile shade vs concrete porch', href: '/blog/tensile-vs-concrete-porch' },
          { label: 'Double car shade size guide', href: '/blog/double-car-shade-size-guide' },
        ],
      },
      {
        h2: 'Garage shade, car roof shade or porch shade?',
        paras: [
          'They are the same idea with different names. Whether you call it a garage shade, a car roof shade or a car porch shade, what matters is the design underneath: wall mounted for narrow fronts, cantilever for a clean look with no front poles, or pole-supported for open fronts. We also build dome, hyper and pyramid shapes for porches where you want something different.',
        ],
        links: [{ label: 'All shade designs explained', href: '/car-parking-shades' }],
      },
    ],
    faqs: [
      {
        question: 'Kya 5 marla ghar mein car porch shade lag sakta hai?',
        answer:
          'Ji haan. Chhote gharon mein aksar wall mounted shade lagaya jata hai jo deewar ke saath fix hota hai aur driveway mein jagah nahi gherta.',
      },
      {
        question: 'Garage shade aur car porch shade mein kya farq hai?',
        answer:
          'Asal mein koi farq nahi: dono gari ke upar fabric ki chhat hain. Farq design ka hota hai: wall mounted, cantilever ya pole wala. Survey mein aap ki jagah dekh kar sahi design batate hain.',
      },
    ],
  },

  '/car-parking-shades-dha-lahore': {
    sections: [
      {
        h2: 'Designs that suit DHA Lahore houses',
        bullets: [
          'Kanal houses: a cantilever shade along the driveway, so the front stays open.',
          'Corner plots: L-shaped or two-sided shades following the boundary wall.',
          '10-marla houses: compact cantilever or wall mounted shades.',
          'Commercial areas: multi-bay parking for offices and shops.',
        ],
        paras: [
          `Our Lahore workshop on Ferozepur Road (${LHR_WS}) is a short drive from the DHA phases, so surveys and installation are quick.`,
        ],
        links: [{ label: 'Approval guide for DHA', href: '/blog/car-shade-approval-dha-lda-cda' }],
      },
    ],
    faqs: [
      {
        question: 'DHA Lahore mein car parking shade ke liye free site survey milta hai?',
        answer:
          'Ji haan. MTE DHA Lahore mein free site survey karta hai aur written quotation deta hai. Aap 0302 4001063 par 24 ghante rabta kar sakte hain.',
      },
    ],
  },

  '/car-parking-shades-bahria-town': {
    sections: [
      {
        h2: 'Bahria Town Lahore, Islamabad and Rawalpindi',
        paras: [
          'Bahria Town Lahore is served from our Ferozepur Road workshop, and Bahria Town Islamabad and Rawalpindi from our G-12/4 Islamabad workshop. Designs are kept within the society’s rules for front structures.',
        ],
        links: [
          { label: 'Car parking shades Lahore', href: '/car-parking-shades-lahore' },
          { label: 'Car parking shades Rawalpindi', href: '/car-parking-shades-rawalpindi' },
        ],
      },
    ],
    faqs: [],
  },

  '/industrial-sheds': {
    sections: [
      {
        h2: 'Types of industrial sheds',
        bullets: [
          'Factory sheds with clear spans and crane beams.',
          'Warehouse and logistics sheds.',
          'PEB (pre-engineered) steel buildings.',
          'Dairy, cattle and poultry sheds.',
          'Cold storage and insulated sheds.',
          'Parking, loading-bay and equipment sheds.',
        ],
        links: [
          { label: 'Industrial sheds Lahore', href: '/industrial-sheds-lahore' },
          { label: 'Industrial sheds Islamabad', href: '/industrial-sheds-islamabad' },
          { label: 'Industrial sheds Rawalpindi', href: '/industrial-sheds-rawalpindi' },
          { label: 'Galvanized vs painted steel frames', href: '/blog/galvanized-vs-painted-steel-frame' },
          { label: 'Factory shed design in Lahore', href: '/blog/factory-shed-design-lahore' },
          { label: 'Cold storage shed guide', href: '/blog/cold-storage-shed-guide' },
          { label: 'Sandwich panel vs PPGI roof', href: '/blog/sandwich-panel-vs-ppgi-roof' },
          { label: 'انڈسٹریل شیڈ رہنمائی (اردو)', href: '/blog/industrial-shed-urdu' },
          { label: 'Iron shed or engineered steel shed?', href: '/blog/iron-shed-vs-steel-structure' },
        ],
      },
      {
        h2: 'What decides the cost',
        bullets: [
          'Area, clear span and eave height.',
          'Crane and equipment loads.',
          'Plain PPGI sheet or insulated sandwich panels.',
          'Foundations and soil.',
          'Doors, ventilation, skylights and gutters.',
        ],
        paras: ['We quote after a free site survey, with the design and steel specifications in writing.'],
      },
    ],
    faqs: [
      {
        question: 'Industrial shed kitne arse mein ban jata hai?',
        answer:
          'Ye size par depend karta hai. Survey aur design ke baad steel workshop mein tayyar hota hai aur phir site par khara kiya jata hai. Likhit timeline quotation ke saath milti hai.',
      },
      {
        question: 'Sandwich panel aur PPGI sheet mein se kaun si chhat behtar hai?',
        answer:
          'Agar andar log kaam karte hain ya maal garmi se kharab hota hai to sandwich panel behtar hai, kyun ke us mein insulation hoti hai. Aam godown ke liye PPGI sheet kaafi hai aur halki bhi hai.',
      },
      {
        question: 'Kya aap Lahore aur Islamabad se bahar bhi industrial shed banate hain?',
        answer:
          'Ji haan. Hamari workshops Lahore (Ferozepur Road) aur Islamabad (G-12/4) mein hain, aur hum poore Pakistan mein kaam karte hain. Site survey muft hai.',
      },
      {
        question: 'Shed ki height aur span kaise tay hoti hai?',
        answer:
          'Aap ke kaam se: forklift, racking ya crane ke liye kitni unchai chahiye aur farsh kitna chaura bina column ke chahiye. Engineer survey ke baad ye design mein likh kar deta hai.',
      },
    ],
  },

  '/tensile-structures': {
    sections: [
      {
        h2: 'Where tensile structures are used',
        bullets: [
          'Car parking shades and porches.',
          'Schools, mosques and hospitals.',
          'Restaurants, rooftops and food courts.',
          'Swimming pools, padel and sports courts.',
          'Marquees, event venues and walkways.',
        ],
        links: [
          { label: 'Tensile structures Lahore', href: '/tensile-structures-lahore' },
          { label: 'Tensile structures Islamabad', href: '/tensile-structures-islamabad' },
          { label: 'Tensile structures Rawalpindi', href: '/tensile-structures-rawalpindi' },
          { label: 'What is a tensile structure?', href: '/blog/what-is-a-tensile-structure' },
        ],
      },
      {
        h2: 'Tensile shapes: hyper, dome, pyramid and barrel vault',
        bullets: [
          'Hyper (hypar) shade: a twisted sail with two high and two low corners.',
          'Dome and barrel vault: fabric over curved arches, good for long walkways and parking.',
          'Pyramid and conical: fabric rising to a central peak, ideal over single bays and seating.',
          'Cantilever: fabric hanging from one side, with no front columns.',
          'Sail shades: overlapping triangles or squares, used over gardens and pools.',
        ],
        links: [
          { label: 'What is a tensile structure?', href: '/blog/what-is-a-tensile-structure' },
          { label: 'Tensile shapes explained', href: '/blog/tensile-shapes-explained' },
          { label: 'Fabric replacement and re-tensioning', href: '/blog/tensile-fabric-replacement-guide' },
          { label: 'PVC vs PVDF fabric lifespan', href: '/blog/pvc-vs-pvdf-lifespan' },
          { label: 'ٹینسائل شیڈ کیا ہے؟ (اردو)', href: '/blog/tensile-shed-kya-hai-urdu' },
        ],
      },
    ],
    faqs: [],
  },
};


// ---------------------------------------------------------------------------
// 2026-12-16 additions: answer-first Q&A blocks (40-60 words under a question H2),
// contextual links from money pages to guides. No prices, no lifespan years.
// ---------------------------------------------------------------------------
const addSections = (path: string, sections: GuideSection[]) => {
  (GUIDES[path] ??= { sections: [], faqs: [] }).sections.push(...sections);
};
const L = (label: string, href: string) => ({ label, href });

addSections('/car-parking-shades', [
  {
    h2: 'How big a car parking shed do I need for 1, 2 or 3 cars?',
    paras: [
      'Plan about 2.5 to 3 m of width and 5 to 6 m of depth per car. One car needs 2.5 to 3 m of width, two cars 5 to 6 m and three cars 7.5 to 9 m, each 5 to 6 m deep. The engineer confirms exact size and gate clearance at the free site survey.',
    ],
    links: [L('car parking shed size calculator', '/car-parking-shed-size-calculator'), L('car parking shade size guide', '/blog/car-parking-shade-size-guide')],
  },
  {
    h2: 'Does a car parking shade need society approval?',
    paras: [
      'Often yes in a housing society, but the rules differ by society and by what you build. Ask your society office for its written requirements on height, setbacks and materials before fabrication, and keep that letter. Our engineer checks the site against those requirements at the free site survey and tells you what needs approval.',
    ],
    links: [L('DHA, LDA and CDA approval for car shades', '/blog/car-shade-approval-dha-lda-cda')],
  },
  {
    h2: 'Is a PVC car parking shade waterproof?',
    paras: [
      'Yes. International-grade PVC tensile fabric is waterproof and heat proof, so rain does not pass through the roof. What keeps a shade dry in daily use is slope and tension: the fabric needs a clear fall to a drain or lawn, and edges must be fitted properly. Our engineer checks the fall at the free site survey.',
    ],
    links: [L('tensile shade water ponding fix', '/blog/tensile-shade-water-ponding-fix'), L('pre-monsoon car shade checklist', '/blog/monsoon-shade-checklist')],
  },
  {
    h2: 'Can a car parking shade handle hail?',
    paras: [
      'A tensioned, sloped PVC fabric shade usually sheds hail better than a flat, loose sheet, because the stones roll off instead of collecting. No roof can be promised against every storm, so the engineer checks slope, fabric tension and frame strength at the free site survey, especially for hail-prone areas such as Islamabad.',
    ],
    links: [L('hail proof car shade in Islamabad', '/blog/hail-proof-car-shade-islamabad')],
  },
  {
    h2: 'Guides for common car shade problems',
    paras: [
      'These guides explain the site problems we see most often before a car parking shade is built or fixed.',
    ],
    links: [
      L('car shade on a sloping driveway', '/blog/car-shade-sloping-driveway'),
      L('car shade flapping in wind', '/blog/car-shade-flapping-fix'),
      L('car parking shade designs in Pakistan', '/blog/car-parking-shade-designs-pakistan'),
      L('hotel and guest house parking shade', '/blog/hotel-guest-house-parking-shade'),
    ],
  },
]);

addSections('/tensile-structures', [
  {
    h2: 'What is a tensile shade?',
    paras: [
      'A tensile shade is a roof made of tightly stretched fabric held by a steel frame, cables and anchor points. The fabric is pulled into a curved shape so rain runs off instead of pooling. Tensile shades are common over car parking, porches, walkways and seating areas, and each one is designed and quoted for its own site.',
    ],
    links: [L('PVC tensile shade explained', '/blog/pvc-tensile-shade-explained'), L('tensile shade maintenance guide', '/blog/tensile-shade-maintenance-guide')],
  },
  {
    h2: 'Tensile shade problems and uses',
    paras: ['Two guides cover a common fault and a common use of tensile fabric.'],
    links: [L('tensile shade water ponding fix', '/blog/tensile-shade-water-ponding-fix'), L('shade for nursery and plant sales areas', '/blog/nursery-plant-sales-shade')],
  },
]);

addSections('/cantilever-car-parking-shades', [
  {
    h2: 'Cantilever shade site guides',
    paras: ['Ground level, wind and the wall beside the car all change how a cantilever shade is built. These guides cover the common cases.'],
    links: [
      L('car shade on a sloping driveway', '/blog/car-shade-sloping-driveway'),
      L('car shade flapping in wind', '/blog/car-shade-flapping-fix'),
      L('car shade foundation design', '/blog/car-shade-foundation-guide'),
      L('wall mounted car shade guide', '/blog/wall-mounted-car-shade-guide'),
    ],
  },
]);

for (const city of ['lahore', 'islamabad', 'rawalpindi']) {
  addSections(`/tensile-structures-${city}`, [
    {
      h2: `Tensile shade care and fixes for ${city[0].toUpperCase() + city.slice(1)} sites`,
      paras: ['If a fabric roof collects water or needs routine care, these guides explain the cause and the fix.'],
      links: [L('tensile shade water ponding fix', '/blog/tensile-shade-water-ponding-fix'), L('tensile shade maintenance guide', '/blog/tensile-shade-maintenance-guide')],
    },
  ]);
}

for (const city of ['lahore', 'islamabad', 'rawalpindi']) {
  addSections(`/car-parking-shades-${city}`, [
    {
      h2: 'Site guides before you order',
      paras: ['Two site problems decide how a shade is built: ground level and wind.'],
      links: [L('car shade on a sloping driveway', '/blog/car-shade-sloping-driveway'), L('car shade flapping fix', '/blog/car-shade-flapping-fix')],
    },
  ]);
}

addSections('/industrial-sheds-lahore', [
  {
    h2: 'Industrial shed guide for Sundar Industrial Estate',
    paras: ['Estate rules, drawings, crane loads and drainage decide the shed before any steel is ordered.'],
    links: [L('industrial shed in Sundar Industrial Estate', '/blog/industrial-shed-sundar-estate')],
  },
]);
for (const city of ['islamabad', 'rawalpindi']) {
  addSections(`/industrial-sheds-${city}`, [
    {
      h2: 'Godown shed guide for Rawalpindi and Islamabad',
      paras: ['Storage sheds need clear height, truck access and drainage planned first.'],
      links: [L('godown shed in Rawalpindi', '/blog/godown-shed-rawalpindi')],
    },
  ]);
}
addSections('/industrial-sheds', [
  {
    h2: 'Industrial and godown shed planning guides',
    links: [L('industrial shed in Sundar Industrial Estate', '/blog/industrial-shed-sundar-estate'), L('godown shed in Rawalpindi', '/blog/godown-shed-rawalpindi')],
  },
]);

export const getGuide = (path: string): PageGuideDef | undefined => GUIDES[path];
export const guideFaqs = (path: string) => GUIDES[path]?.faqs ?? [];

// ---------------------------------------------------------------------------
// 2026-12-17 content run: answer-first Q&A blocks and one FAQ on money pages.
// No prices, no invented projects, no new facts.
// ---------------------------------------------------------------------------
const addFaqs = (path: string, faqs: { question: string; answer: string }[]) => {
  (GUIDES[path] ??= { sections: [], faqs: [] }).faqs.push(...faqs);
};
addSections('/tensile-structures-lahore', [
  {
    h2: 'Factory ya loading bay par tensile canopy: kya dekhna hai',
    paras: [
      'A canopy over a factory delivery gate or loading bay works when the tallest truck clears the frame, the turning space is enough and water drains away from the dock. The tallest vehicle that uses the gate sets the clear height, and the engineer measures the turning path at the free site survey.',
      'Drainage is the last check: the fabric needs a fall to a gutter or drain, so rain does not land on the dock edge or the footpath. These points are confirmed before fabrication, and the written quotation states the height and slope it uses.',
    ],
    links: [L('Car shade installation process', '/blog/car-shade-installation-process'), L('Industrial sheds', '/industrial-sheds')],
  },
]);
addSections('/tensile-structures-lahore', [
  {
    h2: 'Tensile structure kahan kahan lagta hai',
    paras: [
      'Car parking shade: gaadiyon ke liye, jahan roof sun aur barish se gaadi ko bachaye.',
      'Car porch shade: ghar ke samne ka chhota shade, gate aur entry ke liye.',
      'PVC fabric shades: waterproof aur heat proof international grade PVC fabric wale shades.',
      'Cantilever parking: ek taraf se support, beech ka bay khula rahe.',
      'Islamabad tensile page: Islamabad ke liye tensile structures, G-12/4 workshop se survey.',
    ],
    links: [L('Car parking shades', '/car-parking-shades'), L('Car porch shades', '/car-porch-shades'), L('PVC fabric shades', '/pvc-fabric-shades'), L('Cantilever car parking shades', '/cantilever-car-parking-shades'), L('Tensile structures Islamabad', '/tensile-structures-islamabad')],
  },
]);
addFaqs('/tensile-structures-lahore', [
  {
    question: 'Factory ke delivery gate ya loading bay par tensile canopy lag sakti hai?',
    answer: 'Haan, aksar lag sakti hai, agar sabse bari gaari ki height, turning space aur drainage theek hon. Survey mein ye teeno confirm hote hain, aur quotation mein height aur slope likhi jati hai.',
  },
]);
addSections('/car-parking-shades', [
  {
    h2: 'Posts kahan lagte hain: aage, peeche (cantilever) ya deewar par',
    paras: [
      'The post position decides how the car enters and how much room there is to turn. Front posts can block a door opening in a narrow bay, so check the door swing and the turning path first.',
      'A cantilever design carries the roof on one side of the bay and keeps the centre clear, which suits a bay where a column would be in the way. It still needs a firm base and a clear slope for water. A wall-side support saves a column, but it leaves holes in the wall, so the engineer confirms the wall type at the free site survey.',
    ],
    links: [L('Cantilever car parking shades', '/cantilever-car-parking-shades'), L('Car shade installation process', '/blog/car-shade-installation-process')],
  },
]);
addFaqs('/car-parking-shades', [
  {
    question: 'Car parking shade ke posts kahan lagte hain?',
    answer: 'Post ki jagah door opening, turning space aur site condition se tay hoti hai. Survey mein engineer har option ka plan dikhata hai, aur quotation mein wahi layout likha jata hai.',
  },
]);
