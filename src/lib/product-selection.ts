import { parseCompareItems as parseBrowserCompareItems } from './product-compare';
import type { CompareView } from './product-compare';

export { renderCompareQuery, renderCompareRegion } from './product-compare';
export type { CompareView } from './product-compare';

export type ProductFamily = {
  id: string;
  category: string;
  name: string;
  shortName: string;
  anchor: string;
  workflow: string;
  projectInputs: readonly string[];
  workflowsToAssess: readonly string[];
  requiredDocuments: readonly string[];
  editorialImage: string;
  editorialAlt: string;
  order: number;
  models: readonly string[];
};

type Orientation = {
  sourceKey: string;
  label: string;
  scope: string;
};

export type CatalogSpecRow = {
  field: string;
  value: string;
  notes: string;
};

export type ProductGalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ProductReference = {
  slug: string;
  model: string;
  familyId: ProductFamily['id'];
  status: string;
  statusNote: string;
  scopeStatement: string;
  buyerQuestion: string;
  orientation: Orientation;
  confirmationGate: string;
  prohibitedInferences: readonly string[];
  imageRole: 'photograph';
  imageDisclosure: string;
  editorialImages: readonly string[];
  gallery: readonly ProductGalleryImage[];
  authoredRelatedSlugs: readonly string[];
  headline: string;
  cardSummary: string;
  catalogSpecs: readonly CatalogSpecRow[];
};

type ProductLike = {
  id: string;
  data?: { specifications?: Record<string, unknown> };
};

const IMAGE_DISCLOSURE = 'Factory and jobsite equipment photographs. Final build details are confirmed on signed technical drawings.';
const ORIENTATION_FALLBACK = 'Standard factory reference — confirm project build on quotation';
const CONFIRMATION_GATE = 'Signed technical schedule, approved drawings, and applicable load chart';
const COMMON_INFERENCES = [
  'Destination road permits and local site approvals remain project-specific',
] as const;

const IMG_CRAWLER_YARD: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261101-crawler-former-yard.webp',
  width: 1600,
  height: 1200,
  alt: 'Crawler high-altitude roof panel roll former lift with blue forming machine mounted and outriggers deployed',
  caption: 'Crawler lifting platform with mounted roof-panel roll former and four hydraulic outriggers deployed.',
};

const IMG_CRAWLER_SITE: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261027-crawler-roof.webp',
  width: 1000,
  height: 2197,
  alt: 'Crawler high-altitude lifting platform raised to steel-frame factory roofline for on-site panel forming',
  caption: 'Crawler lift raised to eave height alongside a steel-frame PEB building.',
};

const IMG_CRAWLER_STOWED: ProductGalleryImage = {
  src: '/images/equipment/transport-real-stowed.webp',
  width: 637,
  height: 374,
  alt: 'Folded crawler hydraulic lifting platform on tracks in factory yard',
  caption: 'Stowed crawler chassis with tracks and hydraulic stabilisers ready for transport.',
};

const IMG_TRUCK_ROOF: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261027-truck-roof.webp',
  width: 1080,
  height: 1440,
  alt: 'Truck-mounted roof panel roll former lift elevated to roof level outputting continuous standing-seam sheet',
  caption: 'Truck-mounted roll forming lift positioned at roof level delivering continuous metal roof sheet.',
};

const IMG_TRUCK_COIL: ProductGalleryImage = {
  src: '/images/equipment/coil-real-cover.webp',
  width: 680,
  height: 562,
  alt: 'Truck-mounted roll forming lift platform with steel coil handling equipment',
  caption: 'Vehicle-mounted hydraulic lift with integrated steel coil loading setup.',
};

const IMG_CONTAINER_40HQ: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261031-container-rear.webp',
  width: 1200,
  height: 1600,
  alt: 'Modular high-altitude roll forming lift packed inside a 40HQ shipping container for export',
  caption: 'Modular lift assembly packed inside a 40HQ container for sea freight export.',
};

const IMG_DECK_HALL: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261103-raised-deck-hall.webp',
  width: 1600,
  height: 1067,
  alt: 'Crawler large-deck reverse ceiling lifting platform raised beneath industrial steel trusses',
  caption: 'Crawler large-deck ceiling platform elevated beneath PEB roof trusses with auxiliary crane.',
};

const IMG_DECK_HIGH: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261029-deck-hall.webp',
  width: 1600,
  height: 1067,
  alt: 'Expanded 12x8m crawler ceiling platform working at roof truss height inside a steel hall',
  caption: 'Large-deck crawler platform reaching full truss elevation inside an industrial hall.',
};

const IMG_DECK_YARD: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261103-wide-deck-yard.webp',
  width: 1600,
  height: 1200,
  alt: 'Crawler large-deck platform undergoing factory elevation and hydraulic test in yard',
  caption: 'Factory yard testing of hydraulic scissor-boom elevation and expanded work deck.',
};

const IMG_WORKSHOP_BOOM: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261103-low-deck-workshop.webp',
  width: 1600,
  height: 1200,
  alt: 'Crawler hydraulic lift platform structure in heavy fabrication workshop under overhead crane',
  caption: 'Heavy steel boom and crawler undercarriage assembly in the fabrication workshop.',
};

const IMG_FORMER_BAY: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261027-forming-line.webp',
  width: 1600,
  height: 1200,
  alt: 'Roof panel standing-seam roll forming machine with safety guards in workshop',
  caption: 'Roof-panel roll forming line ready for profile run-off testing and lift-platform mounting.',
};

const IMG_FORMER_WORKSHOP: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261103-forming-lines-workshop.webp',
  width: 1600,
  height: 1200,
  alt: 'Dual roof-panel roll forming lines and machined roller shafts in production workshop',
  caption: 'Machined forming rollers and heavy welded frames during assembly.',
};

const IMG_TRUCK_DISPATCH: ProductGalleryImage = {
  src: '/images/equipment/buyer-20261028-truck-dispatch.webp',
  width: 800,
  height: 600,
  alt: 'Completed roof-panel roll forming line loaded onto flatbed truck for delivery',
  caption: 'Finished roll-forming line loaded for dispatch.',
};

export const PRODUCT_FAMILIES = [
  {
    id: 'crawler-roll-forming-lifts',
    category: 'Crawler Roll Forming Lifts',
    name: 'Crawler Roll Forming Lifts',
    shortName: 'Crawler lifts',
    anchor: 'crawler-roll-forming-lifts',
    workflow: 'Self-propelled tracked hydraulic lifts that raise compatible roof-panel roll formers (17m–32m) directly to eave height on rough or unfinished jobsites.',
    projectInputs: ['Building eave height & required cutter-outlet height', 'Roof panel profile, coil weight & roll former mass', 'Site ground bearing, turning space & destination port'],
    workflowsToAssess: ['Outrigger pad footprint & ground bearing', 'Roll former mounting, power & coil-loading route', 'Low-bed or container transport & local unloading'],
    requiredDocuments: ['Signed technical schedule & BOM', 'General arrangement & transport drawings', 'Rated load chart & hydraulic/electrical diagrams'],
    editorialImage: '/images/equipment/buyer-20261101-crawler-former-yard.webp',
    editorialAlt: 'Crawler hydraulic lifting platform carrying a roof-panel roll former',
    order: 0,
    models: ['ARC-C17', 'ARC-C21', 'ARC-C25', 'ARC-C28', 'ARC-C32'],
  },
  {
    id: 'truck-mounted-roll-forming-lifts',
    category: 'Truck-Mounted Roll Forming Lifts',
    name: 'Truck-Mounted Roll Forming Lifts',
    shortName: 'Truck-mounted lifts',
    anchor: 'truck-mounted-roll-forming-lifts',
    workflow: 'Vehicle-mounted high-altitude roll forming lifts (12m–31m) built for fast highway transit between jobsites, available complete or as export upper modules for local chassis mounting.',
    projectInputs: ['Target eave height & required lifting capacity (8–15 t)', 'Whether truck chassis is supplied or sourced locally', 'Roll former model/weight, destination port & grid voltage'],
    workflowsToAssess: ['Truck chassis wheelbase, axle load & local road rules', 'Site entry clearance & outrigger setup space', '40HQ modular packing vs Ro-Ro complete shipment'],
    requiredDocuments: ['Signed technical schedule & BOM', 'Chassis mounting interface drawings', 'Rated load chart & export packing list'],
    editorialImage: '/images/equipment/buyer-20261027-truck-roof.webp',
    editorialAlt: 'Truck-mounted roof panel roll former lift elevated to roof level',
    order: 1,
    models: ['ARC-T12', 'ARC-T18', 'ARC-T25', 'ARC-T25HQ', 'ARC-T31'],
  },
  {
    id: 'crawler-ceiling-platforms',
    category: 'Crawler Ceiling Platforms',
    name: 'Crawler Large-Deck Ceiling Platforms',
    shortName: 'Ceiling platforms',
    anchor: 'crawler-ceiling-platforms',
    workflow: 'Tracked reverse ceiling lifting platforms (20m–35m) with a 12×3 m main deck expanding to 12×8 m (96 m²) for safe, multi-crew overhead ceiling, MEP, and wall installation.',
    projectInputs: ['Ceiling truss height & required working height (21.7m–36.7m)', 'Main-deck crew/material load & indoor floor slab capacity', 'Building door clearance, aisle width & destination power'],
    workflowsToAssess: ['Main-deck (up to 4 t) vs extension-deck (0.3–0.5 t) load limits', 'Indoor doorway entry & slab point-load protection', 'Overhead truss clearance & emergency lowering plan'],
    requiredDocuments: ['Signed technical schedule & deck load chart', 'Stowed & expanded dimension drawings', 'Operation manual & pre-shipment test records'],
    editorialImage: '/images/equipment/buyer-20261103-raised-deck-hall.webp',
    editorialAlt: 'Crawler large-deck ceiling platform raised inside a steel-frame hall',
    order: 2,
    models: ['ARC-F20', 'ARC-F25', 'ARC-F31', 'ARC-F35'],
  },
  {
    id: 'roll-forming-machines',
    category: 'Roll Forming Machines',
    name: 'Roof Panel Roll Forming Lines',
    shortName: 'Roll forming lines',
    anchor: 'roll-forming-machines',
    workflow: 'Standing-seam and trapezoidal roof-panel roll forming lines (0.3–1.0 mm) engineered to integrate mechanically, electrically, and hydraulically with ARCLIFT lifting platforms.',
    projectInputs: ['Panel profile cross-section drawing (760/820/470/840/900)', 'Material type, yield strength & thickness (0.3–1.0 mm)', 'Target ARCLIFT lift model & destination power supply'],
    workflowsToAssess: ['Profile tooling stations & hydraulic shear alignment', 'Coil weight, decoiler setup & roof handover run-out', 'Synchronized lift-platform electrical & PLC controls'],
    requiredDocuments: ['Signed tooling & profile approval drawing', 'Roll forming line technical schedule', 'Factory profile sample run-off video & report'],
    editorialImage: '/images/equipment/buyer-20261027-forming-line.webp',
    editorialAlt: 'Roof-panel roll forming line in factory assembly workshop',
    order: 3,
    models: ['ARC-RF8'],
  },
] as const satisfies readonly ProductFamily[];

const crawlers = ['arc-c17-crawler-roll-forming-lift', 'arc-c21-crawler-roll-forming-lift', 'arc-c25-crawler-roll-forming-lift', 'arc-c28-crawler-roll-forming-lift', 'arc-c32-crawler-roll-forming-lift'];
const trucks = ['arc-t12-truck-mounted-roll-forming-lift', 'arc-t18-truck-mounted-roll-forming-lift', 'arc-t25-truck-mounted-roll-forming-lift', 'arc-t25hq-truck-mounted-roll-forming-lift-40hq', 'arc-t31-truck-mounted-roll-forming-lift'];
const ceilings = ['arc-f20-crawler-ceiling-platform', 'arc-f25-crawler-ceiling-platform', 'arc-f31-crawler-ceiling-platform', 'arc-f35-crawler-ceiling-platform'];

const heightOrientation: Orientation = { sourceKey: 'Max Lifting Height', label: 'Max lifting height', scope: 'Factory reference specification' };
const deckOrientation: Orientation = { sourceKey: 'Max Working Height', label: 'Working / platform height', scope: 'Factory reference specification' };
const sheetOrientation: Orientation = { sourceKey: 'Sheet Thickness', label: 'Sheet thickness', scope: 'Factory reference specification' };

function reference(
  slug: string,
  model: string,
  familyId: ProductFamily['id'],
  orientation: Orientation,
  authoredRelatedSlugs: readonly string[],
  options: {
    headline: string;
    cardSummary: string;
    status?: string;
    statusNote?: string;
    scopeStatement?: string;
    buyerQuestion?: string;
    confirmationGate?: string;
    gallery: readonly ProductGalleryImage[];
    catalogSpecs: readonly CatalogSpecRow[];
  },
): ProductReference {
  return {
    slug,
    model,
    familyId,
    status: options.status ?? 'Standard Model',
    statusNote: options.statusNote ?? 'Factory reference configuration',
    scopeStatement: options.scopeStatement ?? 'Standard factory reference specifications are listed below; final configuration, drawings, and load chart are confirmed in the signed quotation package.',
    headline: options.headline,
    cardSummary: options.cardSummary,
    catalogSpecs: options.catalogSpecs,
    buyerQuestion: options.buyerQuestion ?? 'Share building height, roll former mass, panel profile, and destination port for a tailored quotation.',
    orientation,
    confirmationGate: options.confirmationGate ?? CONFIRMATION_GATE,
    prohibitedInferences: COMMON_INFERENCES,
    imageRole: 'photograph',
    imageDisclosure: IMAGE_DISCLOSURE,
    editorialImages: options.gallery.map(g => g.src),
    gallery: options.gallery,
    authoredRelatedSlugs,
  };
}

export const PRODUCT_REFERENCES = [
  // CRAWLER ROLL FORMING LIFTS
  reference(crawlers[0], 'ARC-C17', 'crawler-roll-forming-lifts', heightOrientation, [crawlers[1], crawlers[2], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-C17 Crawler High-Altitude Roof Panel Roll Former Lift (17–18m / 8 t)',
    cardSummary: '17–18 m height · 8 t load · 20–24 t deadweight · Container-width option',
    gallery: [IMG_CRAWLER_YARD, IMG_CRAWLER_STOWED, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max lifting height', value: '17–18 m (cutter outlet datum)', notes: 'Roof panel output range: 5–18 m vertical' },
      { field: 'Rated lifting capacity', value: '8 t full-stroke', notes: 'Includes roll forming machine platform weight' },
      { field: 'Panel output radius', value: '≤ 6,000 mm', notes: '360° slewing bearing positioning' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, Al-Mn alloy sheet' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Dependent on coil weight, wind, and roof run-out' },
      { field: 'Diesel crawler engine', value: '110–150 HP turbocharged', notes: 'Quanchai / Yuchai heavy-duty crawler drive' },
      { field: 'Electric lifting / cutter power', value: '380 V, 50 Hz, 2 × 7.5 kW', notes: 'Dual hydraulic pumps; voltage customizable per country' },
      { field: 'Retracted transport dimensions', value: '12.0 × 2.28 / 2.95 × 2.5 m', notes: '2.28 m narrow width available for container shipping' },
      { field: 'Equipment weight (excl. former)', value: 'Approx. 20–24 t', notes: 'Container (20 t) or standard wide-track (24 t) build' },
      { field: 'Tracks & controls', value: '500 / 600 mm steel tracks', notes: '42CrMo outrigger cylinders, PLC & wireless remote' },
    ],
  }),
  reference(crawlers[1], 'ARC-C21', 'crawler-roll-forming-lifts', heightOrientation, [crawlers[0], crawlers[2], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-C21 Crawler High-Altitude Roof Panel Roll Former Lift (20–23m / 8 t)',
    cardSummary: '20–23 m height · 8 t load · 24–25.6 t deadweight · Dual 11 kW pumps',
    gallery: [IMG_CRAWLER_YARD, IMG_CRAWLER_SITE, IMG_CRAWLER_STOWED],
    catalogSpecs: [
      { field: 'Max lifting height', value: '20–23 m (cutter outlet datum)', notes: 'Roof panel output range: 5–23 m vertical' },
      { field: 'Rated lifting capacity', value: '8 t full-stroke', notes: 'Includes roll forming machine platform weight' },
      { field: 'Panel output radius', value: '≤ 6,000–8,000 mm', notes: 'Configurable boom & slewing reach' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, Al-Mn alloy sheet' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Dependent on coil weight and site receiving layout' },
      { field: 'Diesel crawler engine', value: '110 HP turbocharged', notes: 'Heavy-duty crawler travel with K3V63 hydraulic pump' },
      { field: 'Electric lifting / cutter power', value: '380 V, 50 Hz, 2 × 11 kW', notes: 'Dual energy-saving pumps (2 × 7.5 kW on container spec)' },
      { field: 'Retracted transport dimensions', value: 'Approx. 10.5–12.0 × 2.28–2.95 × 2.4–2.5 m', notes: 'Container-loadable 23 m variant available' },
      { field: 'Equipment weight (excl. former)', value: 'Approx. 24–25.6 t', notes: 'Excludes optional ceiling deck and auxiliary crane' },
      { field: 'Tracks & controls', value: '500 mm steel tracks (60 t chain)', notes: 'OD 160 mm 42CrMo outriggers, PLC & wireless remote' },
    ],
  }),
  reference(crawlers[2], 'ARC-C25', 'crawler-roll-forming-lifts', heightOrientation, [crawlers[1], crawlers[3], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-C25 Crawler High-Altitude Roof Panel Roll Former Lift (25m / 8–15 t)',
    cardSummary: '25 m height · 8 t std (up to 15 t) · 150 HP diesel · Optional 5 t crane',
    gallery: [IMG_CRAWLER_YARD, IMG_CRAWLER_SITE, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max lifting height', value: '25 m (cutter outlet datum)', notes: 'Roof panel output range: 5–25 m vertical' },
      { field: 'Rated lifting capacity', value: '8 t full-stroke (9–15 t HD option)', notes: 'Includes platform; heavy-duty 15 t package available' },
      { field: 'Panel output radius', value: '≤ 8,000 mm', notes: '360° slewing coverage along roof edge' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel, galvanized, Al-Mn standing-seam & ribbed' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Direct roof-level forming minimizes crane handling' },
      { field: 'Diesel crawler engine', value: '150 HP turbocharged (Yuchai)', notes: '60 t Komatsu PC200-class traction undercarriage' },
      { field: 'Electric lifting / cutter power', value: '380 V, 50 Hz, 2 × 11 kW', notes: 'Dual pumps (lifting + shear); destination voltage optional' },
      { field: 'Retracted transport dimensions', value: '10.5 × 2.95 × 2.4 m', notes: 'Excludes optional large ceiling deck & crane length' },
      { field: 'Equipment weight (excl. former)', value: 'Approx. 28.5–32.8 t', notes: '32.8 t includes optional 8×12 m ceiling deck & 5 t crane' },
      { field: 'Tracks, cylinders & options', value: '600 mm steel tracks', notes: 'OD 180 mm 42CrMo outriggers; optional 5 t crane & ceiling deck' },
    ],
  }),
  reference(crawlers[3], 'ARC-C28', 'crawler-roll-forming-lifts', heightOrientation, [crawlers[2], crawlers[4], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-C28 Heavy-Duty Crawler Roof Panel Roll Former Lift (28m / 15 t)',
    cardSummary: '28 m height · 15 t heavy-duty load · 150 HP diesel · 600 mm tracks',
    gallery: [IMG_CRAWLER_SITE, IMG_CRAWLER_YARD, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max lifting height', value: '28 m (cutter blade to ground)', notes: 'High-bay industrial & stadium PEB roofs' },
      { field: 'Rated lifting capacity', value: '15 t heavy-duty', notes: 'Supports twin-deck or heavier standing-seam lines' },
      { field: 'Panel output radius', value: '≤ 6,000–8,000 mm', notes: '360° slewing ring for roof handover alignment' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, Al-Mn alloy sheet' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Site, wind, and coil handling dependent' },
      { field: 'Diesel crawler engine', value: '150 HP turbocharged (Yuchai)', notes: 'Heavy-duty 60 t traction chain & travel drives' },
      { field: 'Electric lifting / cutter power', value: '380 V, 50 Hz, 2 × 11 kW', notes: 'Wide-voltage motor & dual hydraulic pumps' },
      { field: 'Retracted transport dimensions', value: '12.0 × 2.95 × 2.7 m', notes: 'Low-bed semi-trailer or break-bulk export' },
      { field: 'Equipment weight (excl. former)', value: 'Approx. 33–35 t', notes: 'Heavy-duty steel boom structure' },
      { field: 'Tracks & controls', value: '600 mm heavy-duty steel tracks', notes: 'OD 180 mm 42CrMo outriggers, PLC & wireless remote' },
    ],
  }),
  reference(crawlers[4], 'ARC-C32', 'crawler-roll-forming-lifts', heightOrientation, [crawlers[3], crawlers[2], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-C32 High-Reach Crawler Roof Panel Roll Former Lift (31–32m / 8 t)',
    cardSummary: '31–32 m height · 8 t full-stroke · 2 × 15 kW pumps · Optional 5 t crane',
    gallery: [IMG_CRAWLER_SITE, IMG_CRAWLER_YARD, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max lifting height', value: '31–32 m (cutter outlet datum)', notes: 'Roof panel output range: 5–32 m vertical' },
      { field: 'Rated lifting capacity', value: '8 t full-stroke', notes: 'Includes roll former platform weight' },
      { field: 'Panel output radius', value: '≤ 6,000–8,000 mm', notes: '360° slewing positioning at high eaves' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel, galvanized, Al-Mn alloy sheet' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Direct roof-level forming for mega-warehouses & hangars' },
      { field: 'Diesel crawler engine', value: '150–160 HP turbocharged', notes: 'Heavy-duty 60 t crawler traction configuration' },
      { field: 'Electric lifting / cutter power', value: '380 V, 50 Hz, 2 × 15 kW', notes: 'Dual hydraulic pumps with wide-voltage motor option' },
      { field: 'Retracted transport dimensions', value: '14.5 × 2.95 × 3.5 m (incl. crane)', notes: '11.0 × 2.95 × 2.45 m base frame without deck/crane' },
      { field: 'Equipment weight (excl. former)', value: 'Approx. 36–43 t', notes: 'Depends on optional 5 t crane & 8×12 m ceiling deck' },
      { field: 'Optional attachments', value: '5 t 360° crane & 8×12 m ceiling deck', notes: 'Hydraulic outriggers under auxiliary crane' },
    ],
  }),

  // TRUCK-MOUNTED ROLL FORMING LIFTS
  reference(trucks[0], 'ARC-T12', 'truck-mounted-roll-forming-lifts', heightOrientation, [trucks[1], trucks[2], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-T12 Compact Truck-Mounted Roof Panel Roll Former Lift (12m Class)',
    cardSummary: '12 m class · 8 t typical load · Compact urban truck-mounted mobility',
    gallery: [IMG_TRUCK_ROOF, IMG_TRUCK_COIL, IMG_TRUCK_DISPATCH],
    catalogSpecs: [
      { field: 'Max lifting height', value: '12 m class (cutter outlet datum)', notes: 'Designed for low-eave PEB workshops & tight urban yards' },
      { field: 'Rated lifting capacity', value: '8 t typical (project-confirmed)', notes: 'Supports standard standing-seam & trapezoidal formers' },
      { field: 'Compatible roll formers', value: '760, 820, 470, 840, 900 profiles', notes: 'Motor + reducer drive, hydraulic shear formers' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, aluminum sheet' },
      { field: 'Continuous panel length', value: '1–120 m+', notes: 'Site layout and coil capacity dependent' },
      { field: 'Electric lifting power', value: '380 V, 50 Hz, 15 kW', notes: 'Onboard hydraulic pump station; voltage customizable' },
      { field: 'Carrier chassis options', value: 'Complete unit or upper module', notes: 'Upper assembly can ship for local truck mounting' },
      { field: 'Hydraulic & control system', value: '4 outriggers + 360° slewing', notes: 'Onboard electrical control cabinet & wireless remote' },
    ],
  }),
  reference(trucks[1], 'ARC-T18', 'truck-mounted-roll-forming-lifts', heightOrientation, [trucks[0], trucks[2], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-T18 Truck-Mounted High-Altitude Roof Panel Roll Former Lift (18.5m / 8 t)',
    cardSummary: '18.5 m height · 8 t load (15 t opt.) · 9.5×2.3×1.7 m · 13.6 t upper module',
    gallery: [IMG_TRUCK_ROOF, IMG_TRUCK_COIL, IMG_CONTAINER_40HQ],
    catalogSpecs: [
      { field: 'Max lifting height', value: '18.5 m (cutter outlet datum)', notes: 'Roof panel output range: 4–18.5 m vertical' },
      { field: 'Rated lifting capacity', value: '8 t standard (up to 15 t option)', notes: 'Fits standard single-deck & standing-seam formers' },
      { field: 'Panel output radius', value: '≤ 5,000 mm', notes: '360° slewing ring for eave alignment' },
      { field: 'Compatible roll formers', value: '760, 820, 470, 840, 900 & more', notes: 'Includes onboard electrical cabinet & hydraulic pump' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel, galvanized, aluminum roof/wall sheet' },
      { field: 'Electric lifting power', value: '380 V, 50 Hz, 15 kW', notes: 'SUNNY internal gear hydraulic pump; voltage customizable' },
      { field: 'Upper dimensions (w/ former)', value: '9.5 × 2.3 × 1.7 m (L×W×H)', notes: 'Compact 2.3 m width suits highway & export shipping' },
      { field: 'Upper lift weight', value: 'Approx. 13.6 t (excl. truck & former)', notes: 'Standard vehicle-mounted upper structure' },
      { field: 'Recommended truck chassis', value: '9.6 m 8×4 truck chassis', notes: 'Supplied complete or mounted on buyer local truck' },
      { field: 'Outrigger cylinders & control', value: 'OD 160 mm / rod 115 mm (42CrMo)', notes: 'Imported Huntsman seals, PLC & wireless remote' },
    ],
  }),
  reference(trucks[2], 'ARC-T25', 'truck-mounted-roll-forming-lifts', heightOrientation, [trucks[1], trucks[4], trucks[3]], {
    headline: 'ARC-T25 Truck-Mounted High-Altitude Roof Panel Roll Former Lift (25m / 15 t)',
    cardSummary: '25 m height · 15 t load · 11.0×2.35×2.1 m · 25 t upper module',
    gallery: [IMG_TRUCK_ROOF, IMG_TRUCK_COIL, IMG_TRUCK_DISPATCH],
    catalogSpecs: [
      { field: 'Max lifting height', value: '25 m (cutter outlet datum)', notes: 'Roof panel output range: 4–25 m vertical' },
      { field: 'Rated lifting capacity', value: '15 t (incl. machine platform)', notes: 'Heavy-duty capacity for wide/twin roll formers' },
      { field: 'Panel output radius', value: '≤ 5,000 mm', notes: '360° slewing ring for roof-edge positioning' },
      { field: 'Compatible roll formers', value: '760, 820, 470, 840, 900 & more', notes: 'Integrated electrical control box & hydraulic pump' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, aluminum sheet' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Eliminates crane lifting damage on extra-long panels' },
      { field: 'Electric lifting power', value: '380 V / 415 V, 50/60 Hz, 15 kW', notes: 'High-pressure SUNNY internal gear hydraulic pump' },
      { field: 'Upper dimensions (w/ former)', value: '11.0 × 2.35 × 2.1 m (L×W×H)', notes: 'Fits standard road envelope & semi-trailer decks' },
      { field: 'Upper lift weight', value: 'Approx. 25 t (excl. truck & former)', notes: 'Heavy-duty Q345B / 700# structural steel boom' },
      { field: 'Chassis & hydraulic system', value: 'Complete truck or local mounting', notes: 'OD 180 mm 42CrMo outriggers, Huntsman seals, remote' },
    ],
  }),
  reference(trucks[3], 'ARC-T25HQ', 'truck-mounted-roll-forming-lifts', heightOrientation, [trucks[2], trucks[4], 'arc-rf8-roll-forming-machine'], {
    headline: 'ARC-T25HQ 40HQ Container-Export Truck-Mounted Roll Former Lift (25m Class)',
    cardSummary: '25 m class · Engineered for 40HQ container shipping · Local chassis mounting',
    status: '40HQ Export Model',
    statusNote: 'Modular upper assembly for 40HQ container freight',
    scopeStatement: 'ARC-T25HQ is engineered specifically for overseas contractors and distributors who want 40HQ container sea freight and local truck chassis mounting to reduce ocean shipping cost and simplify local vehicle registration.',
    confirmationGate: 'Signed technical schedule, container packing list, and chassis mounting drawings',
    gallery: [IMG_CONTAINER_40HQ, IMG_TRUCK_ROOF, IMG_TRUCK_COIL],
    catalogSpecs: [
      { field: 'Max lifting height', value: '25 m class (cutter outlet datum)', notes: 'Export-engineered 25 m high-altitude forming lift' },
      { field: 'Rated lifting capacity', value: '8–15 t (configured per former)', notes: 'Matched to buyer roll former mass & local truck' },
      { field: 'Export shipping method', value: '40HQ container modular packing', notes: 'Sub-2.28–2.35 m module width for standard 40HQ door' },
      { field: 'Panel output radius', value: '≤ 5,000 mm', notes: '360° slewing ring positioning at eave height' },
      { field: 'Compatible roll formers', value: '760, 820, 470, 840, 900 & more', notes: 'Compatible with standing-seam & trapezoidal formers' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, aluminum sheet' },
      { field: 'Electric lifting power', value: '380 V / 415 V / 440 V, 15 kW', notes: 'Configured to destination grid voltage & frequency' },
      { field: 'Upper lift weight', value: 'Approx. 20–25 t (modular export)', notes: 'Excludes local truck chassis and roll former' },
      { field: 'Local chassis integration', value: 'Mount on local 8×4 truck / trailer', notes: 'Mounting drawings, bolt layout & remote guidance supplied' },
      { field: 'Control & hydraulic system', value: 'PLC + wireless remote + 4 outriggers', notes: 'Pre-tested hydraulic pump station & electrical cabinet' },
    ],
  }),
  reference(trucks[4], 'ARC-T31', 'truck-mounted-roll-forming-lifts', heightOrientation, [trucks[1], trucks[2], trucks[3]], {
    headline: 'ARC-T31 High-Reach Truck-Mounted Roof Panel Roll Former Lift (31m / 9–15 t)',
    cardSummary: '31 m height · 9 t full-stroke / 15 t <28m · 12.6×2.4×3.0 m · 31 t upper',
    gallery: [IMG_TRUCK_ROOF, IMG_TRUCK_COIL, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max lifting height', value: '31 m (cutter outlet datum)', notes: 'Roof panel output range: 5–31 m vertical' },
      { field: 'Rated lifting capacity', value: '9 t full-stroke; 15 t below 28 m', notes: 'Segmented heavy-duty capacity across height range' },
      { field: 'Panel output radius', value: '≤ 5,000 mm', notes: '360° slewing positioning for high PEB roofs' },
      { field: 'Compatible roll formers', value: '760, 820, 470, 840, 900 & more', notes: 'Includes onboard electrical box & hydraulic station' },
      { field: 'Compatible sheet thickness', value: '0.3–1.0 mm', notes: 'Color steel (PPGI), galvanized, aluminum sheet' },
      { field: 'Continuous panel length', value: '1–200 m', notes: 'Ideal for tall logistics hubs, factories & hangars' },
      { field: 'Electric lifting power', value: '380 V, 50 Hz, 15 kW', notes: 'SUNNY internal gear pump; destination voltage optional' },
      { field: 'Upper dimensions (w/ former)', value: '12.6 × 2.4 × 3.0 m (L×W×H)', notes: 'Heavy-duty folded transport envelope' },
      { field: 'Upper lift weight', value: 'Approx. 31 t (excl. truck & former)', notes: 'Heavy-duty multi-stage lifting boom' },
      { field: 'Chassis & outrigger cylinders', value: 'Heavy 8×4 truck or semi-trailer', notes: 'OD 180 mm 42CrMo cylinders, Huntsman seals, remote' },
    ],
  }),

  // CRAWLER LARGE-DECK CEILING PLATFORMS
  reference(ceilings[0], 'ARC-F20', 'crawler-ceiling-platforms', deckOrientation, [ceilings[1], ceilings[2]], {
    headline: 'ARC-F20 Crawler Large-Deck Reverse Ceiling Work Platform (20m / 12×8 m Deck)',
    cardSummary: '21.7 m working height · 12×8 m expanded deck · 3–4 t main SWL · 30 t',
    gallery: [IMG_DECK_HALL, IMG_DECK_YARD, IMG_DECK_HIGH],
    catalogSpecs: [
      { field: 'Max working / platform height', value: '21.7 m working / 20.0 m platform', notes: 'Direct reach for factory, warehouse & stadium ceilings' },
      { field: 'Main work deck size', value: '12.0 × 3.0 m', notes: 'Heavy-duty structural steel work deck with guardrails' },
      { field: 'Expanded deck size', value: '12.0 × 8.0 m (96 m²)', notes: 'Hydraulic side extensions cover wide ceiling bays' },
      { field: 'Main deck safe working load', value: '3.0–4.0 t', notes: 'Main deck load; separate from extension zone rating' },
      { field: 'Extension deck SWL', value: '0.3–0.5 t', notes: 'Confirmed per approved load chart' },
      { field: 'Operating crew capacity', value: '6–10 workers', notes: 'Subject to site safety plan and local regulations' },
      { field: 'Machine deadweight', value: 'Approx. 25.5–30 t', notes: 'Standard 20m crawler chassis with 12×8 m deck' },
      { field: 'Power system', value: '380 V / 18 kW lift + 110 kW diesel', notes: 'K3V63 hydraulic pump; electric lift + crawler travel' },
      { field: 'Travel speed & gradeability', value: '3.0 km/h stowed · 30% gradeability', notes: '1.0 km/h elevated positioning subject to floor rating' },
      { field: 'Optional attachment', value: '5 t auxiliary lifting crane', notes: 'Assists lifting ceiling panels & HVAC ducts to deck' },
    ],
  }),
  reference(ceilings[1], 'ARC-F25', 'crawler-ceiling-platforms', deckOrientation, [ceilings[0], ceilings[2]], {
    headline: 'ARC-F25 Crawler Large-Deck Reverse Ceiling Work Platform (25m / 12×8 m Deck)',
    cardSummary: '26.7 m working height · 12×8 m expanded deck · 2.8–4 t main SWL · 32.6 t',
    gallery: [IMG_DECK_HIGH, IMG_DECK_HALL, IMG_DECK_YARD],
    catalogSpecs: [
      { field: 'Max working / platform height', value: '26.7 m working / 25.0 m platform', notes: 'High-bay warehouses, airport terminals & exhibition halls' },
      { field: 'Main work deck size', value: '12.0 × 3.0 m', notes: 'Wide workface for ceiling panels, MEP & lighting grids' },
      { field: 'Expanded deck size', value: '12.0 × 8.0 m (96 m²)', notes: 'Hydraulic telescopic extensions reduce repositioning' },
      { field: 'Main deck safe working load', value: '2.8–4.0 t', notes: 'Main deck rating; separate from extension zone' },
      { field: 'Extension deck SWL', value: '0.3–0.5 t', notes: 'Confirmed per approved load chart' },
      { field: 'Operating crew capacity', value: '6–10 workers', notes: 'Subject to site safety plan and local regulations' },
      { field: 'Machine deadweight', value: 'Approx. 30–32.6 t', notes: 'Verify indoor slab bearing & floor protection pads' },
      { field: 'Power system', value: '380 V / 18 kW lift + 110 kW diesel', notes: 'K3V63 hydraulic pump; customizable destination voltage' },
      { field: 'Travel speed & gradeability', value: '3.0 km/h stowed · 30% gradeability', notes: '1.0 km/h elevated positioning subject to floor rating' },
      { field: 'Optional attachment', value: '5 t auxiliary lifting crane', notes: 'Material hoisting directly to the elevated work deck' },
    ],
  }),
  reference(ceilings[2], 'ARC-F31', 'crawler-ceiling-platforms', deckOrientation, [ceilings[1], ceilings[3]], {
    headline: 'ARC-F31 Crawler Large-Deck Reverse Ceiling Work Platform (31m / 12×8 m Deck)',
    cardSummary: '32.7 m working height · 12×8 m expanded deck · 2.2–3 t main SWL · 41.6 t',
    gallery: [IMG_DECK_HALL, IMG_DECK_HIGH, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max working / platform height', value: '32.7 m working / 31.0 m platform', notes: 'Built for stadiums, aviation hangars & mega-halls' },
      { field: 'Main work deck size', value: '12.0 × 3.0 m', notes: 'Rigid structural steel main deck for multi-trade crews' },
      { field: 'Expanded deck size', value: '12.0 × 8.0 m (96 m²)', notes: 'Maximizes overhead truss coverage per setup' },
      { field: 'Main deck safe working load', value: '2.2–3.0 t', notes: 'Main deck rating; separate from extension zone' },
      { field: 'Extension deck SWL', value: '0.3–0.5 t', notes: 'Confirmed per approved load chart' },
      { field: 'Operating crew capacity', value: '6–10 workers', notes: 'Subject to site safety plan and local regulations' },
      { field: 'Machine deadweight', value: 'Approx. 32–41.6 t', notes: 'Depends on boom spec and optional 5 t crane' },
      { field: 'Power system', value: '380 V / 18 kW lift + 110 kW diesel', notes: 'K3V63 hydraulic pump with PLC & wireless remote' },
      { field: 'Travel speed & gradeability', value: '3.0 km/h stowed · 30% gradeability', notes: '1.0 km/h elevated positioning subject to floor rating' },
      { field: 'Safety & leveling', value: '4 hydraulic outriggers + tilt alarm', notes: 'Emergency lowering & overload protection options' },
    ],
  }),
  reference(ceilings[3], 'ARC-F35', 'crawler-ceiling-platforms', deckOrientation, [ceilings[2], ceilings[1]], {
    headline: 'ARC-F35 Ultra-High Crawler Large-Deck Ceiling Platform (35m / 12×8 m Deck)',
    cardSummary: '36.7 m working height · 12×8 m expanded deck · 1.2–3 t main SWL · 53 t',
    gallery: [IMG_DECK_HIGH, IMG_DECK_HALL, IMG_WORKSHOP_BOOM],
    catalogSpecs: [
      { field: 'Max working / platform height', value: '36.7 m working / 35.0 m platform', notes: 'Ultra-high reach for arenas, convention centers & plants' },
      { field: 'Main work deck size', value: '12.0 × 3.0 m', notes: 'Reinforced main work deck with perimeter guardrails' },
      { field: 'Expanded deck size', value: '12.0 × 8.0 m (96 m²)', notes: 'Hydraulic cylinder-driven side extensions' },
      { field: 'Main deck safe working load', value: '1.2–3.0 t (height-segmented)', notes: 'Confirmed per height zone on approved load chart' },
      { field: 'Extension deck SWL', value: '0.3–0.5 t (project-confirmed)', notes: 'Conservative extension rating; verified on load chart' },
      { field: 'Operating crew capacity', value: '6–10 workers', notes: 'Subject to site safety plan and local regulations' },
      { field: 'Machine deadweight', value: 'Approx. 48–53 t', notes: 'Heavy-duty crawler undercarriage for 35m stability' },
      { field: 'Power system', value: '380 V / 18 kW lift + 120 kW diesel', notes: 'K3V63 hydraulic pump & cylinder expansion drive' },
      { field: 'Travel speed & gradeability', value: '3.0 km/h stowed · 30% gradeability', notes: '1.0 km/h elevated positioning subject to floor rating' },
      { field: 'Safety & leveling', value: 'Heavy-duty hydraulic outriggers', notes: '42CrMo cylinders, PLC control & wireless remote' },
    ],
  }),

  // ROLL FORMING MACHINE
  reference('arc-rf8-roll-forming-machine', 'ARC-RF8', 'roll-forming-machines', sheetOrientation, [crawlers[2], trucks[2], trucks[3]], {
    headline: 'ARC-RF8 Roof Panel & Standing-Seam Roll Forming Line (0.3–1.0 mm)',
    cardSummary: '0.3–1.0 mm PPGI / GI / Al-Mn · 760/820/470/840/900 profiles · Lift-ready',
    gallery: [IMG_FORMER_BAY, IMG_FORMER_WORKSHOP, IMG_TRUCK_DISPATCH],
    catalogSpecs: [
      { field: 'Applicable sheet thickness', value: '0.3–1.0 mm', notes: 'Confirmed against material grade, yield strength & profile' },
      { field: 'Applicable coil materials', value: 'PPGI color steel, GI, Al-Mn alloy', notes: 'Pre-painted and aluminum-manganese roof/wall coils' },
      { field: 'Supported roof profiles', value: '760 / 820 / 470 standing seam; 840 / 900 ribbed', notes: 'Custom roller tooling machined to buyer profile drawing' },
      { field: 'Continuous panel output length', value: '1–200 m', notes: 'Designed for uninterrupted roof-level sheet forming' },
      { field: 'Drive & cutting system', value: 'Motor + reducer drive · Hydraulic post-cut shear', notes: 'Clean burr-free cut synchronized via PLC length encoder' },
      { field: 'Power & hydraulic interface', value: '380 V / 415 V, 50/60 Hz', notes: 'Plugs directly into ARCLIFT platform electrical/hydraulic box' },
      { field: 'Platform mounting footprint', value: 'Matched to 9.0 × 2.3 m lift bed', notes: 'Machine mass & base frame sized to lift load chart (8–15 t)' },
      { field: 'Control integration', value: 'PLC counter + wireless remote', notes: 'Coordinated start/stop & shearing from roof or ground' },
    ],
  }),
] as const satisfies readonly ProductReference[];

export const DEFAULT_COMPARE_SLUGS = [
  crawlers[2],
  trucks[2],
  ceilings[0],
  'arc-rf8-roll-forming-machine',
] as const;

const familiesById = new Map(PRODUCT_FAMILIES.map(family => [family.id, family]));
const referencesBySlug = new Map(PRODUCT_REFERENCES.map(item => [item.slug, item]));

export function getProductReference(slug: string | undefined | null): ProductReference | undefined {
  return slug ? referencesBySlug.get(slug.replace(/\.md$/, '')) : undefined;
}

export function getRelatedProductSlugs(
  slug: string | undefined | null,
  authoredRelatedSlugs: readonly string[] = [],
  limit = 3,
): string[] {
  const item = getProductReference(slug);
  if (!item) return [];
  const seen = new Set<string>();
  const resolved: string[] = [];
  for (const candidate of [...item.authoredRelatedSlugs, ...authoredRelatedSlugs]) {
    const clean = candidate.replace(/\.md$/, '');
    if (clean === item.slug || seen.has(clean) || !referencesBySlug.has(clean)) continue;
    seen.add(clean);
    resolved.push(clean);
    if (resolved.length >= limit) break;
  }
  return resolved;
}

export function extractOrientationValue(
  product: ProductLike | undefined,
  orientation: Orientation,
): string {
  const specs = product?.data?.specifications;
  if (specs) {
    const raw = specs[orientation.sourceKey] ?? specs['Archived Height Class'] ?? specs['Archived Sheet Thickness'];
    if (typeof raw === 'string' && raw.trim()) return raw.trim();
  }
  const ref = product ? getProductReference(product.id) : undefined;
  if (ref && ref.catalogSpecs.length > 0) return ref.catalogSpecs[0].value;
  return ORIENTATION_FALLBACK;
}

export function buildProductView(product: ProductLike) {
  const item = getProductReference(product.id);
  if (!item) return undefined;
  const family = familiesById.get(item.familyId);
  if (!family) return undefined;

  return {
    ...item,
    family,
    orientation: {
      label: item.orientation.label,
      scope: item.orientation.scope,
      value: extractOrientationValue(product, item.orientation),
    },
  };
}

export function buildCompareView(product: ProductLike): CompareView | undefined {
  const view = buildProductView(product);
  if (!view) return undefined;

  const specByMatch = (pattern: RegExp) =>
    view.catalogSpecs.find(row => pattern.test(row.field))?.value ?? 'Project-confirmed';

  return {
    slug: view.slug,
    model: view.model,
    familyId: view.family.id,
    familyName: view.family.name,
    status: view.status,
    statusNote: view.statusNote,
    scopeStatement: view.cardSummary,
    buyerQuestion: view.buyerQuestion,
    orientation: view.orientation,
    keySpecs: {
      capacity: specByMatch(/capacity|working load|sheet thickness/i),
      power: specByMatch(/power|engine/i),
      dimensions: specByMatch(/dimensions|expanded deck|footprint/i),
      weight: specByMatch(/weight|deadweight/i),
    },
    confirmationGate: view.confirmationGate,
    primaryProjectInputs: [...view.family.projectInputs],
    requiredDocuments: [...view.family.requiredDocuments],
    imageRole: 'Equipment photograph',
    imageDisclosure: view.imageDisclosure,
  };
}

export function parseCompareItems(input: string | undefined | null): string[] {
  return parseBrowserCompareItems(input, PRODUCT_REFERENCES);
}
