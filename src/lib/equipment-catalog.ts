export type EquipmentCatalogItem = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  features: string[];
  image: { src: string; width: number; height: number; alt: string; caption: string };
  referenceFamilyId?: string;
};

export const EQUIPMENT_CATALOG: EquipmentCatalogItem[] = [
  {
    id: 'truck-mounted-roll-forming-lifts',
    name: 'Truck-Mounted Roll Forming Lifts',
    shortName: 'Truck-mounted lifts',
    description: 'High-altitude vehicle-mounted lifting platforms (12m–31m class, 8–15 t rated capacity) that raise compatible roof-panel and standing-seam roll formers directly to eave height for fast multi-site road mobility.',
    features: [
      '12m to 31m cutter-outlet lifting height',
      '8–15 t rated lifting capacity',
      '40HQ container-export upper module option (ARC-T25HQ)',
      'Supplied complete or mounted on local 8×4 truck chassis',
    ],
    image: {
      src: '/images/equipment/buyer-20261027-truck-roof.webp',
      width: 1080,
      height: 1440,
      alt: 'Truck-mounted high-altitude roof panel roll forming lift elevated to building roofline',
      caption: 'Truck-mounted roll forming lift raising a standing-seam roof former to eave height.',
    },
    referenceFamilyId: 'truck-mounted-roll-forming-lifts',
  },
  {
    id: 'crawler-roll-forming-lifts',
    name: 'Crawler Roll Forming Lifts',
    shortName: 'Crawler lifts',
    description: 'Self-propelled tracked high-altitude roll forming platforms (17m–32m class, 8–15 t capacity) engineered for unfinished PEB jobsites, rough ground, and precise repositioning along long steel buildings.',
    features: [
      '17m to 32m cutter-outlet lifting height',
      '8–15 t full-stroke lifting capacity',
      '110–160 HP diesel crawler travel + 380V electric lifting',
      'Optional 5 t auxiliary crane & 8×12 m ceiling work deck',
    ],
    image: {
      src: '/images/equipment/buyer-20261101-crawler-former-yard.webp',
      width: 1600,
      height: 1200,
      alt: 'ARCLIFT crawler hydraulic lifting platform carrying a roof-panel roll forming machine with outriggers deployed',
      caption: 'Crawler hydraulic lift with roof-panel roll former mounted and four outriggers deployed.',
    },
    referenceFamilyId: 'crawler-roll-forming-lifts',
  },
  {
    id: 'crawler-ceiling-platforms',
    name: 'Crawler Large-Deck Ceiling Platforms',
    shortName: 'Ceiling platforms',
    description: 'Tracked reverse ceiling lifting platforms (20m–35m platform height) with a 12×3 m main deck expandable to 12×8 m (96 m²) for multi-crew under-ceiling, insulation, and wall-cladding installation.',
    features: [
      '20m to 35m platform height (21.7m–36.7m working height)',
      '12×3 m main deck expanding to 12×8 m (96 m²)',
      'Up to 3.0–4.0 t main-deck safe working load',
      '380V/18 kW electric lifting & diesel crawler positioning',
    ],
    image: {
      src: '/images/equipment/buyer-20261103-raised-deck-hall.webp',
      width: 1600,
      height: 1067,
      alt: 'Crawler large-deck reverse ceiling work platform elevated inside a steel-frame industrial hall',
      caption: 'Crawler large-deck ceiling platform raised inside a steel-frame PEB building.',
    },
    referenceFamilyId: 'crawler-ceiling-platforms',
  },
  {
    id: 'roll-forming-machines',
    name: 'Roof Panel Roll Forming Lines',
    shortName: 'Roll forming lines',
    description: 'Profile-matched standing-seam (760/820/470) and trapezoidal (840/900) roll forming lines designed to mount directly on ARCLIFT truck and crawler lift platforms for continuous 0.3–1.0 mm roof-level sheet production.',
    features: [
      '0.3–1.0 mm PPGI, galvanized, and Al-Mn alloy sheet',
      '760 / 820 / 470 standing-seam & trapezoidal profiles',
      'Motor + reducer drive with hydraulic post-cut shear',
      'Integrated PLC & wireless remote control with the lift',
    ],
    image: {
      src: '/images/equipment/buyer-20261027-forming-line.webp',
      width: 1600,
      height: 1200,
      alt: 'Roof-panel roll forming machine with safety guards in factory assembly bay',
      caption: 'Roof-panel roll forming line in factory assembly prior to lift-platform integration.',
    },
    referenceFamilyId: 'roll-forming-machines',
  },
];

export const CUSTOM_TRUCK_WORK_PLATFORM: EquipmentCatalogItem = {
  id: 'truck-mounted-work-platforms',
  name: 'Custom Truck-Mounted Work Platforms',
  shortName: 'Custom truck decks',
  description: 'Need road mobility combined with a large under-ceiling or wall-cladding work deck? We configure custom truck-mounted work decks (8×12 m class) on project order around your local chassis, deck load, and building access.',
  features: [
    'Custom deck geometry matched to building bays',
    'Local 8×4 truck or semi-trailer chassis integration',
    '42CrMo hydraulic outriggers & wireless remote',
    'Built to order with signed technical drawings',
  ],
  image: {
    src: '/images/equipment/entry-real-interior.webp',
    width: 874,
    height: 656,
    alt: 'Elevated large-deck work platform positioned beneath steel roof trusses',
    caption: 'Custom work-deck platform operating beneath steel roof trusses.',
  },
};

export const RELATED_FORMING_EQUIPMENT: EquipmentCatalogItem = EQUIPMENT_CATALOG[3];
