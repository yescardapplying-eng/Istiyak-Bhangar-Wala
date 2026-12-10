import type { FAQItem } from './site';

export interface ResidentialService {
  slug: string;
  title: string; // Max 4-5 words
  seoTitle: string;
  seoDescription: string;
  imageKey: string;
  imageAlt: string;
  shortDesc: string;
  intro: string;
  audience: string[];
  acceptedItems: string[];
  processSteps: string[];
  practicalNotes: string[];
  relatedMaterials: string[];
  faqs: FAQItem[];
}

export const RESIDENTIAL_SERVICES: ResidentialService[] = [
  {
    slug: 'residential-scrap',
    title: 'Residential Scrap Buying',
    seoTitle: 'Residential Scrap Buying in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Trusted residential scrap buying near 2 Taki, Sandhurst Road and Byculla within 5 km. Sell household metals, paper and appliances. Call +91 90291 13843.',
    imageKey: 'residential-scrap-buying',
    imageAlt: 'Illustrative scene of residents selling used ceiling fan, motor, metal utensils and household scrap to a local collector with a handcart',
    shortDesc:
      'Direct residential scrap buying for flats, apartments and homes within 5 km of Sandhurst Road and Byculla.',
    intro:
      'Istiyak Bhangar Wala buys everyday household scrap directly from residents, families, tenants and homeowners near 2 Taki, Sandhurst Road, Byculla and surrounding South-Central Mumbai neighbourhoods. Our focus is strictly residential—helping homes clear unwanted metal, paper, plastic and old appliances smoothly through direct phone and WhatsApp coordination.',
    audience: [
      'Apartment owners and tenants clearing storage lofts or balconies',
      'Families preparing for flat painting, repairs or shifting',
      'Senior residents seeking straightforward home collection coordination',
      'Local residential buildings within 5 km of Byculla and Sandhurst Road',
    ],
    acceptedItems: [
      'Iron, steel, stainless steel, copper, brass and aluminium household scrap',
      'Old newspapers, textbooks, magazines, notebooks and corrugated cartons',
      'Sorted domestic plastics such as buckets, tubs, chairs and containers',
      'Disused home appliances, ceiling fans, wires and residential e-waste',
    ],
    processSteps: [
      'Call +91 90291 13843 or message us on WhatsApp with your Mumbai locality.',
      'Share the list or photos of your residential scrap items.',
      'Confirm material acceptance and current buying price guidance.',
      'Coordinate residential inspection, weighing and collection at a mutually agreed time.',
    ],
    practicalNotes: [
      'We operate strictly at a residential level and do not handle industrial or factory scrap.',
      'Final buying prices depend on material quality, segregation, moisture and weight.',
      'Please inform us in advance about society gate permissions or floor access.',
    ],
    relatedMaterials: ['iron', 'copper', 'brass', 'newspaper', 'utensils', 'mixed-household'],
    faqs: [
      {
        question: 'Do you buy residential scrap directly from flats and chawls?',
        answer:
          'Yes, we serve flats, apartments, older residential chawls and independent homes within our 5 km service zone around Sandhurst Road and Byculla.',
      },
      {
        question: 'Is there any minimum quantity required to call?',
        answer:
          'Call +91 90291 13843 with what you have and your neighbourhood. We will confirm directly whether doorstep collection can be scheduled for your batch.',
      },
      {
        question: 'Do you purchase commercial warehouse or factory scrap?',
        answer:
          'No. Istiyak Bhangar Wala focuses exclusively on residential and housing society scrap within 5 km.',
      },
      {
        question: 'How do I get current residential scrap buying rates?',
        answer:
          'Rates vary by material grade and market conditions. Call or WhatsApp us to check current buying rates before scheduling.',
      },
    ],
  },
  {
    slug: 'household-scrap-pickup',
    title: 'Household Scrap Pickup',
    seoTitle: 'Household Scrap Pickup Near Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Arrange household scrap pickup within 5 km of 2 Taki, Sandhurst Road, Byculla. Call +91 90291 13843 to confirm scrap rates and collection.',
    imageKey: 'household-scrap-pickup',
    imageAlt: 'Illustrative scene of a homeowner handing cardboard and bundled newspapers to a scrap collector with a residential pickup cart',
    shortDesc:
      'Scheduled doorstep household scrap collection subject to confirmation within our 5 km Mumbai coverage area.',
    intro:
      'Carrying heavy bundles of old newspapers, broken fans, metal trunks or disused kitchen items down Mumbai apartment stairs is tiring. Our household scrap pickup service lets residents within 5 km of 2 Taki, Sandhurst Road and Byculla coordinate convenient doorstep inspection and weighing by phone or WhatsApp.',
    audience: [
      'Busy households doing weekend or festival decluttering',
      'Tenants vacating rented flats in Byculla, Mazgaon, Dongri or Nagpada',
      'Residents without personal transport to carry bulky household scrap',
      'Families clearing lofts, kitchens and utility balconies',
    ],
    acceptedItems: [
      'Tied newspaper stacks, old school books and flattened cartons',
      'Old ceiling fans, geysers, mixer grinders and kitchen utensils',
      'Metal trunks, steel racks, iron grills (detached) and cupboard scrap',
      'Mixed household metal, wire and plastic scrap',
    ],
    processSteps: [
      'Call or WhatsApp your locality, building access details and scrap list.',
      'Receive confirmation on service coverage and current material rate guidance.',
      'Agree on a practical collection slot subject to schedule availability.',
      'Items are weighed clearly on-site during handover.',
    ],
    practicalNotes: [
      'Pickup timing and any visit terms are confirmed during your phone or WhatsApp call.',
      'We do not promise instant or unconfirmed same-day pickup across all buildings.',
      'Society elevator rules or visitor entry requirements should be shared ahead of arrival.',
    ],
    relatedMaterials: ['newspaper', 'cardboard', 'plastic', 'fan', 'metal-cupboard', 'mixed-household'],
    faqs: [
      {
        question: 'Is household scrap pickup always free or instant?',
        answer:
          'We do not promise instant or guaranteed free pickup for every situation. Collection arrangements and terms are confirmed clearly over phone or WhatsApp based on locality and items.',
      },
      {
        question: 'Can I send a WhatsApp photo before scheduling pickup?',
        answer:
          'Yes, sharing photos of your scrap pile on WhatsApp helps us understand item volume, access needs and approximate category pricing.',
      },
      {
        question: 'Do I need to bring scrap down to the building gate?',
        answer:
          'Mention your floor number and lift availability when calling so we can plan doorway or building collection smoothly.',
      },
      {
        question: 'Which areas qualify for household scrap pickup?',
        answer:
          'Residential localities within 5 km of Near 2 Taki, Sandhurst Road, Byculla, including Mazgaon, Dongri, Nagpada, Bhendi Bazaar, Mumbai Central and Grant Road.',
      },
    ],
  },
  {
    slug: 'metal-scrap',
    title: 'Metal Scrap Buying',
    seoTitle: 'Residential Metal Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell household iron, copper, brass, aluminium and steel scrap in Byculla and Sandhurst Road. Call +91 90291 13843 for today’s metal scrap rates.',
    imageKey: 'residential-metal-scrap-buying',
    imageAlt: 'Illustrative scene of a scrap collector weighing household metal items, utensils, wires and appliances on a digital scale outside a home',
    shortDesc:
      'Fair sorting and weighing for household copper, brass, iron, aluminium, steel and stainless steel scrap.',
    intro:
      'Residential metal scrap often holds the highest scrap value during home renovations, plumbing replacements or kitchen upgrades. Istiyak Bhangar Wala inspects and weighs household iron, copper, brass, aluminium, mild steel and stainless steel separately so mixed metals are not undervalued under a single low rate.',
    audience: [
      'Homeowners replacing old brass bathroom taps, valves or copper plumbing',
      'Households discarding rusted iron grills, bed frames or window aluminium',
      'Families upgrading old stainless steel, brass or aluminium kitchen utensils',
      'Residents with leftover electrical copper wiring from home rewiring',
    ],
    acceptedItems: [
      'Bare copper wire, copper AC tubing and residential copper coils',
      'Brass taps, fittings, padlocks, valves and old brassware',
      'Aluminium sliding window channels, cookware and frames',
      'Iron pipes, rods, cupboards, mild steel and stainless steel utensils',
    ],
    processSteps: [
      'Separate visible metals roughly by type (copper, brass, aluminium, iron, steel).',
      'Call +91 90291 13843 to ask current buying rates for each metal category.',
      'Schedule an inspection or handover within our 5 km Mumbai service zone.',
      'Each metal category is inspected and weighed separately.',
    ],
    practicalNotes: [
      'Removing heavy plastic or rubber attachments from metal fittings helps ensure clean grading.',
      'Insulated electrical wire is priced differently from stripped bare copper.',
      'We purchase residential metal scrap only—not industrial factory offcuts.',
    ],
    relatedMaterials: ['copper', 'brass', 'aluminium', 'iron', 'steel', 'stainless-steel'],
    faqs: [
      {
        question: 'Are copper, brass and iron weighed separately?',
        answer:
          'Yes. Non-ferrous metals like copper, brass and aluminium have distinct rates from iron and steel and are weighed separately.',
      },
      {
        question: 'Do you buy old brass bathroom taps and plumbing fittings?',
        answer:
          'Yes, old residential brass taps, shower fittings, valves and heavy brass hardware are regularly accepted.',
      },
      {
        question: 'What is the difference between steel and stainless steel scrap?',
        answer:
          'Mild steel or iron racks are priced as iron/MS scrap, while non-magnetic kitchen-grade stainless steel vessels fall under SS scrap.',
      },
      {
        question: 'Do you buy detached aluminium sliding window frames?',
        answer:
          'Yes, old household aluminium window channels and frames removed during home renovation are accepted within our 5 km area.',
      },
    ],
  },
  {
    slug: 'old-appliance-scrap',
    title: 'Old Appliance Scrap',
    seoTitle: 'Old Appliance Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old AC, refrigerator, washing machine, microwave, geyser and fan scrap in Mumbai within 5 km of Byculla. Call +91 90291 13843.',
    imageKey: 'old-appliance-scrap-collection',
    imageAlt: 'Illustrative scene of discarded refrigerator, washing machine, microwave, ceiling fan, mixer grinder and geyser loaded for residential pickup',
    shortDesc:
      'Residential buying of non-working or outdated ACs, fridges, washing machines, fans, geysers and microwaves.',
    intro:
      'Replacing a broken refrigerator, noisy window AC, rusted washing machine or worn-out geyser leaves bulky appliances occupying tight Mumbai flat space. Istiyak Bhangar Wala buys old household appliances from residential buildings within 5 km of 2 Taki, Sandhurst Road and Byculla after confirming model type, condition and safe disconnection.',
    audience: [
      'Flats upgrading old window or split air conditioners',
      'Households replacing damaged refrigerators or washing machines',
      'Tenants disposing of non-working microwaves, geysers, fans or mixers',
      'Residents clearing old kitchen and laundry utility spaces',
    ],
    acceptedItems: [
      'Split AC and window AC units (already safely uninstalled)',
      'Single-door and double-door household refrigerators',
      'Top-load, front-load and semi-automatic washing machines',
      'Ceiling fans, exhaust fans, water geysers, microwaves and mixer grinders',
    ],
    processSteps: [
      'Ensure appliances are unplugged, emptied and safely disconnected by a technician if wall-mounted or wired.',
      'Call +91 90291 13843 or send a clear photo on WhatsApp.',
      'Confirm whether the unit is evaluated per piece or by recoverable scrap weight.',
      'Coordinate collection timing considering society lift or staircase access.',
    ],
    practicalNotes: [
      'Never cut AC copper lines, puncture fridge coils or release refrigerant gas yourself.',
      'Keep appliances intact rather than breaking open compressors or sealed motors.',
      'Verify society timings for moving heavy appliances through common lifts.',
    ],
    relatedMaterials: ['ac', 'refrigerator', 'washing-machine', 'geyser', 'microwave', 'fan'],
    faqs: [
      {
        question: 'Should I uninstall my AC or geyser before you arrive?',
        answer:
          'Yes, please have wall-mounted ACs, geysers and hardwired appliances safely disconnected by a qualified electrician or AC technician before handover.',
      },
      {
        question: 'Do you buy non-working washing machines and refrigerators?',
        answer:
          'Yes, we buy non-working, rusted or outdated residential washing machines and refrigerators after assessing their condition.',
      },
      {
        question: 'Should I open the fridge or AC compressor before selling?',
        answer:
          'No. Do not dismantle compressors or cut refrigerant pipes, as refrigerants and sharp metal edges pose safety risks.',
      },
      {
        question: 'How is an old appliance priced?',
        answer:
          'Appliance buying prices depend on capacity, completeness (whether compressor/motor is intact), condition and prevailing metal rates.',
      },
    ],
  },
  {
    slug: 'paper-plastic-scrap',
    title: 'Paper And Plastic Scrap',
    seoTitle: 'Newspaper, Cardboard & Plastic Scrap Buyer | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old newspapers, books, cardboard boxes and household plastic scrap in Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'paper-plastic-scrap-collection',
    imageAlt: 'Illustrative scene of scrap workers sorting tied bundles of old newspapers, flattened cardboard cartons and sacks of plastic bottles',
    shortDesc:
      'Clean buying of old newspapers (raddi), books, magazines, corrugated cardboard and household plastic items.',
    intro:
      'Old newspapers (raddi), school notebooks, delivery cartons and cracked plastic buckets pile up quickly in every Mumbai home. Istiyak Bhangar Wala buys dry, sorted household paper, cardboard and domestic plastic scrap from homes within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    audience: [
      'Families clearing monthly stacks of English, Hindi, Marathi or Urdu newspapers',
      'Students and parents selling old academic books, guides and notebooks',
      'Households unpacking deliveries with flattened corrugated cardboard cartons',
      'Residents discarding broken plastic chairs, tubs, drums and bottles',
    ],
    acceptedItems: [
      'Daily newspapers, glossy magazines and office paper from home study',
      'Textbooks, notebooks and bound paper stacks',
      'Clean corrugated cardboard boxes and packaging cartons',
      'Hard household plastics (buckets, stools, containers) and PET bottles',
    ],
    processSteps: [
      'Keep newspapers, books and cardboard dry and tied in manageable bundles.',
      'Empty and rinse dirty food or oil residue from plastic containers.',
      'Call +91 90291 13843 or WhatsApp to ask current raddi and plastic rates.',
      'Confirm collection timing when your bundle is ready.',
    ],
    practicalNotes: [
      'Wet, mouldy or oil-soaked paper and cardboard may be rejected or graded lower.',
      'Hard plastics and soft plastic packaging are evaluated differently.',
      'Remove confidential personal documents before handing over paper stacks.',
    ],
    relatedMaterials: ['newspaper', 'paper', 'cardboard', 'plastic'],
    faqs: [
      {
        question: 'Do you buy wet or rainwater-damaged newspapers?',
        answer:
          'Dry newspapers and books hold standard raddi value. Heavily soaked or mildewed paper may not be accepted or may require inspection.',
      },
      {
        question: 'Should I flatten cardboard boxes before pickup?',
        answer:
          'Yes, flattening cartons and removing excess thermocol or tape makes stacking and weighing much easier.',
      },
      {
        question: 'What types of household plastic do you buy?',
        answer:
          'Commonly accepted items include broken plastic buckets, tubs, chairs, crates, drums and clean water bottles.',
      },
      {
        question: 'Are notebooks and old textbooks priced the same as newspapers?',
        answer:
          'Clean newspaper raddi and mixed book/notebook paper often have distinct buying rates; call us to confirm current pricing.',
      },
    ],
  },
  {
    slug: 'electronic-scrap',
    title: 'Electronic Scrap Buying',
    seoTitle: 'Electronic Scrap Buying Service in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential TVs, computers, laptops, wires and household electronics within 5 km of Byculla. Call +91 90291 13843.',
    imageKey: 'electronic-scrap-buying',
    imageAlt: 'Illustrative collection of discarded computer monitors, CPU towers, printer, projector, circuit boards and cables for electronic scrap evaluation',
    shortDesc:
      'Safe evaluation of household old TVs, computers, laptops, electrical cables and small domestic electronics.',
    intro:
      'Unused desktop CPUs, broken laptops, old televisions, routers, chargers and tangled electrical cables accumulate in drawers and lofts over the years. Istiyak Bhangar Wala buys accepted residential electronic scrap from homes near Sandhurst Road and Byculla while guiding residents on basic personal data safety.',
    audience: [
      'Families clearing old desktop towers, monitors, laptops and printers',
      'Homes replacing outdated LED/LCD or CRT television sets',
      'Residents gathering leftover chargers, routers, set-top boxes and cables',
      'Households needing confirmation on which small electronics are accepted',
    ],
    acceptedItems: [
      'Old desktop computers, CPUs, laptops and keyboards',
      'Non-working LED, LCD or older television sets (after confirmation)',
      'Household electrical wires, extension boards and insulated cables',
      'Small domestic electronics like routers, adapters and inverters (without leaking batteries)',
    ],
    processSteps: [
      'Back up important files and erase or remove personal hard drives/SIM/SD cards before handover.',
      'Keep electronic devices intact—do not smash screens or break circuit boards.',
      'Call or send photos on WhatsApp (+91 90291 13843) to confirm acceptance.',
      'Arrange inspection and collection within our 5 km Mumbai coverage area.',
    ],
    practicalNotes: [
      'Swollen, leaking or damaged batteries and hazardous items require prior confirmation and may not be accepted.',
      'Never break CRT television glass or LCD backlights at home.',
      'Always wipe personal phones, laptops and storage media before selling as scrap.',
    ],
    relatedMaterials: ['electronics', 'computer-laptop', 'television', 'electrical-wire', 'mixer-grinder'],
    faqs: [
      {
        question: 'Should I wipe my old laptop or CPU before selling it as scrap?',
        answer:
          'Yes. Always back up your personal files, sign out of accounts, perform a data wipe or remove the storage drive before handing over any computer or laptop.',
      },
      {
        question: 'Do you buy broken televisions?',
        answer:
          'Many old household LED, LCD or older TVs can be evaluated; share the TV type and screen size by phone or WhatsApp to confirm acceptance.',
      },
      {
        question: 'Can I sell damaged or swollen lithium batteries?',
        answer:
          'Do not store or hand over leaking or swollen batteries without explicit confirmation. Call us first to ask what battery items are restricted.',
      },
      {
        question: 'Do you buy corporate IT office clearouts?',
        answer:
          'No. We focus strictly on residential household electronics rather than corporate server or commercial office liquidations.',
      },
    ],
  },
  {
    slug: 'housing-society-scrap',
    title: 'Housing Society Scrap',
    seoTitle: 'Housing Society Scrap Collection in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Coordinated residential scrap buying for Mumbai cooperative housing societies within 5 km of Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'housing-society-scrap-collection',
    imageAlt: 'Illustrative scene of workers loading discarded metal window grills, pipes and household scrap into a pickup tempo outside a housing society',
    shortDesc:
      'Organized residential scrap collection for cooperative housing societies during clean-up drives near Byculla.',
    intro:
      'Cooperative housing societies in Byculla, Mazgaon, Sandhurst Road, Nagpada and Mumbai Central regularly organize compound clean-ups or seasonal society clearouts where multiple flats gather household scrap in one common area. Istiyak Bhangar Wala coordinates straightforward society-level residential scrap buying with transparent weighing.',
    audience: [
      'Cooperative housing society managing committees planning clean-up days',
      'Apartment buildings clearing abandoned bicycles, metal racks and old appliances',
      'Multi-flat residential societies scheduling grouped household scrap pickup',
      'Residential wing committees within 5 km of 2 Taki, Sandhurst Road',
    ],
    acceptedItems: [
      'Combined household newspapers, cartons and domestic plastics from flats',
      'Unused bicycles, metal shoe racks, trunks, gates and iron scrap',
      'Disused society lobby fans, old water motors and residential appliances',
      'Sorted copper, brass, aluminium and steel items from member homes',
    ],
    processSteps: [
      'Society representative or resident calls +91 90291 13843 with approximate scrap details.',
      'Confirm society gate timing, loading space and accepted material categories.',
      'Materials are sorted by type and weighed transparently in the compound.',
      'Direct handover is completed cleanly without leaving mess in the society premises.',
    ],
    practicalNotes: [
      'Covers residential cooperative housing societies only—not commercial malls or industrial estates.',
      'Please ensure abandoned building items have society committee clearance before sale.',
      'Advance scheduling helps us arrange appropriate transport for larger residential batches.',
    ],
    relatedMaterials: ['iron', 'metal-cupboard', 'newspaper', 'cardboard', 'electric-motor', 'mixed-household'],
    faqs: [
      {
        question: 'Can multiple flats combine scrap for one society visit?',
        answer:
          'Yes, grouped flat clean-ups in the same housing society are easy to coordinate when scheduled in advance over phone or WhatsApp.',
      },
      {
        question: 'Can each flat’s scrap be weighed separately?',
        answer:
          'Yes, if residents label or stack their bundles separately, each batch can be weighed individually during the visit.',
      },
      {
        question: 'Do you buy old society water pump motors?',
        answer:
          'Residential building water pump motors and small domestic motors can be inspected and weighed; share photos on WhatsApp to confirm.',
      },
      {
        question: 'Do you serve commercial complexes or factories?',
        answer:
          'No, our service is dedicated strictly to residential homes and cooperative housing societies within 5 km of Byculla and Sandhurst Road.',
      },
    ],
  },
  {
    slug: 'mixed-household-scrap',
    title: 'Mixed Household Scrap',
    seoTitle: 'Mixed Household Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell mixed household bhangar during home cleaning or shifting near Byculla & Sandhurst Road. Call +91 90291 13843 for evaluation.',
    imageKey: 'mixed-household-scrap-collection',
    imageAlt: 'Illustrative assortment of mixed household scrap including window grills, refrigerator, washing machine, AC, TV, newspapers, wires and utensils',
    shortDesc:
      'Convenient evaluation and sorting for mixed household bhangar from home clean-ups, renovations or shifting.',
    intro:
      'During Diwali cleaning, monsoon prep, home painting or flat shifting, most households end up with a mix of everything—old pressure cookers, tangled wires, cracked plastic buckets, newspapers, fans and odd metal pieces. Instead of turning away unsorted piles, Istiyak Bhangar Wala helps inspect, group and buy accepted mixed household scrap.',
    audience: [
      'Tenants packing up to shift flats in South-Central Mumbai',
      'Families doing deep seasonal cleaning of lofts and storerooms',
      'Homeowners clearing leftover items after flat renovation or painting',
      'Residents who have small quantities of many different household materials',
    ],
    acceptedItems: [
      'Mixed kitchen utensils (steel, aluminium, brass, old cookers)',
      'Assorted paper, magazines, cardboard and household plastic containers',
      'Broken fans, electrical cords, switches and small home appliances',
      'Old iron rods, folding chairs, metal trunks and household hardware',
    ],
    processSteps: [
      'Gather unwanted residential items in one accessible corner or balcony.',
      'Send a quick overview photo on WhatsApp (+91 90291 13843) or call us.',
      'Keep wet garbage, food waste and restricted chemicals completely separate.',
      'During inspection, items are grouped into key categories for fair weighing.',
    ],
    practicalNotes: [
      'Separating higher-value copper, brass or bare wire from general iron helps you get accurate category rates.',
      'Wet municipal garbage, paint tins with liquid paint and medical waste are not accepted.',
      'Available across verified neighbourhoods within 5 km of 2 Taki, Sandhurst Road, Byculla.',
    ],
    relatedMaterials: ['mixed-household', 'utensils', 'fan', 'electrical-wire', 'newspaper', 'plastic'],
    faqs: [
      {
        question: 'Do I have to separate every screw and wire in mixed scrap?',
        answer:
          'No. Basic separation of paper, plastic and metals is helpful, and our team helps group the main material categories during inspection.',
      },
      {
        question: 'Will mixed scrap get a single flat rate or category rates?',
        answer:
          'Distinct metals like copper, brass, aluminium or appliances can be separated for category pricing, while general mixed lots are evaluated based on composition.',
      },
      {
        question: 'What items should NOT be put in mixed household scrap?',
        answer:
          'Keep out wet kitchen waste, broken glass shards mixed in paper, liquid paints, solvents, pressurized spray cans and medical waste.',
      },
      {
        question: 'Can I book mixed scrap pickup before moving out of my flat?',
        answer:
          'Yes, call us a day or two before your shifting date so we can confirm a convenient collection slot.',
      },
    ],
  },
];
