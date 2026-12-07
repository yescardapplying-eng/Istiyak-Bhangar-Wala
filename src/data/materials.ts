import type { FAQItem } from './site';

export type MaterialGroup = 'Metals' | 'Paper & Plastic' | 'Old Appliances' | 'Electrical & Household';

export interface ScrapMaterial {
  slug: string;
  title: string; // Max 4-5 words
  category: MaterialGroup;
  seoTitle: string;
  seoDescription: string;
  imageKey: string;
  imageAlt: string;
  shortDesc: string;
  intro: string;
  householdTypes: string[];
  conditionGuide: string;
  priceFactors: string[];
  preparationTips: string[];
  collectionInfo: string;
  relatedSlugs: string[];
  faqs: FAQItem[];
}

export const SCRAP_MATERIALS: ScrapMaterial[] = [
  {
    slug: 'iron',
    title: 'Iron Scrap',
    category: 'Metals',
    seoTitle: 'Iron Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential iron (loha) scrap near 2 Taki, Sandhurst Road and Byculla within 5 km. Call +91 90291 13843 for current iron scrap buying rates.',
    imageKey: 'scrap-iron',
    imageAlt: 'Sorted residential iron scrap including household rods, old bed frame and iron pipes',
    shortDesc: 'Household iron rods, old window grills, metal trunks, bed frames and domestic iron fittings.',
    intro:
      'Iron scrap (commonly called loha bhangar) is one of the heaviest materials cleared during residential repairs, home decluttering and balcony upgrades in Mumbai. Istiyak Bhangar Wala buys clean and moderately weathered household iron items directly from flats and societies within 5 km of Sandhurst Road and Byculla.',
    householdTypes: [
      'Detached iron window grills, safety doors and balcony railings',
      'Old folding beds, iron cot frames and heavy storage trunks',
      'Cast-iron gas stove stands, pan supports and domestic iron pipes',
      'Old household iron racks, tools and rusted bicycle frames',
    ],
    conditionGuide:
      'Solid household iron and heavy cast-iron items are weighed cleanly. Heavy rust flaking, attached concrete chunks or thick plastic coatings can lower net recoverable iron weight.',
    priceFactors: [
      'Thickness and grade (heavy cast/structural household iron vs thin sheet tin)',
      'Degree of rusting or moisture corrosion',
      'Freedom from cement, wood, plaster or heavy non-metal attachments',
      'Total batch weight and prevailing local Mumbai iron buying rates',
    ],
    preparationTips: [
      'Keep detached iron grills free of wet cement mortar or wooden slats where safe.',
      'Separate tin cans and thin painted sheets from heavy solid iron bars.',
      'Stack bulky frames neatly near your doorway or building passage for easy weighing.',
    ],
    collectionInfo:
      'Available across Byculla, Sandhurst Road, Mazgaon, Dongri, Nagpada and covered areas within 5 km. Tell us your floor and lift access when calling for heavy iron pieces.',
    relatedSlugs: ['steel', 'metal-cupboard', 'stainless-steel', 'aluminium'],
    faqs: [
      {
        question: 'Do you buy rusted household iron grills and trunks?',
        answer:
          'Yes, weathered or rusted residential iron grills, trunks and frames are accepted after physical inspection.',
      },
      {
        question: 'Is thin tin sheet priced the same as heavy iron?',
        answer:
          'No. Heavy solid household iron and thin tin/patra sheets generally carry different buying rates.',
      },
      {
        question: 'Do you dismantle fixed window grills from walls?',
        answer:
          'No. Please have fixed grills safely removed beforehand; we inspect and buy already detached residential iron.',
      },
      {
        question: 'How do I ask today’s loha scrap rate in Byculla?',
        answer:
          'Call +91 90291 13843 or message a photo on WhatsApp for today’s residential iron buying guidance.',
      },
    ],
  },
  {
    slug: 'copper',
    title: 'Copper Scrap',
    category: 'Metals',
    seoTitle: 'Copper Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential copper (tamba) wire, AC pipes and copper utensils near Sandhurst Road & Byculla. Call +91 90291 13843 for current copper scrap rates.',
    imageKey: 'scrap-copper',
    imageAlt: 'Clean coiled residential copper wires and copper tubing arranged for scrap weighing',
    shortDesc: 'Bright household copper wire, AC copper tubing, plumbing pipes and old copper vessels.',
    intro:
      'Copper scrap (tamba bhangar) is among the highest-value metals found in Indian homes during rewiring, AC replacement or kitchen clearance. Istiyak Bhangar Wala inspects and weighs residential copper separately using digital scales so households near Byculla and Sandhurst Road receive transparent category valuation.',
    householdTypes: [
      'Clean bare copper wires left over from residential electrical rewiring',
      'Uninstalled AC copper piping and condenser copper tubes',
      'Old household copper water bottles, kalash, pooja vessels and jugs',
      'Clean copper windings recovered from old household motors or fans',
    ],
    conditionGuide:
      'Bright, unburnt bare copper without solder, insulation or grease commands higher grading than tarnished, painted or coated copper tubing.',
    priceFactors: [
      'Copper grade (bright bare wire vs copper tubing vs burnt/tinned copper)',
      'Presence of PVC insulation, brass joints or iron attachments',
      'Cleanliness and absence of oil or AC insulation foam',
      'Net weight and prevailing Mumbai residential copper buying rates',
    ],
    preparationTips: [
      'Keep bare copper coils separate from PVC-coated insulated electrical wires.',
      'Remove foam sleeves from old uninstalled AC copper pipes if easy and safe.',
      'Do NOT burn insulated wires to strip plastic—burning lowers copper grade and creates toxic fumes.',
    ],
    collectionInfo:
      'Copper scrap can be evaluated at your doorstep across our 5 km Mumbai zone or during a combined residential scrap pickup.',
    relatedSlugs: ['electrical-wire', 'brass', 'ac', 'electric-motor'],
    faqs: [
      {
        question: 'Should I burn PVC wire to get bare copper?',
        answer:
          'No. Burning wire damages copper quality, creates hazardous smoke and reduces its scrap grade. We buy insulated wires directly too.',
      },
      {
        question: 'Do you buy old copper water bottles and vessels?',
        answer:
          'Yes, clean household copper bottles, pots and utensils are accepted and weighed as copper scrap.',
      },
      {
        question: 'Is AC copper pipe priced the same as bright copper wire?',
        answer:
          'Copper tubing with solder joints or foam insulation is graded slightly differently from clean bare copper wire; call +91 90291 13843 to ask current rates.',
      },
      {
        question: 'Can I sell small quantities of household copper?',
        answer:
          'Yes, even smaller residential copper batches can be checked when you call or WhatsApp with your locality.',
      },
    ],
  },
  {
    slug: 'brass',
    title: 'Brass Scrap',
    category: 'Metals',
    seoTitle: 'Brass Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential brass (pital) taps, valves, padlocks and utensils near 2 Taki, Sandhurst Road, Byculla. Call +91 90291 13843 for rates.',
    imageKey: 'scrap-brass',
    imageAlt: 'Old Indian residential brass water taps, plumbing valves and brass utensils',
    shortDesc: 'Old brass bathroom taps, plumbing valves, padlocks, lamps and brass kitchen vessels.',
    intro:
      'Brass scrap (pital bhangar) frequently turns up when Mumbai homes replace bathroom plumbing fixtures or clear older kitchen trunks. Istiyak Bhangar Wala buys all residential brass hardware and utensils within 5 km of Sandhurst Road and Byculla.',
    householdTypes: [
      'Old brass bathroom taps, bibcocks, angle valves and shower fittings',
      'Heavy brass padlocks, door handles, latches and hinges',
      'Traditional brass kitchen vessels, parat, plates and decorative items',
      'Gas burner brass rings and old stove valves',
    ],
    conditionGuide:
      'Solid yellow brass free of iron screws, plastic handles or rubber washers weighs cleanest. Chrome-plated brass bathroom fittings are still accepted as brass after checking.',
    priceFactors: [
      'Solid clean brass vs mixed brass fittings with iron/steel inserts',
      'Whether plastic knobs or rubber seals remain attached',
      'Total brass weight and daily local buying rates',
    ],
    preparationTips: [
      'Separate brass taps from steel flexible hoses and plastic handles where simple.',
      'Use a fridge magnet if unsure—pure brass is non-magnetic, while iron fittings stick.',
      'Keep brass items in a separate pouch rather than mixing with iron scrap.',
    ],
    collectionInfo:
      'Available across Byculla, Sandhurst Road, Dongri, Nagpada, Bhuleshwar, Grant Road and covered areas within 5 km.',
    relatedSlugs: ['copper', 'utensils', 'aluminium', 'stainless-steel'],
    faqs: [
      {
        question: 'Do you buy silver-coloured chrome-plated bathroom taps?',
        answer:
          'Yes, most heavy bathroom taps are brass underneath chrome plating and are inspected before weighing.',
      },
      {
        question: 'How can I tell if my old tap is brass or zinc/plastic?',
        answer:
          'Brass is noticeably heavier and shows a yellow-gold colour if lightly scratched. Call or WhatsApp a photo for help.',
      },
      {
        question: 'Do you buy brass pooja items and old utensils?',
        answer:
          'Yes, unwanted residential brass utensils and household items are accepted.',
      },
      {
        question: 'What is the current rate for pital scrap in Mumbai?',
        answer:
          'Call +91 90291 13843 or message on WhatsApp to ask today’s brass scrap buying rate.',
      },
    ],
  },
  {
    slug: 'aluminium',
    title: 'Aluminium Scrap',
    category: 'Metals',
    seoTitle: 'Aluminium Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential aluminium utensils, sliding window frames and pressure cookers near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-aluminium',
    imageAlt: 'Clean residential aluminium sliding window channels and old household aluminium cookware',
    shortDesc: 'Old aluminium pressure cookers, kadhais, sliding window channels, ladders and foil trays.',
    intro:
      'Lightweight yet valuable, aluminium scrap appears in every Indian household—from worn-out pressure cookers and patilas to sliding window sections removed during flat renovation. Istiyak Bhangar Wala buys residential aluminium scrap cleanly across Byculla and nearby neighbourhoods.',
    householdTypes: [
      'Old aluminium pressure cookers, vessels, tiffins and dabbas',
      'Sliding window channels and door frames from flat renovations',
      'Broken aluminium folding ladders and cloth-drying stands',
      'Clean aluminium wiring or household heat-sink fins',
    ],
    conditionGuide:
      'Clean sheet/utensil aluminium and extruded window sections are priced differently from cast aluminium parts or items with steel handles attached.',
    priceFactors: [
      'Aluminium type (utensils/sheet vs extruded window section vs cast aluminium)',
      'Presence of glass, rubber beading, steel rivets or bakelite handles',
      'Cleanliness and total residential batch weight',
    ],
    preparationTips: [
      'Make sure broken glass is safely removed from old aluminium window frames.',
      'Keep bakelite handles or rubber gaskets clear if easy, or let us inspect during weighing.',
      'Separate aluminium vessels from stainless steel utensils.',
    ],
    collectionInfo:
      'We collect residential aluminium scrap within 5 km of Near 2 Taki, Sandhurst Road, Byculla. Call ahead for long window frame lengths.',
    relatedSlugs: ['utensils', 'stainless-steel', 'brass', 'copper'],
    faqs: [
      {
        question: 'Do you buy old aluminium pressure cookers with handles?',
        answer:
          'Yes, residential aluminium pressure cookers and pots are accepted; steel weights/handles may be factored during grading.',
      },
      {
        question: 'Do you accept aluminium sliding window frames with glass?',
        answer:
          'We buy detached aluminium window frames; please confirm beforehand if glass panes are still fitted so we can advise on safe handling.',
      },
      {
        question: 'Is aluminium foil or food-container foil accepted?',
        answer:
          'Only clean, dry, grease-free household foil is worthwhile; soiled food-stained foil is usually not accepted.',
      },
      {
        question: 'How do I check current aluminium scrap buying prices?',
        answer:
          'Call +91 90291 13843 or message us on WhatsApp with photos of your aluminium items.',
      },
    ],
  },
  {
    slug: 'steel',
    title: 'Steel Scrap',
    category: 'Metals',
    seoTitle: 'Steel Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential steel racks, pipes, frames and household steel scrap near Sandhurst Road & Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-steel',
    imageAlt: 'Residential steel storage racks, rods and household steel frame scrap',
    shortDesc: 'Household steel racks, pipe furniture, cloth stands, metal frames and mild steel items.',
    intro:
      'Residential steel scrap—covering mild steel furniture frames, slotted-angle shoe racks, pipe cots and domestic fixtures—takes up significant space once worn out. Istiyak Bhangar Wala buys household steel items from homes within 5 km of Byculla and Sandhurst Road.',
    householdTypes: [
      'Slotted-angle steel shelving and household shoe racks',
      'Tubular steel chair frames, folding tables and sofa frames',
      'Mild steel curtain rods, balcony stands and utility frames',
      'Non-stainless domestic steel buckets and boxes',
    ],
    conditionGuide:
      'Mild steel and powder-coated household steel are checked visually and with a magnet to distinguish them from higher-grade stainless steel.',
    priceFactors: [
      'Mild steel vs kitchen-grade stainless steel alloy',
      'Gauge thickness and structural weight',
      'Attached wooden planks, fabric cushions or plastic caps',
      'Prevailing local steel scrap rates',
    ],
    preparationTips: [
      'Remove wooden shelves, glass tops or foam cushions from steel furniture frames.',
      'Fold or flatten collapsible racks to save corridor space.',
      'Keep stainless steel vessels separate from painted mild steel racks.',
    ],
    collectionInfo:
      'Collected directly from residential flats and societies across our 5 km Mumbai service area.',
    relatedSlugs: ['iron', 'stainless-steel', 'metal-cupboard', 'utensils'],
    faqs: [
      {
        question: 'What is the difference between mild steel and stainless steel scrap?',
        answer:
          'Mild steel (used in racks and pipe furniture) rusts over time and is magnetic; stainless steel (kitchen vessels) resists rust and generally fetches a different rate.',
      },
      {
        question: 'Do you take steel chair frames if the plastic seat is broken?',
        answer:
          'Yes, removing broken plastic or plywood parts helps get cleaner steel weighing.',
      },
      {
        question: 'Do you buy steel almirahs or cupboards?',
        answer:
          'Yes, residential steel and iron cupboards are accepted; please mention floor and lift access when calling.',
      },
      {
        question: 'How do I check current steel scrap rates?',
        answer:
          'Call +91 90291 13843 or WhatsApp photos for current Mumbai buying guidance.',
      },
    ],
  },
  {
    slug: 'stainless-steel',
    title: 'Stainless Steel Scrap',
    category: 'Metals',
    seoTitle: 'Stainless Steel Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential stainless steel utensils, sinks and kitchenware near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-stainless-steel',
    imageAlt: 'Stack of old Indian stainless steel kitchen plates, vessels and bowls ready for scrap sale',
    shortDesc: 'Old stainless steel kitchen vessels, thalis, dabbas, kitchen sinks and SS racks.',
    intro:
      'Stainless steel (SS) scrap from kitchens—such as dented patilas, old thalis, tiffin boxes, thermos flasks and replaced kitchen sinks—is distinct from ordinary iron and mild steel. Istiyak Bhangar Wala weighs clean residential stainless steel separately across our 5 km Mumbai coverage zone.',
    householdTypes: [
      'Dented or mismatched stainless steel plates, bowls, glasses and dabbas',
      'Replaced residential stainless steel kitchen sinks and drainers',
      'SS kitchen dish racks, utensil stands and towel rods',
      'Old stainless steel water filter drums',
    ],
    conditionGuide:
      'Non-magnetic 304/202 grade kitchen stainless steel is graded separately from magnetic lower-grade steel or plastic-lined flasks.',
    priceFactors: [
      'Stainless steel grade (non-magnetic kitchen SS vs magnetic steel)',
      'Absence of heavy copper/aluminium bottoms or plastic insulation',
      'Cleanliness and total weight',
    ],
    preparationTips: [
      'Empty and rinse utensils dry before stacking.',
      'Separate plastic lids from stainless steel lunch boxes and dabbas.',
      'Keep stainless steel cookware separate from aluminium vessels.',
    ],
    collectionInfo:
      'Picked up alongside household utensils, appliances or mixed scrap within 5 km of 2 Taki, Sandhurst Road.',
    relatedSlugs: ['utensils', 'steel', 'aluminium', 'brass'],
    faqs: [
      {
        question: 'Why does a magnet matter for stainless steel scrap?',
        answer:
          'Buyers check SS grades with a magnet because non-magnetic food-grade stainless steel typically differs in composition and rate from magnetic grades.',
      },
      {
        question: 'Do you buy old stainless steel kitchen sinks?',
        answer:
          'Yes, already uninstalled residential SS kitchen sinks are accepted after cleaning off cement or silicone chunks.',
      },
      {
        question: 'Are steel vacuum flasks accepted as pure stainless steel?',
        answer:
          'Insulated flasks contain plastic caps and inner seals, so they are inspected accordingly.',
      },
      {
        question: 'How do I check SS scrap rates today?',
        answer:
          'Call +91 90291 13843 or message on WhatsApp to ask today’s stainless steel buying rate.',
      },
    ],
  },
  {
    slug: 'newspaper',
    title: 'Newspaper Scrap',
    category: 'Paper & Plastic',
    seoTitle: 'Old Newspaper (Raddi) Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old newspapers (raddi) in Byculla, Sandhurst Road, Dongri & Mazgaon within 5 km. Call +91 90291 13843 for today’s raddi rate.',
    imageKey: 'scrap-newspaper',
    imageAlt: 'Neatly stacked twine-tied bundles of old Indian newspapers in natural light',
    shortDesc: 'Monthly stacks of clean, dry English, Hindi, Marathi and Urdu household newspapers.',
    intro:
      'Old newspapers (raddi) are the most frequent residential scrap item in Mumbai flats. Whether you collect two months of daily papers or are clearing a loft stacked over the year, Istiyak Bhangar Wala buys dry, bundled newspapers across Byculla, Sandhurst Road, Dongri, Mazgaon and nearby neighbourhoods.',
    householdTypes: [
      'Daily English, Marathi, Hindi, Gujarati and Urdu newspapers',
      'Weekend newspaper supplements stored neatly indoors',
      'Clean bundled stacks from residential flats and societies',
    ],
    conditionGuide:
      'Clean, dry, flat-stacked newspapers receive standard newspaper raddi rates. Damp, monsoon-soaked, mouldy or oil-stained sheets lose value or may be declined.',
    priceFactors: [
      'Dryness and storage condition (no water damage or termite holes)',
      'Separation from glossy magazines and cardboard boxes',
      'Total weight and prevailing Mumbai raddi rates',
    ],
    preparationTips: [
      'Store newspaper stacks off damp balcony floors during Mumbai monsoon.',
      'Tie bundles securely with twine or rope for quick weighing.',
      'Remove glossy promotional inserts or plastic wrappers if any.',
    ],
    collectionInfo:
      'Call +91 90291 13843 to check today’s newspaper rate and confirm pickup availability in your building.',
    relatedSlugs: ['paper', 'cardboard', 'plastic', 'mixed-household'],
    faqs: [
      {
        question: 'Are newspapers priced differently from notebooks and cardboard?',
        answer:
          'Yes, clean newsprint raddi usually has a different rate from mixed books, magazines or corrugated cartons.',
      },
      {
        question: 'Do you pick up small monthly newspaper stacks?',
        answer:
          'Call +91 90291 13843 with your locality and approximate bundle size to confirm doorstep collection.',
      },
      {
        question: 'What if some newspapers got wet in the rain?',
        answer:
          'Dry them out completely if lightly damp; heavily soggy or mildewed paper cannot be weighed as clean raddi.',
      },
      {
        question: 'Do you weigh newspapers on a digital scale?',
        answer:
          'Yes, bundles are weighed transparently in front of you during handover.',
      },
    ],
  },
  {
    slug: 'paper',
    title: 'Books And Paper Scrap',
    category: 'Paper & Plastic',
    seoTitle: 'Old Books & Paper Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old school books, notebooks, magazines and home paper scrap near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-paper',
    imageAlt: 'Sorted stacks of old residential textbooks, notebooks and magazines tied for recycling',
    shortDesc: 'Old school textbooks, college notes, spiral notebooks, magazines and home study paper.',
    intro:
      'After academic exams or spring cleaning, families end up with stacks of old textbooks, used notebooks, guidebooks and magazines. Istiyak Bhangar Wala buys clean household books and paper scrap within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Old school and college textbooks and exam guides',
      'Used exercise notebooks and rough study sheets',
      'Glossy magazines, catalogues and residential pamphlets',
      'Plain home printing paper and old diaries',
    ],
    conditionGuide:
      'Dry paper free of food stains, plastic covers and heavy spiral metal bindings weighs cleanly. Hardcover books may be graded differently from loose white/exercise paper.',
    priceFactors: [
      'Paper type (uncoated notebook/white paper vs glossy magazines vs hardbound books)',
      'Presence of thick plastic covers or metal spiral rings',
      'Dryness and total weight',
    ],
    preparationTips: [
      'Sort out any important certificates, bank statements or personal IDs before packing.',
      'Remove plastic book jackets and loose polythene sleeves.',
      'Keep newspapers in a separate stack from glossy magazines and textbooks.',
    ],
    collectionInfo:
      'Available across all verified neighbourhoods within 5 km of Sandhurst Road and Byculla.',
    relatedSlugs: ['newspaper', 'cardboard', 'plastic', 'mixed-household'],
    faqs: [
      {
        question: 'Should I remove spiral bindings from notebooks?',
        answer:
          'Removing metal or plastic spirals helps keep paper clean, though intact notebooks are also accepted after inspection.',
      },
      {
        question: 'Are glossy magazines bought at the same rate as white paper?',
        answer:
          'No, coated/glossy magazine paper and plain white/book paper often carry different buying rates.',
      },
      {
        question: 'Do you buy old residential study books in bulk after exams?',
        answer:
          'Yes, call +91 90291 13843 when clearing academic books and notebooks.',
      },
      {
        question: 'Can I include shredded or torn paper sheets?',
        answer:
          'Clean dry paper packed neatly in a paper bag or carton can be inspected during collection.',
      },
    ],
  },
  {
    slug: 'cardboard',
    title: 'Cardboard Scrap',
    category: 'Paper & Plastic',
    seoTitle: 'Cardboard Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell flattened household corrugated cardboard boxes and moving cartons near Sandhurst Road & Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-cardboard',
    imageAlt: 'Flattened and neatly tied brown corrugated household cardboard boxes',
    shortDesc: 'Online delivery cartons, appliance packaging boxes, shifting cartons and brown board.',
    intro:
      'E-commerce deliveries, new appliance boxes and flat-shifting cartons leave stacks of corrugated cardboard (puttha) occupying balcony corners. Istiyak Bhangar Wala buys dry, flattened residential cardboard scrap within 5 km of Byculla and Sandhurst Road.',
    householdTypes: [
      'Corrugated e-commerce delivery boxes and household cartons',
      'Appliance packaging boxes (TV, fridge, AC and microwave cartons)',
      'Heavy moving boxes left after shifting flats',
      'Clean brown paperboard packaging',
    ],
    conditionGuide:
      'Dry corrugated brown cardboard without thermocol blocks, bubble wrap or wet food stains is ideal.',
    priceFactors: [
      'Corrugated brown box quality vs mixed thin grey carton board',
      'Dryness and absence of oil or food grease',
      'Total weight and local Mumbai cardboard rates',
    ],
    preparationTips: [
      'Remove thermocol inserts, plastic strapping and bubble wrap from cartons.',
      'Flatten boxes along the creases and tie them into flat stacks.',
      'Keep cardboard away from damp bathroom or balcony water.',
    ],
    collectionInfo:
      'Easy doorstep collection subject to confirmation within 5 km of Near 2 Taki, Sandhurst Road.',
    relatedSlugs: ['newspaper', 'paper', 'plastic', 'mixed-household'],
    faqs: [
      {
        question: 'Do you accept online shopping boxes with shipping labels still on?',
        answer:
          'Yes, though we recommend peeling off or scratching out your personal address and phone label for privacy.',
      },
      {
        question: 'Do you take thermocol packing along with cardboard?',
        answer:
          'Thermocol is usually not bought as cardboard scrap; keep it separate before handover.',
      },
      {
        question: 'Does flattening cartons help?',
        answer:
          'Yes! Flattening cartons saves space and makes stacking and weighing quick.',
      },
      {
        question: 'Do you collect commercial warehouse cartons?',
        answer:
          'No, we collect residential household cardboard rather than commercial godown or factory packaging.',
      },
    ],
  },
  {
    slug: 'plastic',
    title: 'Plastic Scrap',
    category: 'Paper & Plastic',
    seoTitle: 'Household Plastic Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell clean residential plastic buckets, tubs, chairs, drums and bottles near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-plastic',
    imageAlt: 'Sorted clean residential plastic buckets, tubs, storage containers and bottles',
    shortDesc: 'Broken plastic buckets, tubs, stools, storage drums, toys and clean domestic bottles.',
    intro:
      'Cracked bathroom buckets, broken plastic chairs, faded storage tubs and empty household drums clutter balconies quickly. Istiyak Bhangar Wala buys sorted domestic hard and rigid plastic scrap from homes within 5 km of Byculla and Sandhurst Road.',
    householdTypes: [
      'Cracked plastic buckets, mugs, laundry baskets and bathing tubs',
      'Broken moulded plastic chairs, stools and household crates',
      'Empty clean plastic water drums, jars and PET beverage bottles',
      'Old household plastic toys and storage boxes (non-electrical)',
    ],
    conditionGuide:
      'Clean, rigid household plastics free of liquid residue, soil or chemical grime are easiest to grade. Thin single-use wrappers and dirty food pouches are generally excluded.',
    priceFactors: [
      'Plastic category (hard bucket/chair plastic vs PET bottles vs thin packaging)',
      'Cleanliness and absence of metal screws, wheels or cement',
      'Total sorted weight',
    ],
    preparationTips: [
      'Empty and rinse containers that held detergent, shampoo or cooking oil.',
      'Remove metal handles from plastic buckets if loose.',
      'Check before handing over any container that previously stored harsh chemicals or pesticides—such items may be declined.',
    ],
    collectionInfo:
      'Picked up with household paper or mixed residential scrap across our 5 km Mumbai coverage area.',
    relatedSlugs: ['cardboard', 'newspaper', 'utensils', 'mixed-household'],
    faqs: [
      {
        question: 'Do you buy broken plastic chairs and buckets?',
        answer:
          'Yes, rigid household plastic items like cracked buckets, tubs and chairs are regularly accepted.',
      },
      {
        question: 'Are empty household plastic bottles accepted?',
        answer:
          'Clean, empty domestic water and beverage PET bottles are accepted when gathered in worthwhile household quantities.',
      },
      {
        question: 'Do you buy thin carry bags or crisp packets?',
        answer:
          'No, thin soiled food wrappers and single-use film bags are generally not accepted as household scrap.',
      },
      {
        question: 'What about plastic containers that held paint or acid?',
        answer:
          'Containers holding leftover liquid paint, acid or hazardous cleaners are not accepted without safe confirmation.',
      },
    ],
  },
  {
    slug: 'ac',
    title: 'Old AC Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old AC Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old split AC or window AC scrap near 2 Taki, Sandhurst Road and Byculla within 5 km. Call +91 90291 13843 for AC scrap evaluation.',
    imageKey: 'scrap-ac',
    imageAlt: 'Old uninstalled residential split AC indoor and outdoor units ready for scrap collection',
    shortDesc: 'Uninstalled residential split ACs, window ACs and old outdoor condenser units.',
    intro:
      'Upgrading a noisy window AC or non-working split air conditioner in a Mumbai flat leaves a heavy indoor/outdoor unit behind. Istiyak Bhangar Wala buys old residential AC scrap across Byculla, Sandhurst Road, Mazgaon, Nagpada and nearby localities within 5 km.',
    householdTypes: [
      'Old residential window air conditioners (1 ton, 1.5 ton, 2 ton)',
      'Uninstalled split AC indoor blower and outdoor compressor units',
      'Non-cooling, rusted or burnt residential AC units',
    ],
    conditionGuide:
      'Intact units with original copper coils and compressor generally receive stronger valuation than units stripped of copper coils or missing the outdoor compressor.',
    priceFactors: [
      'AC type and tonnage (window vs split, 1 ton vs 1.5/2 ton)',
      'Copper coil vs aluminium condenser build',
      'Completeness (whether compressor, fan motor and copper pipes are intact)',
      'Physical condition and corrosion',
    ],
    preparationTips: [
      'Have a qualified AC technician safely uninstall the unit and recover/seal refrigerant before scrap handover.',
      'Do NOT cut copper refrigerant pipes or open the compressor yourself.',
      'Keep indoor unit, outdoor unit and any removed copper piping together for full inspection.',
    ],
    collectionInfo:
      'We inspect and collect uninstalled residential ACs within 5 km of Sandhurst Road and Byculla. Confirm building lift/staircase access when calling.',
    relatedSlugs: ['copper', 'refrigerator', 'washing-machine', 'electric-motor'],
    faqs: [
      {
        question: 'Do you uninstall ACs from apartment walls?',
        answer:
          'No. Please engage a qualified AC technician to safely disconnect power and uninstall the indoor/outdoor units beforehand.',
      },
      {
        question: 'Why does copper vs aluminium condenser matter for AC scrap price?',
        answer:
          'Copper-coil ACs generally hold higher metal recovery value than aluminium-coil models.',
      },
      {
        question: 'Can I sell only the outdoor unit or only the indoor unit?',
        answer:
          'Yes, individual indoor or outdoor AC units can also be evaluated based on their condition and parts.',
      },
      {
        question: 'How do I check old AC scrap price in Mumbai?',
        answer:
          'Call +91 90291 13843 or send photos and tonnage details on WhatsApp for evaluation guidance.',
      },
    ],
  },
  {
    slug: 'refrigerator',
    title: 'Refrigerator Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old Refrigerator Scrap Buyer in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old single-door or double-door refrigerator scrap in Mumbai within 5 km of Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-refrigerator',
    imageAlt: 'Old domestic single-door refrigerator prepared cleanly for residential scrap pickup',
    shortDesc: 'Old single-door, double-door and mini residential refrigerators in any working condition.',
    intro:
      'A broken or rusted household fridge occupies valuable kitchen or corridor space in Mumbai apartments. Istiyak Bhangar Wala buys old residential refrigerators from homes within 5 km of Near 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Single-door residential refrigerators',
      'Double-door frost-free household fridges',
      'Compact mini-fridges from flats or guest rooms',
    ],
    conditionGuide:
      'Fridges are evaluated intact. Units with an intact compressor and unrusted body frame typically differ in rate from heavily corroded shells.',
    priceFactors: [
      'Refrigerator size and capacity (single-door vs double-door)',
      'Whether the rear compressor is present and intact',
      'Extent of body rusting and door/shelf completeness',
      'Floor access and collection logistics',
    ],
    preparationTips: [
      'Unplug the refrigerator at least a few hours early, empty all food/ice trays and wipe dry.',
      'Do NOT puncture freezer cooling lines or cut the compressor pipe.',
      'Measure narrow doorway/lift clearance if selling a large double-door fridge.',
    ],
    collectionInfo:
      'Residential collection available across Byculla, Mazgaon, Dongri, Nagpada, Mumbai Central and verified 5 km localities.',
    relatedSlugs: ['ac', 'washing-machine', 'microwave', 'metal-cupboard'],
    faqs: [
      {
        question: 'Should I break or remove the fridge compressor before selling?',
        answer:
          'No. Never cut sealed cooling lines or puncture the compressor, as refrigerant gas must not be released.',
      },
      {
        question: 'Do you buy fridges with rusted bottom corners?',
        answer:
          'Yes, rusted non-working residential refrigerators are accepted after inspection.',
      },
      {
        question: 'What should I do before pickup arrives?',
        answer:
          'Unplug the fridge, defrost ice, remove all shelves/containers of food and keep the interior dry.',
      },
      {
        question: 'Do you collect commercial deep freezers or cold-room units?',
        answer:
          'No, we buy residential household refrigerators rather than commercial restaurant or industrial refrigeration.',
      },
    ],
  },
  {
    slug: 'washing-machine',
    title: 'Washing Machine Scrap',
    category: 'Old Appliances',
    seoTitle: 'Washing Machine Scrap Buyer in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old semi-automatic, top-load or front-load washing machine scrap within 5 km of Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-washing-machine',
    imageAlt: 'Old residential top-load washing machine placed neatly for household scrap evaluation',
    shortDesc: 'Semi-automatic, top-load and front-load residential washing machines.',
    intro:
      'Broken motors, rusted metal drums or outdated semi-automatic washing machines are difficult for families to haul out of Mumbai apartments on their own. Istiyak Bhangar Wala buys old household washing machines within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Plastic-body semi-automatic twin-tub washing machines',
      'Top-load fully automatic residential washing machines',
      'Heavy front-load washing machines',
    ],
    conditionGuide:
      'Front-load and metal-drum top-load units generally weigh significantly more than lightweight plastic twin-tub machines, which affects valuation.',
    priceFactors: [
      'Machine type (semi-automatic plastic vs top-load vs heavy front-load)',
      'Whether inner drum is stainless steel or plastic and if motor is intact',
      'Overall weight and external rust condition',
    ],
    preparationTips: [
      'Disconnect the inlet tap hose, unplug power and drain leftover water from the drain pipe.',
      'Check inside the drum for forgotten laundry or coins.',
      'Mention if it is a heavy front-load machine on an upper floor without a lift.',
    ],
    collectionInfo:
      'Available across all verified localities within 5 km of Sandhurst Road and Byculla.',
    relatedSlugs: ['refrigerator', 'ac', 'electric-motor', 'geyser'],
    faqs: [
      {
        question: 'Are front-load and semi-automatic washing machines valued the same?',
        answer:
          'No. Front-load machines contain heavier metal drums and motors compared to lighter plastic-body semi-automatic models.',
      },
      {
        question: 'Do you buy washing machines with broken doors or dead PCB boards?',
        answer:
          'Yes, non-working washing machines are purchased as residential appliance scrap.',
      },
      {
        question: 'Should I remove the drain hose and power plug?',
        answer:
          'Just disconnect the water tap and electrical socket safely and drain standing water before handover.',
      },
      {
        question: 'How do I ask for a washing machine scrap quote?',
        answer:
          'Call +91 90291 13843 or WhatsApp a photo mentioning top-load, front-load or semi-automatic.',
      },
    ],
  },
  {
    slug: 'television',
    title: 'Television Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old Television Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential LED, LCD or older TV scrap near Byculla & Sandhurst Road within 5 km. Call +91 90291 13843.',
    imageKey: 'scrap-television',
    imageAlt: 'Old flat-screen residential television set prepared safely for scrap collection',
    shortDesc: 'Non-working residential LED, LCD and older household television sets (after confirmation).',
    intro:
      'Old broken LED panels, cracked-screen smart TVs and retired boxy televisions take up cabinet space in Mumbai homes. Istiyak Bhangar Wala evaluates accepted residential television scrap within 5 km of Sandhurst Road and Byculla.',
    householdTypes: [
      'Non-working or cracked-screen LED and LCD household TVs',
      'Older residential flat-screen monitors/TVs',
      'Boxy CRT televisions (subject to prior confirmation)',
    ],
    conditionGuide:
      'TVs must remain intact without smashed screens or exposed broken glass tubes. Certain older CRT models depend on local acceptance rules—confirm by phone first.',
    priceFactors: [
      'TV technology (LED/LCD flat panel vs older CRT unit)',
      'Screen size and intact internal circuit boards',
      'Physical integrity (no shattered glass hazard)',
    ],
    preparationTips: [
      'Unmount wall-mounted TVs safely beforehand and unplug power/HDMI/set-top cables.',
      'Do NOT break or open the back cover or glass screen.',
      'Sign out of smart TV accounts if the screen still powers on.',
    ],
    collectionInfo:
      'Call +91 90291 13843 or WhatsApp a photo of your old television to confirm acceptance and pricing.',
    relatedSlugs: ['electronics', 'computer-laptop', 'microwave', 'electrical-wire'],
    faqs: [
      {
        question: 'Do you buy LED TVs with broken displays?',
        answer:
          'Yes, intact LED/LCD TVs with dead displays or panel lines can usually be evaluated; send a WhatsApp photo to confirm.',
      },
      {
        question: 'Are old CRT box TVs accepted?',
        answer:
          'Acceptance of heavy CRT box TVs depends on condition and intact glass; please confirm over phone before pickup.',
      },
      {
        question: 'Should I take the TV off the wall bracket first?',
        answer:
          'Yes, please have wall-mounted televisions safely removed from brackets prior to handover.',
      },
      {
        question: 'Is there any hazard if a TV screen is cracked?',
        answer:
          'Avoid pressing or breaking cracked glass panels further; handle carefully by the outer frame.',
      },
    ],
  },
  {
    slug: 'computer-laptop',
    title: 'Computer And Laptop Scrap',
    category: 'Electrical & Household',
    seoTitle: 'Old Computer & Laptop Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential desktop CPUs, laptops, keyboards and cables near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-computer-laptop',
    imageAlt: 'Old residential laptop, desktop CPU tower, keyboard and cables ready for scrap evaluation',
    shortDesc: 'Old home desktop CPUs, broken laptops, keyboards, mice, printers and UPS units (confirm battery).',
    intro:
      'Unused desktop CPU towers, slow or liquid-damaged laptops, old ink printers and tangled computer accessories accumulate in study rooms. Istiyak Bhangar Wala buys residential computer and laptop scrap within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Non-working or outdated home desktop CPU cabinets',
      'Broken or obsolete residential laptops and chargers',
      'Old home printers, keyboards, mice and LCD monitors',
      'Residential Wi-Fi routers and computer power cables',
    ],
    conditionGuide:
      'Complete laptops and intact desktop towers with motherboard, power supply and drives are evaluated more cleanly than empty plastic shells.',
    priceFactors: [
      'Device category (complete laptop vs desktop CPU vs plastic accessories/printers)',
      'Intact internal components vs gutted casing',
      'Condition of laptop batteries (damaged/swollen batteries require confirmation)',
    ],
    preparationTips: [
      'Back up personal files, photos and documents before selling any computer or laptop.',
      'Factory-reset or wipe the hard drive/SSD, or remove your storage drive for personal security.',
      'Inform us if a laptop battery is swollen or leaking so it can be handled safely.',
    ],
    collectionInfo:
      'Residential e-waste collection across Byculla, Sandhurst Road, Nagpada, Mazgaon, Mumbai Central and covered 5 km zones.',
    relatedSlugs: ['electronics', 'television', 'electrical-wire', 'mixed-household'],
    faqs: [
      {
        question: 'Do you erase my personal data on an old laptop?',
        answer:
          'Residents are responsible for backing up and wiping or removing their own hard drives/SSDs before handing over any computer or laptop.',
      },
      {
        question: 'Do you buy dead laptops that do not switch on?',
        answer:
          'Yes, non-working residential laptops and desktop CPUs are accepted for e-waste scrap.',
      },
      {
        question: 'Can I keep my old hard drive and sell the rest of the CPU?',
        answer:
          'Yes! Many homeowners remove their hard disk for data privacy and sell the remaining CPU cabinet, cables and monitor.',
      },
      {
        question: 'Do you buy large office IT batches?',
        answer:
          'No, our service covers residential household computers and laptops rather than corporate office IT clearances.',
      },
    ],
  },
  {
    slug: 'electrical-wire',
    title: 'Electrical Wire Scrap',
    category: 'Electrical & Household',
    seoTitle: 'Electrical Wire Scrap Buyer in Byculla, Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell residential PVC electrical wires, extension cords and copper cables near Sandhurst Road & Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-electrical-wire',
    imageAlt: 'Coiled household insulated electrical wires and power cables sorted for scrap',
    shortDesc: 'Leftover house rewiring coils, old extension cords, appliance leads and TV cables.',
    intro:
      'Flat rewiring, inverter changes and old appliance leads leave tangled coils of insulated electrical wire in home toolboxes. Istiyak Bhangar Wala buys residential copper and aluminium electrical wire scrap across Byculla and nearby neighbourhoods.',
    householdTypes: [
      'Leftover house wiring coils from flat electrical upgrades',
      'Old household extension cords, spike guards and appliance power leads',
      'Thick AC power cables and submersible pump wire offcuts',
      'Assorted charger cords and domestic coaxial/LAN cables',
    ],
    conditionGuide:
      'Copper-core house wiring carries much higher recovery value than thin data cables or aluminium-core wires. Thick PVC jacketed wire vs thin wire is graded by core ratio.',
    priceFactors: [
      'Conductor metal inside (copper vs aluminium)',
      'Insulation thickness relative to metal core weight',
      'Whether plug tops, switches or heavy plastic boxes remain attached',
      'Total weight and local copper wire rates',
    ],
    preparationTips: [
      'Never burn wire insulation to extract copper—always sell insulated wire safely as-is.',
      'Separate thick 3-core house/AC cables from thin phone charger wires.',
      'Snip off bulky plastic plug heads if convenient, or keep intact for inspection.',
    ],
    collectionInfo:
      'Evaluated accurately on digital scales within 5 km of 2 Taki, Sandhurst Road, Byculla.',
    relatedSlugs: ['copper', 'electric-motor', 'fan', 'electronics'],
    faqs: [
      {
        question: 'Do you buy insulated household wire without stripping the plastic?',
        answer:
          'Yes, insulated residential electrical wires are bought directly as wire scrap—never burn insulation off.',
      },
      {
        question: 'Are thick AC power cables priced differently from thin charger cords?',
        answer:
          'Yes, heavier copper-core house and AC cables carry higher copper yield than thin low-grade cords.',
      },
      {
        question: 'Do you buy aluminium armoured household cable?',
        answer:
          'Yes, residential aluminium cable offcuts can be inspected separately from copper wires.',
      },
      {
        question: 'How do I ask electrical wire scrap prices?',
        answer:
          'Call +91 90291 13843 or share a close-up photo showing wire thickness on WhatsApp.',
      },
    ],
  },
  {
    slug: 'fan',
    title: 'Fan Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old Ceiling & Table Fan Scrap Buyer | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential ceiling fans, pedestal fans and exhaust fans near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-fan',
    imageAlt: 'Old uninstalled Indian residential ceiling fan and table fan ready for scrap pickup',
    shortDesc: 'Burnt or noisy ceiling fans, table fans, pedestal fans and kitchen exhaust fans.',
    intro:
      'Old ceiling fans, wobbly pedestal fans and greasy kitchen exhaust fans are among the most common household appliance scrap items in Mumbai flats. Istiyak Bhangar Wala buys residential fan scrap cleanly within 5 km of Byculla and Sandhurst Road.',
    householdTypes: [
      'Old 3-blade residential ceiling fans (copper or aluminium winding)',
      'Broken table fans, wall fans and standing pedestal fans',
      'Kitchen and bathroom exhaust fans',
    ],
    conditionGuide:
      'Older heavy copper-wound ceiling fans with aluminium blades are evaluated differently from lightweight plastic-body table fans.',
    priceFactors: [
      'Fan type (metal ceiling fan vs plastic pedestal/table fan)',
      'Internal motor winding (copper vs aluminium)',
      'Completeness (motor hub, downrod and blades)',
    ],
    preparationTips: [
      'Have ceiling fans safely unhooked and disconnected from ceiling wiring by an electrician.',
      'Unscrew blades if storing in a tight apartment passage until pickup.',
      'Wipe heavy kitchen grease off exhaust fan frames.',
    ],
    collectionInfo:
      'Available across Byculla, Sandhurst Road, Dongri, Mazgaon, Nagpada and all verified 5 km localities.',
    relatedSlugs: ['electric-motor', 'aluminium', 'copper', 'mixer-grinder'],
    faqs: [
      {
        question: 'Do you unhook ceiling fans from the ceiling?',
        answer:
          'No, please have an electrician safely disconnect and lower ceiling fans before handover.',
      },
      {
        question: 'Why are old ceiling fans often worth more than plastic table fans?',
        answer:
          'Ceiling fans usually contain heavier metal housings, aluminium blades and copper or aluminium motor windings.',
      },
      {
        question: 'Do you buy broken plastic pedestal fans?',
        answer:
          'Yes, broken pedestal and table fans are accepted along with their motors and stands.',
      },
      {
        question: 'Can I sell just one or two old fans?',
        answer:
          'Call +91 90291 13843 with your locality and other household items to confirm pickup.',
      },
    ],
  },
  {
    slug: 'electric-motor',
    title: 'Electric Motor Scrap',
    category: 'Electrical & Household',
    seoTitle: 'Residential Electric Motor Scrap Buyer | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old domestic water pump motors, cooler motors and household appliance motors near Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-electric-motor',
    imageAlt: 'Old domestic residential water pump electric motor on clean concrete surface',
    shortDesc: 'Burnt domestic water pump motors, desert cooler motors and small appliance motors.',
    intro:
      'Burnt domestic water booster motors, old air-cooler motors and heavy appliance motors contain iron casings paired with internal copper or aluminium windings. Istiyak Bhangar Wala buys residential electric motor scrap within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Burnt residential water booster pump motors from flats or societies',
      'Old desert air-cooler motors and exhaust blower motors',
      'Small domestic washing machine and appliance motors',
    ],
    conditionGuide:
      'Sealed motors are assessed intact by weight and build; copper-wound residential motors differ from aluminium-wound units.',
    priceFactors: [
      'Motor size and net weight',
      'Copper vs aluminium stator winding',
      'Cast iron vs aluminium outer body',
    ],
    preparationTips: [
      'Ensure domestic water pumps are disconnected from mains power and plumbing lines.',
      'Do not smash motor casings open at home; bring or present them intact.',
      'Drain residual water from pump housings.',
    ],
    collectionInfo:
      'Residential and housing society pump motors only—we do not buy industrial factory motors.',
    relatedSlugs: ['copper', 'fan', 'iron', 'washing-machine'],
    faqs: [
      {
        question: 'Do you buy burnt society water pump motors?',
        answer:
          'Yes, domestic and residential housing society water pump motors are accepted.',
      },
      {
        question: 'Should I break the motor open to take out the copper?',
        answer:
          'No, motors can be evaluated safely intact without risking injury from heavy casings or sharp edges.',
      },
      {
        question: 'Do you buy factory or heavy industrial 3-phase machinery motors?',
        answer:
          'No. We buy residential and domestic housing motors only.',
      },
      {
        question: 'How do I check residential motor scrap rates?',
        answer:
          'Call +91 90291 13843 or WhatsApp a photo of the motor for evaluation guidance.',
      },
    ],
  },
  {
    slug: 'microwave',
    title: 'Microwave Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old Microwave Scrap Buyer in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential microwave ovens and OTG ovens near Sandhurst Road & Byculla within 5 km. Call +91 90291 13843.',
    imageKey: 'scrap-microwave',
    imageAlt: 'Old residential microwave oven prepared cleanly on countertop for scrap collection',
    shortDesc: 'Non-working solo, grill and convection microwave ovens and small OTG ovens.',
    intro:
      'When a residential microwave oven or OTG stops heating or develops a faulty touch panel, keeping it on tight Mumbai kitchen counters wastes space. Istiyak Bhangar Wala buys old household microwaves within 5 km of Byculla and Sandhurst Road.',
    householdTypes: [
      'Solo, grill and convection residential microwave ovens',
      'Old household OTG (oven-toaster-griller) units',
      'Rusted or non-heating domestic kitchen ovens',
    ],
    conditionGuide:
      'Units should remain closed and intact; do not dismantle the rear housing or internal high-voltage capacitor.',
    priceFactors: [
      'Unit size (compact solo microwave vs larger convection oven)',
      'Intact transformer and internal metal components',
      'Overall rust and glass turntable condition',
    ],
    preparationTips: [
      'Unplug the microwave and wipe out food spills inside.',
      'Never open the outer metal casing—microwaves contain high-voltage capacitors even when unplugged.',
      'Keep the glass tray wrapped safely inside if cracked.',
    ],
    collectionInfo:
      'Collected alongside kitchen utensils, appliances or mixed household scrap in our 5 km Mumbai area.',
    relatedSlugs: ['mixer-grinder', 'refrigerator', 'washing-machine', 'electronics'],
    faqs: [
      {
        question: 'Is it safe to open a broken microwave myself?',
        answer:
          'No. Always leave microwave casings sealed because internal high-voltage capacitors can retain dangerous charge even after unplugging.',
      },
      {
        question: 'Do you buy old OTG toaster ovens too?',
        answer:
          'Yes, non-working household OTG ovens and convection microwaves are accepted.',
      },
      {
        question: 'What if the microwave glass plate is missing?',
        answer:
          'Microwaves without the inner glass plate are still accepted as appliance scrap.',
      },
      {
        question: 'How do I check microwave scrap value?',
        answer:
          'Call +91 90291 13843 or message on WhatsApp with a photo of the unit.',
      },
    ],
  },
  {
    slug: 'geyser',
    title: 'Geyser Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old Water Geyser Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential storage and instant water geysers near Byculla & Sandhurst Road within 5 km. Call +91 90291 13843.',
    imageKey: 'scrap-geyser',
    imageAlt: 'Uninstalled old residential vertical storage water geyser ready for scrap collection',
    shortDesc: 'Leaking or non-working storage geysers, instant geysers and bathroom heaters.',
    intro:
      'Leaking bathroom storage geysers and dead instant water heaters are heavy appliances often replaced during plumbing work. Istiyak Bhangar Wala buys uninstalled residential geyser scrap within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Vertical and horizontal storage water geysers (10L, 15L, 25L)',
      'Compact instant bathroom and kitchen water heaters',
      'Older copper-tank or steel-tank domestic geysers',
    ],
    conditionGuide:
      'Older geysers with copper inner tanks differ significantly in value from newer glass-lined steel or plastic-body instant heaters.',
    priceFactors: [
      'Tank capacity (litre size) and total weight',
      'Inner tank material (older copper tank vs mild steel/glass-lined tank)',
      'Outer casing condition (metal vs ABS plastic)',
    ],
    preparationTips: [
      'Have a plumber and electrician safely turn off water valves, drain the tank and disconnect wiring.',
      'Ensure the geyser is already taken down from bathroom wall bolts before arrival.',
      'Keep detached brass/copper inlet pipes with the geyser if replaced.',
    ],
    collectionInfo:
      'Picked up across Byculla, Sandhurst Road, Nagpada, Mazgaon, Dongri and covered 5 km zones.',
    relatedSlugs: ['copper', 'brass', 'fan', 'washing-machine'],
    faqs: [
      {
        question: 'Do you remove geysers from bathroom walls?',
        answer:
          'No. Please get a plumber/electrician to safely switch off mains power, drain water and unmount the geyser beforehand.',
      },
      {
        question: 'Why does inner tank material affect geyser scrap price?',
        answer:
          'Some older Indian storage geysers have heavy copper inner tanks, whereas newer models use steel or glass-lined tanks.',
      },
      {
        question: 'Do you buy leaking plastic-body instant geysers?',
        answer:
          'Yes, leaking or burnt residential instant geysers can be evaluated with other household scrap.',
      },
      {
        question: 'How can I ask for a geyser scrap rate?',
        answer:
          'Call +91 90291 13843 or WhatsApp a photo of the uninstalled geyser.',
      },
    ],
  },
  {
    slug: 'mixer-grinder',
    title: 'Mixer Grinder Scrap',
    category: 'Old Appliances',
    seoTitle: 'Old Mixer Grinder Scrap Buyer in Mumbai | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential mixer grinders, juicers and kitchen appliances near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-mixer-grinder',
    imageAlt: 'Old Indian household mixer grinder body with stainless steel jars ready for scrap sale',
    shortDesc: 'Broken mixer grinders, juicer-mixers, food processors and steel mixer jars.',
    intro:
      'Every Indian kitchen accumulates an old burnt-out mixer grinder or mismatched steel mixer jars over time. Istiyak Bhangar Wala buys old residential mixer grinders and kitchen appliance scrap within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Burnt or broken household mixer grinder motor bodies',
      'Juicer-mixer-grinders and kitchen food processors',
      'Damaged stainless steel mixer jars and lids',
    ],
    conditionGuide:
      'Steel mixer jars are weighed cleanly as stainless steel/mixed utensil scrap, while the plastic base containing the internal motor is assessed by motor build.',
    priceFactors: [
      'Presence of stainless steel jars vs only plastic base',
      'Internal motor winding (copper vs aluminium)',
      'Combined weight with other kitchen or appliance scrap',
    ],
    preparationTips: [
      'Wash out spice or batter residue from old mixer jars.',
      'Keep steel jars together with the mixer body during inspection.',
      'Bundle old mixers with utensils, fans or raddi for convenient doorstep pickup.',
    ],
    collectionInfo:
      'Easily picked up alongside mixed household scrap across our 5 km Mumbai service radius.',
    relatedSlugs: ['utensils', 'microwave', 'fan', 'stainless-steel'],
    faqs: [
      {
        question: 'Are steel mixer jars priced separately from the plastic base?',
        answer:
          'Stainless steel jars can be separated and weighed cleanly from the plastic motor body during inspection.',
      },
      {
        question: 'Do you buy broken hand blenders and toasters too?',
        answer:
          'Yes, small non-working kitchen appliances like blenders, toasters and irons can be included in your household scrap batch.',
      },
      {
        question: 'Can I sell a single mixer grinder?',
        answer:
          'Yes, call +91 90291 13843 with your locality—combining small appliances with newspapers or utensils works well for pickup.',
      },
      {
        question: 'How do I check current rates?',
        answer:
          'Call or WhatsApp +91 90291 13843 to ask current residential appliance scrap rates.',
      },
    ],
  },
  {
    slug: 'utensils',
    title: 'Old Utensil Scrap',
    category: 'Metals',
    seoTitle: 'Old Kitchen Utensil Scrap Buyer in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old stainless steel, brass, copper and aluminium kitchen utensils near Sandhurst Road & Byculla. Call +91 90291 13843.',
    imageKey: 'scrap-utensils',
    imageAlt: 'Sorted old Indian kitchen utensils including brass pots, aluminium pressure cooker and steel plates',
    shortDesc: 'Old stainless steel, aluminium, brass and copper cookware, cookers and serving vessels.',
    intro:
      'Old dented pots, burnt pressure cookers, mismatched thalis and stored brassware free up valuable kitchen cabinet space when sold as scrap. Istiyak Bhangar Wala sorts and weighs residential utensil scrap by metal type across Byculla and nearby areas.',
    householdTypes: [
      'Stainless steel plates, bowls, glasses, dabbas and large patilas',
      'Aluminium pressure cookers, kadhais, tiffins and steamers',
      'Brass pots, thalis, ladles and traditional kitchenware',
      'Copper water bottles, vessels and copper-bottom cookware',
    ],
    conditionGuide:
      'Sorting utensils by metal—steel, aluminium, brass and copper—ensures each metal receives its appropriate rate rather than being averaged down.',
    priceFactors: [
      'Metal type (copper and brass vs aluminium vs stainless steel)',
      'Non-metal handles, glass lids or thick burnt food crust',
      'Net weight of each metal category',
    ],
    preparationTips: [
      'Group brass, copper, aluminium and steel utensils into separate stacks.',
      'Remove glass lids and wooden handles if loose.',
      'Make sure vessels are dry and free of leftover food.',
    ],
    collectionInfo:
      'Available across Byculla, Sandhurst Road, Mazgaon, Dongri, Nagpada, Bhuleshwar, Girgaon and Grant Road.',
    relatedSlugs: ['stainless-steel', 'aluminium', 'brass', 'copper'],
    faqs: [
      {
        question: 'Are old non-stick coated pans accepted?',
        answer:
          'Heavy aluminium or cast-iron pans with worn coating can be inspected; heavy coatings or iron bases are factored into grading.',
      },
      {
        question: 'Do you weigh brass and steel utensils separately?',
        answer:
          'Yes! Brass, copper, aluminium and stainless steel are always weighed in separate categories.',
      },
      {
        question: 'Can I sell old broken steel tiffin boxes and spoons?',
        answer:
          'Yes, all clean residential steel cutlery, tiffins and serving vessels are accepted.',
      },
      {
        question: 'How do I ask today’s utensil scrap prices?',
        answer:
          'Call +91 90291 13843 or message photos on WhatsApp for today’s rates.',
      },
    ],
  },
  {
    slug: 'metal-cupboard',
    title: 'Metal Cupboard Scrap',
    category: 'Metals',
    seoTitle: 'Old Metal Cupboard & Almirah Scrap Buyer | Istiyak Bhangar Wala',
    seoDescription:
      'Sell old residential iron and steel cupboards, almirahs and trunks near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-metal-cupboard',
    imageAlt: 'Old Indian residential steel almirah cupboard with rusted edges ready for scrap removal',
    shortDesc: 'Old household iron almirahs, steel wardrobes, office-style home cabinets and trunks.',
    intro:
      'Replacing a heavy, rusted steel almirah or old iron locker in a Mumbai flat can be tricky because of tight corridors and staircases. Istiyak Bhangar Wala buys old residential metal cupboards within 5 km of 2 Taki, Sandhurst Road and Byculla after confirming access.',
    householdTypes: [
      'Full-size residential steel almirahs and Godrej-style cupboards',
      'Half-size iron storage cabinets and locker boxes',
      'Heavy sheet-metal trunks and domestic steel filing cabinets',
    ],
    conditionGuide:
      'Sheet thickness and whether the cupboard has intact doors, mirrors or heavy rusting determine the metal grade and net weight.',
    priceFactors: [
      'Sheet steel thickness and total weight',
      'Extent of bottom rusting or water corrosion',
      'Presence of glass mirrors or wooden inner boards',
      'Floor level, lift size and staircase manoeuvrability',
    ],
    preparationTips: [
      'Empty all clothes, shelves, mothballs and personal documents completely.',
      'Check if a cupboard mirror is attached—inform us in advance if glass needs careful handling.',
      'Measure doorway and lift dimensions and mention your floor number on the call.',
    ],
    collectionInfo:
      'Confirm building lift hours and floor details when calling +91 90291 13843 so we come prepared to handle a heavy cupboard safely.',
    relatedSlugs: ['iron', 'steel', 'household-scrap-pickup', 'mixed-household'],
    faqs: [
      {
        question: 'Do you take rusted bottom steel almirahs?',
        answer:
          'Yes, older almirahs with bottom rust are regularly bought as residential iron/steel cupboard scrap.',
      },
      {
        question: 'What if the cupboard does not fit inside our building lift?',
        answer:
          'Tell us your floor number and staircase turns when calling so we can assess manpower and removal feasibility beforehand.',
      },
      {
        question: 'Should I remove the mirror attached to the cupboard door?',
        answer:
          'Leave firmly glued mirrors intact rather than forcing glass off; just inform us so it can be handled safely.',
      },
      {
        question: 'Do you buy broken wooden wardrobes?',
        answer:
          'No, we focus on residential metal cupboards and scrap materials rather than wooden furniture disposal.',
      },
    ],
  },
  {
    slug: 'electronics',
    title: 'Electronic Scrap',
    category: 'Electrical & Household',
    seoTitle: 'Sell Household Electronic Scrap in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell household electronic scrap, old chargers, routers, TVs and small gadgets near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-electronics',
    imageAlt: 'Sorted residential electronic scrap including routers, chargers, remotes and old circuit boards',
    shortDesc: 'Old home routers, set-top boxes, DVD players, adapters, remotes and household gadgets.',
    intro:
      'Drawers in Mumbai apartments often hide broken Wi-Fi routers, old DVD players, tangled phone chargers, remotes and dead adapters. Istiyak Bhangar Wala buys accepted residential electronic scrap within 5 km of Sandhurst Road and Byculla while keeping safety and privacy first.',
    householdTypes: [
      'Old Wi-Fi routers, cable set-top boxes and landline phones',
      'DVD players, home audio speakers and small UPS casings',
      'Tangled adapters, power bricks, keyboards and remotes',
      'Household computers, laptops and non-working TVs',
    ],
    conditionGuide:
      'Small dry electronics are evaluated intact. Leaking batteries, broken tube bulbs or hazardous chemical items are excluded unless specifically confirmed.',
    priceFactors: [
      'Electronic category (circuit-rich boards/computers vs mostly plastic accessories)',
      'Intact metal transformers or copper windings inside',
      'Absence of swollen or leaking battery packs',
    ],
    preparationTips: [
      'Remove AA/AAA dry cells from remotes and wipe personal data from storage gadgets.',
      'Do NOT break open sealed battery packs or smash plastic housings.',
      'Ask on the phone before including inverter batteries, CFL/tube lights or damaged lithium batteries.',
    ],
    collectionInfo:
      'Call +91 90291 13843 or WhatsApp a photo of your household electronics box to confirm what can be collected.',
    relatedSlugs: ['computer-laptop', 'television', 'electrical-wire', 'microwave'],
    faqs: [
      {
        question: 'Do you accept swollen power banks or leaking batteries?',
        answer:
          'No unsupported acceptance claims are made for damaged, swollen or leaking lithium batteries. Always confirm over the phone before handover.',
      },
      {
        question: 'Are CFL bulbs or tubelights accepted as electronic scrap?',
        answer:
          'Tube lights and CFL bulbs contain mercury and fragile glass and are generally not accepted in standard household scrap—confirm by phone first.',
      },
      {
        question: 'Can I combine routers, chargers and old phones in one box?',
        answer:
          'Yes, wipe/reset any personal devices first and group dry small electronics together for inspection.',
      },
      {
        question: 'Do you buy commercial telecom or industrial server waste?',
        answer:
          'No. We buy residential household electronic scrap only.',
      },
    ],
  },
  {
    slug: 'mixed-household',
    title: 'Mixed Household Scrap',
    category: 'Electrical & Household',
    seoTitle: 'Mixed Household Scrap Buyer in Byculla | Istiyak Bhangar Wala',
    seoDescription:
      'Sell mixed household bhangar during home cleaning or shifting near Byculla & Sandhurst Road. Call +91 90291 13843.',
    imageKey: 'scrap-mixed-household',
    imageAlt: 'Mixed Indian household bhangar bundle including utensils, old fan, wires, cartons and plastics',
    shortDesc: 'Combined residential bhangar from loft cleaning, flat shifting and seasonal decluttering.',
    intro:
      'When cleaning a flat before festivals, monsoon or shifting house, you rarely have just one material—you have newspapers, old cookers, broken fans, plastic tubs and odd wires all together. Istiyak Bhangar Wala evaluates mixed household scrap within 5 km of 2 Taki, Sandhurst Road and Byculla.',
    householdTypes: [
      'Combined loft and storeroom clearout items',
      'Mixed kitchen metalware, broken appliances and cords',
      'Home-shifting leftovers (cartons, racks, plastic buckets, books)',
      'General accepted residential bhangar lots',
    ],
    conditionGuide:
      'Items are sorted on-site into key buckets—copper/brass, iron/steel, aluminium, paper/cardboard and appliances—so valuable metals are not lost inside low-grade mix.',
    priceFactors: [
      'Proportion of higher-value metals (copper, brass, aluminium) vs paper/plastic',
      'Dryness and cleanliness (free from wet kitchen waste)',
      'Total volume and ease of handling',
    ],
    preparationTips: [
      'Keep wet municipal garbage, food waste, broken glass shards and liquids completely out of the pile.',
      'Do a quick rough separation: paper/cartons in one corner, metals/appliances in another.',
      'Take one wide photo on WhatsApp (+91 90291 13843) to share before calling.',
    ],
    collectionInfo:
      'Ideal for flat cleanouts across Byculla, Sandhurst Road, Mazgaon, Dongri, Nagpada, Mumbai Central and covered 5 km localities.',
    relatedSlugs: ['iron', 'newspaper', 'utensils', 'electronics'],
    faqs: [
      {
        question: 'Can you evaluate mixed scrap if I haven’t weighed anything myself?',
        answer:
          'Yes. We inspect, group main categories and weigh everything transparently on-site.',
      },
      {
        question: 'What items must be kept out of mixed household scrap?',
        answer:
          'Keep wet food waste, leaking paint tins, pressurized aerosol sprays, medical waste and loose broken glass separate.',
      },
      {
        question: 'Is there any extra charge for sorting basic household lots?',
        answer:
          'Basic grouping of main categories during inspection is part of our normal residential buying check; confirm pickup terms when calling.',
      },
      {
        question: 'How do I book a mixed scrap cleanout pickup?',
        answer:
          'Call +91 90291 13843 or WhatsApp photos of your items along with your Mumbai locality.',
      },
    ],
  },
];
