import type { FAQItem } from './site';

export interface BlogSection {
  id: string;
  heading: string; // Max 4-5 words
  paragraphs: string[];
  bullets?: string[];
  numbered?: string[];
}

export interface BlogPost {
  slug: string;
  title: string; // Max 4-5 words visible H1/Card heading
  category: string;
  seoTitle: string;
  seoDescription: string;
  imageKey: string;
  imageAlt: string;
  excerpt: string;
  intro: string;
  safetyNote?: string;
  sections: BlogSection[];
  relatedMaterialSlugs: string[];
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: FAQItem[];
}

export const BLOGS_PART_1: BlogPost[] = [
  {
    slug: 'sell-scrap-in-byculla',
    title: 'Sell Scrap In Byculla',
    category: 'Local Guides',
    seoTitle: 'How to Sell Household Scrap in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Step-by-step guide to selling residential metal, newspapers, utensils and old appliances in Byculla East & West. Call +91 90291 13843.',
    imageKey: 'sell-scrap-in-byculla',
    imageAlt: 'Illustrative scene of residents sorting steel utensils, ceiling fan, electric motor, microwave, metal cupboard, cardboard and newspapers outside a Mumbai building',
    excerpt:
      'A practical step-by-step guide for Byculla East and Byculla West residents selling household scrap, old appliances and raddi.',
    intro:
      'Living in a busy Mumbai neighbourhood like Byculla East or Byculla West means loft, balcony and utility space fills up quickly with old newspapers, dented utensils, broken ceiling fans and outdated appliances. Knowing how to sort and coordinate a residential pickup keeps your home clutter-free and ensures every material category is weighed accurately.',
    sections: [
      {
        id: 'sort-categories',
        heading: 'Group Your Household Materials',
        paragraphs: [
          'Before calling a local bhangar wala in Byculla, spend ten minutes grouping items into broad categories. Keeping dry paper away from kitchen metals prevents damp damage and makes on-site weighing much quicker.',
        ],
        numbered: [
          'Paper and Cardboard: Tie daily newspapers, old textbooks and flattened delivery cartons into flat stacks.',
          'Metals: Keep brass taps, copper wires, aluminium cookers and stainless steel vessels separate from rusted iron items.',
          'Old Appliances: Place non-working fans, mixers, uninstalled ACs or fridges in an accessible hallway spot.',
          'Clean Plastics: Rinse cracked plastic buckets, tubs and bottles so no liquid spills in society corridors.',
        ],
      },
      {
        id: 'building-access',
        heading: 'Check Society Access Rules',
        paragraphs: [
          'Byculla includes both heritage chawls and modern high-rise cooperative housing societies. Many newer towers near Byculla East and West have specific service-lift hours or security gate visitor rules for moving bulky cupboards, refrigerators or washing machines.',
          'Confirming lift timings and floor access before calling saves everyone waiting time at the building gate.',
        ],
      },
      {
        id: 'call-confirm',
        heading: 'Confirm Rates And Pickup',
        paragraphs: [
          'Because Istiyak Bhangar Wala operates nearby from Near 2 Taki, Sandhurst Road, Byculla, you can call +91 90291 13843 or share quick photos on WhatsApp before pickup. Explain your lane or society name, list your materials and agree on a convenient residential collection slot.',
        ],
        bullets: [
          'Ask current per-kg rates for copper, brass, aluminium, iron and newspapers.',
          'Verify whether uninstalled appliances will be priced per unit or by weight.',
          'Keep wet household garbage and restricted liquids completely out of the scrap batch.',
        ],
      },
    ],
    relatedMaterialSlugs: ['iron', 'copper', 'newspaper', 'ac'],
    relatedServiceSlugs: ['residential-scrap', 'household-scrap-pickup', 'housing-society-scrap'],
    relatedLocationSlugs: ['byculla', 'sandhurst-road', 'mazgaon'],
    relatedBlogSlugs: ['sandhurst-road-scrap-guide', 'household-scrap-selling-tips', 'household-scrap-prices'],
    faqs: [
      {
        question: 'Do you cover both Byculla East and Byculla West flats?',
        answer:
          'Yes, residential homes and housing societies across both Byculla East and Byculla West fall within our 5 km service zone.',
      },
      {
        question: 'Can I share scrap photos on WhatsApp before calling?',
        answer:
          'Yes, messaging clear photos to +91 90291 13843 helps us confirm acceptance and current buying guidance.',
      },
      {
        question: 'Do you handle factory or warehouse scrap near Byculla?',
        answer:
          'No, Istiyak Bhangar Wala buys strictly residential and household scrap rather than industrial scrap.',
      },
      {
        question: 'Should I dismantle old ACs before pickup in Byculla?',
        answer:
          'Yes, have a qualified AC technician safely disconnect power and refrigerants prior to collection.',
      },
    ],
  },
  {
    slug: 'sandhurst-road-scrap-guide',
    title: 'Sandhurst Road Scrap Guide',
    category: 'Local Guides',
    seoTitle: 'Residential Scrap Selling Near Sandhurst Road & 2 Taki | Istiyak Bhangar Wala',
    seoDescription:
      'Local residential scrap selling guide for Sandhurst Road and 2 Taki (Do Tanki), Mumbai. Call +91 90291 13843 for direct home scrap enquiries.',
    imageKey: 'sandhurst-road-scrap-guide',
    imageAlt: 'Illustrative scene of residents and collectors inspecting a ceiling fan, newspapers, utensils and microwave on a cart near an elevated Mumbai railway line',
    excerpt:
      'How residents around Sandhurst Road and 2 Taki (Do Tanki) can prepare and sell household scrap smoothly.',
    intro:
      'Around Sandhurst Road, 2 Taki (Do Tanki) and neighbouring residential lanes, families live in a mix of long-standing apartments and redeveloped multi-storey flats. Clearing unwanted household scrap safely through narrow lanes and staircases becomes simple when you prepare items cleanly ahead of time.',
    sections: [
      {
        id: 'common-items',
        heading: 'Common Neighbourhood Scrap Items',
        paragraphs: [
          'Homes around 2 Taki and Sandhurst Road frequently upgrade kitchenware, bathroom plumbing fittings, ceiling fans and cooling appliances during annual maintenance.',
        ],
        bullets: [
          'Brass bathroom taps, valves, padlocks and copper plumbing offcuts.',
          'Old stainless steel vessels, aluminium pressure cookers and tiffin boxes.',
          'Monthly stacks of newspapers, school textbooks and delivery boxes.',
          'Replaced window ACs, geysers, mixer grinders and tangled house wires.',
        ],
      },
      {
        id: 'lane-coordination',
        heading: 'Coordinate Timing Around Busy Lanes',
        paragraphs: [
          'Because streets around Sandhurst Road and Do Tanki stay lively through mid-day, sharing a clear landmark and preferred residential timing helps collection happen without blocking building entrances.',
        ],
      },
      {
        id: 'direct-enquiry',
        heading: 'Direct Local Phone Enquiry',
        paragraphs: [
          'Istiyak Bhangar Wala is based right near 2 Taki, Sandhurst Road, Byculla. Call +91 90291 13843 or message on WhatsApp to ask today’s rates for your items without dealing with middlemen or online forms.',
        ],
      },
    ],
    relatedMaterialSlugs: ['brass', 'copper', 'utensils', 'fan'],
    relatedServiceSlugs: ['residential-scrap', 'metal-scrap', 'mixed-household-scrap'],
    relatedLocationSlugs: ['sandhurst-road', 'bhendi-bazaar', 'dongri'],
    relatedBlogSlugs: ['sell-scrap-in-byculla', 'brass-scrap-selling-guide', 'copper-scrap-price-guide'],
    faqs: [
      {
        question: 'How close is Istiyak Bhangar Wala to Do Tanki?',
        answer:
          'Our business base is Near 2 Taki, Sandhurst Road, Byculla, making Do Tanki our immediate home neighbourhood.',
      },
      {
        question: 'Can walk-up flat residents call for heavy items like fridges?',
        answer:
          'Yes, simply mention your floor number and staircase details on the call so we can plan properly.',
      },
      {
        question: 'Do you buy commercial shop stock near Sandhurst Road?',
        answer:
          'No. We focus strictly on residential household scrap from flats and homes.',
      },
      {
        question: 'How are brass taps and copper wires weighed?',
        answer:
          'Brass, copper, aluminium, iron and paper are inspected and weighed separately according to category.',
      },
    ],
  },
  {
    slug: 'household-scrap-selling-tips',
    title: 'Household Scrap Selling Tips',
    category: 'Selling Guides',
    seoTitle: '10 Practical Tips for Preparing Residential Scrap | Istiyak Bhangar Wala',
    seoDescription:
      '10 practical tips for Mumbai homeowners to sort, store safely and prepare household scrap before calling a local scrap buyer.',
    imageKey: 'household-scrap-selling-tips',
    imageAlt: 'Illustrative scene of a homeowner handing tied newspapers beside cardboard, plastic bottles, fan, mixer, printer and a weighing scale',
    excerpt:
      'Ten straightforward tips to help Mumbai households sort metals, protect paper from dampness and get fair scrap weighing.',
    intro:
      'Whether you are doing festive cleaning or shifting apartments, a little preparation before calling your local residential scrap buyer saves time and protects the value of your materials. Follow these ten practical residential tips.',
    sections: [
      {
        id: 'ten-tips',
        heading: 'Ten Practical Scrap Preparation Tips',
        paragraphs: [
          'Preparing residential bhangar does not require heavy labour—just basic sorting and safe handling.',
        ],
        numbered: [
          'Keep newspapers and cardboard off damp floors so monsoon moisture does not spoil paper weight.',
          'Separate high-value copper and brass items from everyday iron and steel.',
          'Never burn PVC-coated wires to strip copper; sell insulated wiring intact.',
          'Check old textbooks, diaries and folders for personal certificates or bank papers.',
          'Wipe or remove personal hard drives from dead laptops and desktop CPUs.',
          'Rinse leftover oil or detergent out of empty plastic containers and bottles.',
          'Flatten corrugated delivery boxes and remove bulky thermocol packaging.',
          'Have technicians safely disconnect ACs, geysers and ceiling fans before pickup.',
          'Keep wet kitchen waste, broken glass and chemical tins completely out of scrap piles.',
          'Take clear photos in daylight so you can share them on WhatsApp for quick rate guidance.',
        ],
      },
      {
        id: 'digital-weighing',
        heading: 'Transparent Category Weighing',
        paragraphs: [
          'Once your materials are broadly separated, each group—such as metals, raddi or plastic—can be weighed clearly in front of you during collection.',
        ],
      },
    ],
    relatedMaterialSlugs: ['mixed-household', 'newspaper', 'copper', 'plastic'],
    relatedServiceSlugs: ['mixed-household-scrap', 'household-scrap-pickup', 'paper-plastic-scrap'],
    relatedLocationSlugs: ['byculla', 'sandhurst-road', 'nagpada'],
    relatedBlogSlugs: ['household-scrap-prices', 'copper-scrap-price-guide', 'electronic-scrap-selling-guide'],
    faqs: [
      {
        question: 'Do I have to weigh my scrap at home before calling?',
        answer:
          'No, approximate counts or photos are enough when calling; exact weighing happens during collection.',
      },
      {
        question: 'Why should copper and brass be separated from iron?',
        answer:
          'Copper and brass carry higher per-kg buying rates than iron, so separating them prevents undervaluation.',
      },
      {
        question: 'What items should never go into household scrap?',
        answer:
          'Wet food garbage, leaking batteries, aerosol cans, liquid paint and medical waste must be kept separate.',
      },
      {
        question: 'How do I reach Istiyak Bhangar Wala?',
        answer:
          'Call or WhatsApp +91 90291 13843 if your home is within 5 km of Near 2 Taki, Sandhurst Road, Byculla.',
      },
    ],
  },
  {
    slug: 'copper-scrap-price-guide',
    title: 'Copper Scrap Price Guide',
    category: 'Material Guides',
    seoTitle: 'Copper Scrap Identification & 5 Pricing Factors | Istiyak Bhangar Wala',
    seoDescription:
      'Learn how to identify household copper (tamba) scrap and the five factors affecting copper scrap prices in Mumbai. Call +91 90291 13843.',
    imageKey: 'copper-scrap-price-guide',
    imageAlt: 'Illustrative scene of a scrap buyer inspecting used copper wire coils, copper pipes, sheets and fittings beside a digital weighing scale',
    excerpt:
      'How to spot genuine household copper (tamba) and the five key factors that influence local copper scrap buying rates.',
    intro:
      'Copper—known locally as tamba—is one of the most valuable metals found in residential homes during electrical rewiring, plumbing changes or AC replacement. Knowing what counts as clean copper versus coated or mixed copper helps you understand how local buyers grade it.',
    sections: [
      {
        id: 'identify-copper',
        heading: 'Spotting Genuine Residential Copper',
        paragraphs: [
          'Pure copper has a warm reddish-orange sheen when lightly scratched and is non-magnetic. Beware of copper-clad aluminium (CCA) wires used in some cheap speaker or LAN cords, which show silvery aluminium inside a thin copper coating.',
        ],
        bullets: [
          'House rewiring strands (bright bare copper inside PVC sleeves).',
          'Old AC copper refrigerant pipes and condenser loops.',
          'Traditional copper water bottles, kalash and pooja lotas.',
          'Internal copper stator windings from burnt ceiling fans or water pumps.',
        ],
      },
      {
        id: 'five-factors',
        heading: 'Five Copper Pricing Factors',
        paragraphs: [
          'Rather than one flat rate, residential copper scrap is evaluated on five practical factors:',
        ],
        numbered: [
          'Purity and Bare Condition: Clean, bright bare copper grades higher than tarnished or soldered copper.',
          'Insulation Weight: PVC-jacketed wires include plastic weight, so bare stripped wire and insulated wire are priced separately.',
          'Attached Metals or Foam: Brass flare nuts, steel brackets or thick foam sleeves on AC pipes reduce pure copper ratio.',
          'Burnt vs Unburnt Copper: Burning wire plastic blackens and oxidizes copper, reducing grade—keep wire unburnt.',
          'Prevailing Local Market Rates: Daily metal market demand and total net weight.',
        ],
      },
    ],
    relatedMaterialSlugs: ['copper', 'electrical-wire', 'ac', 'electric-motor'],
    relatedServiceSlugs: ['metal-scrap', 'residential-scrap'],
    relatedLocationSlugs: ['sandhurst-road', 'byculla', 'dongri'],
    relatedBlogSlugs: ['brass-scrap-selling-guide', 'household-scrap-prices', 'sell-old-ac-scrap'],
    faqs: [
      {
        question: 'Is bare copper wire worth more than insulated PVC house wire?',
        answer:
          'Yes, bare copper has no plastic weight, while insulated wire is priced factoring in insulation thickness.',
      },
      {
        question: 'Can a magnet tell copper apart from copper-plated iron?',
        answer:
          'Yes. Pure copper is non-magnetic; if a magnet sticks strongly, the core is iron or steel.',
      },
      {
        question: 'Do you buy old copper water bottles and vessels?',
        answer:
          'Yes, unwanted residential copper utensils and bottles are accepted within our 5 km area.',
      },
      {
        question: 'How do I check today’s copper scrap rate in Mumbai?',
        answer:
          'Call +91 90291 13843 or message clear photos on WhatsApp for current copper buying guidance.',
      },
    ],
  },
  {
    slug: 'brass-scrap-selling-guide',
    title: 'Brass Scrap Selling Guide',
    category: 'Material Guides',
    seoTitle: 'Household Brass (Pital) Scrap Selling Guide | Istiyak Bhangar Wala',
    seoDescription:
      'Identify common household brass items like bathroom taps, valves and utensils, and learn selling tips in Mumbai. Call +91 90291 13843.',
    imageKey: 'brass-scrap-selling-guide',
    imageAlt: 'Illustrative scene of old tarnished brass taps, utensils and plumbing fittings being inspected beside a digital weighing scale',
    excerpt:
      'A practical guide to common residential brass (pital) items found in Mumbai homes and how to prepare them for sale.',
    intro:
      'Brass—or pital—hides in plain sight across Mumbai homes, especially when bathrooms are renovated or old kitchen trunks are unpacked. Many chrome-plated bathroom faucets look silver on the outside but have solid brass bodies underneath.',
    sections: [
      {
        id: 'common-brass',
        heading: 'Common Household Brass Items',
        paragraphs: [
          'Before tossing old plumbing hardware into mixed iron scrap, check whether those heavy fittings are actually brass:',
        ],
        bullets: [
          'Bathroom bibcocks, mixer taps, angle valves and heavy shower arms.',
          'Old solid padlocks, tower bolts, door handles and brass hinges.',
          'Traditional brass plates, parat, oil lamps and heavy kitchen vessels.',
          'Gas stove burner rings and old brass regulator valves.',
        ],
      },
      {
        id: 'check-brass',
        heading: 'Simple Home Brass Checks',
        paragraphs: [
          'Brass is noticeably heavier than aluminium or zinc die-cast fittings and is not attracted to a household magnet. Chrome-plated brass fittings reveal a warm yellowish-gold metal if lightly scratched on the underside thread.',
        ],
      },
      {
        id: 'prep-brass',
        heading: 'Preparing Brass For Weighing',
        paragraphs: [
          'Unscrew plastic tap handles, rubber washers or flexible steel braided hoses if easily removable, and store brass separately from iron so it is weighed under the right category.',
        ],
      },
    ],
    relatedMaterialSlugs: ['brass', 'utensils', 'copper', 'stainless-steel'],
    relatedServiceSlugs: ['metal-scrap', 'residential-scrap'],
    relatedLocationSlugs: ['bhuleshwar', 'grant-road', 'sandhurst-road'],
    relatedBlogSlugs: ['copper-scrap-price-guide', 'aluminium-scrap-identification', 'household-scrap-selling-tips'],
    faqs: [
      {
        question: 'Are chrome-plated silver-looking bathroom taps bought as brass?',
        answer:
          'Heavy solid brass bathroom taps with chrome plating are inspected and accepted as brass scrap.',
      },
      {
        question: 'How is brass different from zinc alloy taps?',
        answer:
          'Zinc-cast fittings are lighter and show silvery-grey metal underneath; solid brass shows yellow metal.',
      },
      {
        question: 'Do you buy old brass padlocks and gas burner rings?',
        answer:
          'Yes, household brass hardware and gas burner rings are accepted.',
      },
      {
        question: 'Where can I ask today’s pital scrap price?',
        answer:
          'Call +91 90291 13843 or WhatsApp photos to Istiyak Bhangar Wala.',
      },
    ],
  },
  {
    slug: 'iron-scrap-in-mazgaon',
    title: 'Iron Scrap In Mazgaon',
    category: 'Local Guides',
    seoTitle: 'Selling Residential Iron Scrap in Mazgaon, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Guide for Mazgaon & Dockyard Road residents selling rusted iron grills, cupboards and residential loha scrap. Call +91 90291 13843.',
    imageKey: 'iron-scrap-in-mazgaon',
    imageAlt: 'Illustrative street scene of rusted iron pipes, discarded metal gates, gears and old iron sheets stacked outside Mumbai buildings',
    excerpt:
      'How Mazgaon homeowners and cooperative societies handle rusted residential iron grills, cupboards and household loha scrap.',
    intro:
      'In Mazgaon and around Dockyard Road, proximity to Mumbai’s coastal sea air causes balcony iron grills, steel almirahs, folding beds and washing machine frames to rust faster than inland neighbourhoods. Timely clearance keeps residential flats safe and tidy.',
    sections: [
      {
        id: 'mazgaon-iron',
        heading: 'Residential Iron Items In Mazgaon',
        paragraphs: [
          'During monsoon repairs or society painting projects, Mazgaon households frequently clear out weathered iron items:',
        ],
        bullets: [
          'Detached balcony iron grills, window safety bars and old gate sections.',
          'Rusted bottom steel cupboards, metal trunks and folding iron cots.',
          'Old bicycle frames, iron storage racks and cast-iron stove stands.',
        ],
      },
      {
        id: 'rust-and-weight',
        heading: 'How Rust Affects Iron Grading',
        paragraphs: [
          'Surface rust on household iron is normal in Mumbai’s humidity and still accepted. However, iron frames with heavy loose mortar, wooden shelves or concrete chunks attached must be cleaned or factored during inspection.',
        ],
      },
      {
        id: 'society-coordination',
        heading: 'Coordinating Mazgaon Flat Pickup',
        paragraphs: [
          'Because Mazgaon lies directly adjacent to Sandhurst Road and Byculla within our 5 km zone, call +91 90291 13843 with your lane name, floor number and lift size when moving heavy iron cupboards or grill frames.',
        ],
      },
    ],
    relatedMaterialSlugs: ['iron', 'steel', 'metal-cupboard'],
    relatedServiceSlugs: ['metal-scrap', 'housing-society-scrap', 'household-scrap-pickup'],
    relatedLocationSlugs: ['mazgaon', 'byculla', 'dongri'],
    relatedBlogSlugs: ['sell-scrap-in-byculla', 'household-scrap-selling-tips', 'find-local-scrap-buyer'],
    faqs: [
      {
        question: 'Do you buy heavily rusted iron cupboards in Mazgaon?',
        answer:
          'Yes, rusted household almirahs and iron frames are accepted after inspection.',
      },
      {
        question: 'Do you remove iron window grills fixed into concrete walls?',
        answer:
          'No, please have a fabricator or mason detach fixed grills safely before calling for scrap pickup.',
      },
      {
        question: 'Do you serve Dockyard Road societies near Mazgaon?',
        answer:
          'Yes, Dockyard Road and Mazgaon residential areas are covered within our 5 km radius.',
      },
      {
        question: 'Do you buy industrial dockyard iron scrap?',
        answer:
          'No. We buy strictly residential household and society scrap.',
      },
    ],
  },
  {
    slug: 'sell-old-ac-scrap',
    title: 'Sell Old AC Scrap',
    category: 'Appliance Guides',
    seoTitle: 'Safe Guide to Selling Old AC Scrap in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Safe steps before selling an old window or split AC as scrap in Mumbai within 5 km of Byculla. Call +91 90291 13843.',
    imageKey: 'sell-old-ac-scrap',
    imageAlt: 'Illustrative scene of discarded window air conditioners and split AC outdoor units loaded onto a wooden cart outside a residential building',
    excerpt:
      'Important safety steps and price considerations before selling an old split or window air conditioner in Mumbai.',
    intro:
      'Replacing an old noisy window AC or non-cooling split AC frees up window sills and balcony space. Because air conditioners contain pressurized refrigerant, electrical capacitors and sharp sheet-metal fins, safe handling before scrap handover is essential.',
    safetyNote:
      'Safety Warning: Never cut copper refrigerant lines, puncture AC compressors or attempt DIY gas release. Always hire a qualified AC technician to recover/seal refrigerant and safely disconnect electrical power.',
    sections: [
      {
        id: 'safe-uninstall',
        heading: 'Safe Uninstallation Comes First',
        paragraphs: [
          'Before calling any scrap buyer, ensure your split or window AC is safely unplugged and uninstalled by a trained AC technician. Refrigerant release is unsafe indoors and harmful to the environment.',
        ],
        numbered: [
          'Switch off the dedicated AC MCB breaker before touching wiring.',
          'Have an AC technician pump down or safely handle refrigerant and cap lines.',
          'Unmount both the indoor blower and outdoor condenser unit carefully.',
          'Keep copper connecting pipes intact rather than cutting or crushing them.',
        ],
      },
      {
        id: 'ac-valuation',
        heading: 'What Affects AC Scrap Price',
        paragraphs: [
          'Air conditioner scrap rates depend on tonnage (1 ton vs 1.5 or 2 ton), whether the condenser uses copper or aluminium coils, and whether the compressor is intact.',
        ],
      },
      {
        id: 'mumbai-pickup',
        heading: 'Arranging Residential AC Pickup',
        paragraphs: [
          'Once uninstalled, call +91 90291 13843 or share a photo of the indoor and outdoor units on WhatsApp if your home is within 5 km of Near 2 Taki, Sandhurst Road, Byculla.',
        ],
      },
    ],
    relatedMaterialSlugs: ['ac', 'copper', 'aluminium', 'electrical-wire'],
    relatedServiceSlugs: ['old-appliance-scrap', 'household-scrap-pickup'],
    relatedLocationSlugs: ['byculla', 'mumbai-central', 'mahalaxmi'],
    relatedBlogSlugs: ['old-refrigerator-scrap-guide', 'copper-scrap-price-guide', 'washing-machine-scrap-guide'],
    faqs: [
      {
        question: 'Can I cut the AC copper pipe myself before selling?',
        answer:
          'No. Do not cut refrigerant lines or dismantle compressors yourself; let a qualified AC technician uninstall the unit safely.',
      },
      {
        question: 'Are copper-coil ACs valued differently from aluminium-coil ACs?',
        answer:
          'Yes, copper condenser ACs typically command higher scrap valuation than aluminium-coil models.',
      },
      {
        question: 'Do you buy only the outdoor AC compressor unit?',
        answer:
          'Yes, individual indoor or outdoor AC units are evaluated based on intact components.',
      },
      {
        question: 'How do I get an AC scrap quote near Byculla?',
        answer:
          'Call +91 90291 13843 or WhatsApp photos of your AC units and tonnage.',
      },
    ],
  },
  {
    slug: 'old-refrigerator-scrap-guide',
    title: 'Old Refrigerator Scrap Guide',
    category: 'Appliance Guides',
    seoTitle: '7 Considerations Before Selling an Old Refrigerator | Istiyak Bhangar Wala',
    seoDescription:
      'Seven practical safety and preparation checks before selling a broken single-door or double-door fridge as scrap in Mumbai.',
    imageKey: 'old-refrigerator-scrap-guide',
    imageAlt: 'Illustrative scene of a scrap collector inspecting an open rusted household refrigerator with a clipboard beside stacked old fridges',
    excerpt:
      'Seven practical checks for Mumbai households preparing an old single-door or double-door fridge for residential scrap pickup.',
    intro:
      'A dead or heavily rusted refrigerator takes up precious floor space in compact Mumbai kitchens. Preparing it safely before calling a scrap buyer prevents water leaks in building lifts and ensures smooth inspection.',
    safetyNote:
      'Safety Warning: Do not puncture freezer evaporators, snap cooling tubes or break open refrigerator compressors—refrigerant gases and compressor oils must remain sealed.',
    sections: [
      {
        id: 'seven-checks',
        heading: 'Seven Practical Fridge Checks',
        paragraphs: [
          'Run through these seven quick checks before scheduling residential refrigerator pickup:',
        ],
        numbered: [
          'Unplug and Defrost Early: Switch off power several hours ahead so freezer ice melts completely.',
          'Empty All Contents: Remove food, bottles, ice trays and loose plastic jars.',
          'Wipe Dry Inside: Absorb pooled defrost water so nothing drips in society elevators.',
          'Do Not Cut Pipes: Keep rear copper/steel cooling lines and the compressor completely sealed.',
          'Note Capacity and Doors: Mention single-door, double-door or mini-fridge when calling.',
          'Check Lift and Doorway Width: Measure tight apartment doors or lift doors for large fridges.',
          'Take a Daylight Photo: Share one front and one back photo on WhatsApp for clear guidance.',
        ],
      },
      {
        id: 'pickup-terms',
        heading: 'Coordinating Building Removal',
        paragraphs: [
          'Call +91 90291 13843 with your locality within 5 km of Sandhurst Road and Byculla, floor level and lift access to confirm collection timing.',
        ],
      },
    ],
    relatedMaterialSlugs: ['refrigerator', 'ac', 'washing-machine', 'microwave'],
    relatedServiceSlugs: ['old-appliance-scrap', 'household-scrap-pickup'],
    relatedLocationSlugs: ['byculla', 'nagpada', 'mumbai-central'],
    relatedBlogSlugs: ['sell-old-ac-scrap', 'washing-machine-scrap-guide', 'household-scrap-prices'],
    faqs: [
      {
        question: 'Should I remove glass shelves before selling my old fridge?',
        answer:
          'Keeping intact shelves taped securely or informing us if glass is cracked helps prevent breakage during transport.',
      },
      {
        question: 'Does a missing compressor lower refrigerator scrap value?',
        answer:
          'Yes, an intact rear compressor contributes significantly to appliance scrap valuation.',
      },
      {
        question: 'Do you buy rusted fridges that no longer turn on?',
        answer:
          'Yes, non-working residential fridges are accepted within our 5 km service zone.',
      },
      {
        question: 'Can you collect commercial cold-storage freezers?',
        answer:
          'No, we purchase domestic residential refrigerators only.',
      },
    ],
  },
];
