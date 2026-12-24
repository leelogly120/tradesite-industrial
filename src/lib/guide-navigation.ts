type GuidePost = {
  id: string;
  data: {
    title: string;
    description: string;
    draft?: boolean;
    noindex?: boolean;
    tags?: string[];
    author?: string;
    date?: Date;
    updated?: Date;
  };
};

export type GuideLink = { href: string; title: string; description: string };

// Editorial topic boundaries, not keyword matching or automatic recommendations.
export const GUIDE_TOPICS = [
  { name: 'Roof-level system selection', slugs: [
    'site-formed-metal-roof-handling-damage-approved-repair-vs-reform',
    'solar-array-reroof-zoned-pv-removal-vs-one-full-release',
    'airport-hangar-roof-forming-lift-vs-low-envelope-panel-supply',
    'roof-forming-lift-active-loading-dock-segregated-setup-vs-reserved-window',
    'exposed-fastener-metal-roof-fastener-repair-vs-panel-replacement',
    'metal-roof-overflow-parapet-scuppers-vs-emergency-drains',
    'cold-storage-roof-single-envelope-vs-insulated-ceiling',
    'roof-panel-delivery-protected-staging-vs-bay-calloff',
    'standing-seam-roof-installer-checks-vs-independent-inspection',
    'metal-roof-underlayment-self-adhered-vs-mechanically-fastened',
    'metal-roof-air-barrier-early-diagnostics-vs-final-test',
    'standing-seam-wind-uplift-attachment-kits-by-zone',
    'acoustic-metal-roof-perforated-liner-vs-separate-absorption',
    'metal-roof-rain-noise-tested-assembly-vs-heavy-roof',
    'coastal-industrial-roof-aluminium-vs-coated-steel-package',
    'industrial-metal-roof-external-gutters-vs-internal-box-gutters',
    'metal-roof-building-movement-joint-vs-continuous-panel-fields',
    'metal-roof-service-penetrations-grouped-zone-vs-distributed-curbs',
    'industrial-roof-structural-liner-trays-vs-purlins-liner-sheets',
    'loading-bay-metal-roof-freestanding-canopy-vs-building-extension',
    'livestock-metal-roof-covered-ridge-vs-controlled-envelope',
    'industrial-metal-roof-rainwater-reuse-vs-discharge-only',
    'standing-seam-roof-permanent-walkways-vs-temporary-maintenance-access',
    'standing-seam-roof-lightning-protection-mounted-vs-isolated-system',
    'industrial-storage-fabric-hall-vs-metal-roof-warehouse',
    'industrial-rooflights-continuous-strips-vs-distributed-units',
    'metal-roof-curbs-prefabricated-vs-site-fabricated-package',
    'industrial-metal-roof-permanent-safety-mesh-vs-temporary-net-package',
    'metal-roof-replacement-equipment-hatch-vs-removable-roof-opening',
    'ventilated-vs-unventilated-standing-seam-roof-package',
    'roof-panel-reception-individual-vacuum-picks-vs-bundle-delivery',
    'metal-roof-panels-project-cut-list-vs-site-length-trimming',
    'roof-panel-geometry-laser-scan-vs-measured-bay-survey',
    'roof-level-forming-public-street-occupation-vs-private-footprint',
    'roof-forming-lift-overhead-line-diversion-vs-alternative-production-route',
    'roof-forming-handover-permanent-vs-temporary-edge-protection',
    'industrial-rooflights-vs-high-wall-glazing-panel-production',
    'directional-vs-symmetrical-standing-seam-roof-production',
    'existing-standing-seam-wind-retrofit-vs-new-roof-panel-package',
    'faceted-roof-redesign-vs-continuous-freeform-roof-panels',
    'roof-supported-roll-former-vs-ground-supported-lift',
    'reroof-temporary-cover-vs-phased-weather-closures',
    'flat-to-pitched-roof-conversion-vs-same-geometry-renewal',
    'ground-assembled-whole-roof-vs-roof-level-forming',
    'integrated-solar-roof-vs-separate-pv-panel-production',
    'modular-building-factory-roofs-vs-site-overroof-forming',
    'reclaimed-metal-roof-panels-vs-new-formed-sheets',
    'prefabricated-roof-cassettes-vs-site-built-roof-package',
    'metal-roof-forming-vs-single-ply-roofing-contractor-investment',
    'metal-roof-restoration-coating-vs-new-panel-replacement',
    'roof-forming-equipment-commission-agent-vs-stocking-distributor',
    'roof-forming-equipment-cash-purchase-vs-hire-purchase-finance',
    'fixed-eaves-forming-station-vs-dedicated-roll-forming-lift',
    'interchangeable-forming-ceiling-modules-vs-dedicated-machines',
    'sawtooth-multispan-roof-elevated-forming-vs-central-production-yard',
    'roof-panel-production-private-label-vs-own-brand',
    'steel-service-centre-add-roof-panel-roll-forming-vs-buy-panels',
    'roof-forming-lift-business-dealer-resale-vs-owned-rental-fleet',
    'buy-roof-panel-manufacturing-business-vs-start-new-cell',
    'corrugated-vs-trapezoidal-roof-panel-roll-forming-business',
    'roof-panel-roll-forming-line-vs-wall-cassette-fabrication',
    'roof-panel-producer-supply-only-vs-supply-and-install',
    'roof-panel-production-walk-in-orders-vs-project-contracts',
    'self-supporting-arch-roof-machine-vs-roof-panel-line',
    'roof-level-former-dedicated-vs-shared-workshop-line',
    'roof-panel-production-central-factory-vs-regional-lines',
    'metal-decking-vs-roof-panel-roll-forming-business',
    'sandwich-panel-production-line-vs-roof-sheet-roll-former',
    'roll-forming-lift-joint-ownership-vs-single-contractor',
    'roof-forming-lift-vs-crane-supported-roll-former',
    'standby-roll-forming-lift-vs-backup-panel-supply',
    'roof-forming-lift-vs-inclined-ground-forming-system',
    'condensation-control-roof-panels-buy-finished-vs-add-application',
    'standing-seam-vs-exposed-fastener-roofing-production-package',
    'built-up-insulated-roof-own-sheets-vs-system-package',
    'roof-panel-roll-forming-toll-service-vs-own-material-sales',
    'fixed-roof-panel-factory-line-vs-mobile-site-production',
    'roof-forming-lift-main-height-vs-occasional-high-projects',
    'roof-panel-roll-forming-machine-hire-vs-operated-service',
    'roll-forming-lift-fleet-standardization-vs-project-configurations',
    'factory-made-roof-panels-vs-on-site-roll-forming',
    'peb-roof-forming-and-cladding-access-equipment-package',
    'roll-forming-lift-distributor-demo-unit-vs-project-orders',
    'roof-level-roll-forming-long-panels',
    'roof-panel-roll-forming-production-route-cost-comparison',
    'crawler-vs-truck-mounted-roll-forming-system',
    'roll-forming-lift-buy-vs-rent-project-decision',
    'high-altitude-roll-forming-lift-rfq-data',
    'roll-forming-lift-importer-distributor-supply-package',
    'roof-zone-survey-roll-forming-lift-selection',
    'roll-forming-lift-height-specification-datum',
    'roof-level-roll-forming-weather-hold-points',
    'roof-forming-lift-setback-from-roof-edge',
    'roll-forming-lift-stepped-roof-levels',
    'roll-forming-lift-roof-pitch-outlet-datum',
    'roll-forming-lift-supplier-identity-evidence',
    'roll-forming-lift-tender-base-bid-alternatives',
    'roll-forming-lift-first-panel-output-space',
    'roll-forming-lift-intermediate-obstruction-data',
    'roll-forming-lift-rental-fleet-purchase-brief',
  ] },
  { name: 'Crawler routes and ground support', slugs: [
    'crawler-roof-forming-lift-engineered-trench-crossing-vs-detour',
    'roof-forming-lift-removable-mats-vs-granular-working-platform',
    'roll-forming-lift-ground-improvement-vs-offsite-panels',
    'one-roll-forming-lift-vs-two-concurrent-projects',
    'crawler-roll-forming-lift-access-route-survey',
    'crawler-roll-forming-lift-ground-support-review',
    'crawler-roll-forming-lift-work-zone-relocation',
    'roll-forming-lift-multiple-project-fleet-fit',
    'roll-forming-lift-courtyard-output-route',
    'roll-forming-lift-opposite-building-faces',
    'roll-forming-lift-folded-versus-working-envelope',
  ] },
  { name: 'Forming-line specification and interfaces', slugs: [
    'roof-panel-line-shared-trim-blanking-vs-separate-cut-cell',
    'roof-forming-lift-moving-cable-carrier-vs-reel',
    'roll-forming-lift-single-former-mount-vs-two-approved-adapters',
    'metal-step-tile-press-before-vs-after-roll-forming',
    'standing-seam-panel-end-finishing-cell-vs-separate-tools',
    'roof-panel-roll-former-exit-straightener-vs-roll-tooling-correction',
    'roof-panel-runout-machine-mounted-vs-freestanding-rollers',
    'portable-roof-panel-former-storage-covered-bay-vs-machine-cover',
    'roof-panel-shear-knives-regrind-vs-replace',
    'roof-panel-roll-former-grouted-base-vs-adjustable-supports',
    'roof-panel-hydraulics-air-cooling-vs-water-cooling',
    'roof-panel-line-when-to-buy-perimeter-guarding',
    'roof-panel-roll-former-portable-vibration-checks-vs-fixed-sensors',
    'roof-panel-roll-former-manual-vs-active-strip-guiding',
    'stone-coated-roof-tile-plant-vs-long-run-metal-sheet-production',
    'industrial-roof-panel-diaphragm-package-vs-separate-bracing',
    'fibre-cement-roof-sheet-plant-vs-metal-panel-roll-forming',
    'acoustic-roof-liner-buy-perforated-coil-vs-owned-perforating-line',
    'roof-panel-coil-testing-own-tensile-lab-vs-contract-service',
    'tapered-standing-seam-roll-former-single-edge-vs-width-tracking',
    'roof-flashing-production-dedicated-roll-former-vs-folding-cell',
    'roof-panel-roll-forming-pre-punch-vs-post-punch-process',
    'roof-panel-roll-forming-line-vs-ceiling-t-grid-manufacturing',
    'roof-panel-roll-forming-entry-compact-feeder-vs-separate-loop-line',
    'roof-panel-roll-forming-length-control-wheel-vs-laser',
    'roof-panel-roll-former-mounted-reels-vs-freestanding-coil-support',
    'roof-panel-roll-forming-wide-gauge-line-vs-gauge-dedicated-lines',
    'roof-panel-roll-forming-dual-height-vs-single-height-raft-line',
    'roof-panel-roll-former-direct-electric-vs-hydraulic-drive',
    'owned-curved-roof-panel-production-smooth-vs-crimp-curving',
    'sandwich-roof-panel-factory-pir-foam-vs-mineral-wool-production',
    'roof-flashing-folder-single-direction-vs-up-down',
    'roof-flashing-blanks-guillotine-vs-coil-cut-to-length',
    'ontario-roll-forming-line-certification-vs-field-evaluation',
    'roof-panel-roll-former-chain-vs-geared-transmission',
    'roof-panel-roll-former-profile-shear-vs-saw-cutoff',
    'roof-panel-roll-former-cantilever-vs-through-shaft-stands',
    'roof-panel-roll-tooling-segmented-vs-one-piece-rolls',
    'roof-panel-roll-former-dry-forming-vs-lubrication-package',
    'roof-panel-roll-tooling-coated-vs-uncoated-working-surfaces',
    'roof-panel-coil-pvdf-vs-smp-finish',
    'roof-panel-coil-galvanized-vs-aluminium-zinc-coated-steel',
    'titanium-zinc-roof-panel-production-vs-coated-steel-range',
    'copper-standing-seam-roof-production-vs-coated-steel',
    'cool-roof-rated-coil-finish-vs-standard-colour-range',
    'zinc-roof-panels-natural-vs-preweathered-surface',
    'soffit-panel-roll-forming-vs-roof-weather-sheet-line',
    'aluminium-roof-panel-alloy-temper-material-qualification',
    'cap-seam-vs-folded-standing-seam-roof-production',
    'roof-panel-high-strength-thin-vs-thicker-ductile-steel',
    'roof-panel-supply-epd-backed-projects-vs-commodity-orders',
    'roof-panel-profile-depth-vs-support-spacing-production',
    'roof-panel-production-scrap-loose-collection-vs-baler',
    'metal-roof-panel-fire-performance-product-supply-scope',
    'hail-resistant-metal-roof-panel-production-tested-assembly',
    'roof-panel-coil-consignment-vs-owned-stock',
    'metal-shingle-production-contract-stamping-vs-owned-press-line',
    'roof-panel-coil-upender-vs-specified-delivery-orientation',
    'roof-roll-forming-strip-accumulator-vs-coil-batch-stops',
    'roof-panel-packing-automatic-unitizing-vs-staffed-packing-station',
    'standing-seam-roof-clips-buy-approved-vs-in-house-stamping',
    'metal-roof-assembly-testing-own-facility-vs-independent-lab',
    'roof-panel-coil-store-automated-retrieval-vs-conventional-storage',
    'welded-stainless-roof-vs-mechanically-jointed-panel-production',
    'rooftop-plant-nonpenetrating-supports-vs-structural-support-package',
    'metal-roof-snow-retention-vs-designed-shedding-zone',
    'roof-panel-roll-tooling-in-house-manufacture-vs-commissioned-toolsets',
    'roof-panel-weathertightness-program-vs-separate-material-and-installation-cover',
    'roof-panel-project-mockup-vs-retained-first-bay',
    'roof-flashing-field-brake-vs-delivered-shop-formed-trim',
    'hydrostatic-vs-water-shedding-metal-roof-panel-production',
    'roof-panel-roll-tooling-recondition-vs-new-roll-set',
    'portable-roof-roll-former-fixed-drive-vs-modular-power-pack',
    'roof-panel-deliveries-returnable-racks-vs-one-way-packaging',
    'rolling-steel-door-curtain-production-vs-roof-panel-line',
    'portable-roof-roll-former-exclusive-coil-program-vs-independent-sourcing',
    'containerized-roof-panel-plant-vs-open-trailer-roll-former',
    'roof-flashing-cell-long-folder-vs-press-brake',
    'polycarbonate-roof-sheet-extrusion-vs-metal-roll-forming',
    'roof-panel-post-form-powder-coating-vs-prepainted-coil',
    'concrete-roof-tile-plant-vs-metal-roof-panel-business',
    'steel-framing-roll-former-vs-roof-panel-production-line',
    'perforated-acoustic-roof-liner-vs-weather-sheet-production',
    'roof-panel-embossed-coil-supply-vs-own-embossing-line',
    'roof-panel-site-production-temporary-workshop-vs-open-yard',
    'roof-panel-protective-film-buy-laminated-coil-vs-applicator',
    'cut-to-length-flat-sheet-business-vs-roof-panel-roll-forming',
    'naturally-curved-vs-mechanically-curved-roof-panel-production',
    'integrated-roof-panel-forming-curving-vs-separate-machines',
    'insulated-roof-panel-production-continuous-line-vs-discontinuous-press',
    'purlin-line-vs-roof-panel-roll-forming-investment',
    'snap-lock-vs-mechanically-seamed-roof-panel-production',
    'standing-seam-panel-brake-folding-vs-roll-forming-line',
    'fixed-width-vs-adjustable-width-standing-seam-roll-former',
    'roof-panel-former-driven-tooling-vs-separate-drive-rollers',
    'roof-panel-roll-former-cassette-tooling-vs-conventional-roll-changes',
    'gutter-production-vs-roof-panel-roll-forming-business',
    'standing-seam-inline-sealant-vs-separate-application-process',
    'standing-seam-production-open-framing-vs-deck-supported-roofs',
    'new-roof-panel-profile-pilot-production-vs-full-line-investment',
    'roof-panel-production-turnkey-cell-vs-owner-integrated-equipment',
    'relocate-roof-panel-forming-line-vs-buy-new-for-new-workshop',
    'roof-panel-roll-forming-operator-assisted-vs-automated-cell',
    'roof-panel-factory-lease-existing-workshop-vs-purpose-built-plant',
    'rooflight-compatible-roof-panel-roll-forming-package',
    'roof-panel-sheet-only-vs-complete-accessory-supply',
    'used-roof-panel-roll-former-vs-new-line',
    'standing-seam-roof-system-approval-before-roll-former-purchase',
    'roof-panel-roll-former-stop-to-cut-vs-flying-cut',
    'roof-panel-oil-canning-roll-former-purchase',
    'tile-effect-metal-roof-panel-production-equipment',
    'discontinued-roof-panel-profile-replacement-tooling',
    'solar-ready-standing-seam-panel-tooling-selection',
    'roof-panel-roll-forming-digital-job-transfer',
    'roof-panel-roll-forming-short-order-scheduling',
    'standing-seam-roof-seaming-tools-vs-specialist-crew',
    'roof-panel-roll-former-steel-vs-aluminium-production',
    'roof-panel-roll-forming-second-shift-vs-second-line',
    'roof-panel-roll-forming-batch-inspection-vs-inline-measurement',
    'tapered-standing-seam-roll-former-vs-specialist-panels',
    'roof-panel-roll-forming-pre-cut-vs-post-cut-line',
    'roof-panel-roll-forming-inline-punching-vs-secondary-fabrication',
    'roof-panel-curving-machine-vs-specialist-panel-supply',
    'roof-panel-factory-buy-prepainted-coil-vs-coating-line',
    'roof-panel-roll-forming-line-flashing-trim-production',
    'roof-panel-roll-forming-production-bottleneck-planning',
    'multi-profile-roof-panel-roll-former-vs-dedicated-lines',
    'roof-panel-roll-forming-material-yield-cost',
    'roll-forming-line-specification-long-span-roof-panels',
    'roof-panel-profile-material-tooling-data',
    'roll-forming-line-electrical-control-interfaces',
    'lifted-roll-forming-line-mounting-interface-review',
    'existing-roof-panel-former-lift-retrofit-purchase',
    'roll-forming-line-fat-sat-acceptance-checklist',
    'roll-forming-lift-supplier-demonstration-request',
    'roll-forming-lift-panel-output-direction',
    'roll-forming-lift-operator-view-requirements',
    'roll-forming-lift-coated-coil-surface-evidence',
    'roll-forming-lift-standing-seam-profile-inputs',
    'roll-forming-lift-trapezoidal-profile-width',
    'roll-forming-lift-standard-versus-custom-tooling',
    'roll-forming-lift-material-strength-identification',
    'roll-forming-lift-cut-length-measurement-basis',
    'roll-forming-lift-tooling-ownership-custody',
    'roll-forming-lift-profile-tolerance-documents',
    'roll-forming-lift-protective-film-interface',
    'roll-forming-lift-variable-panel-length-schedule',
    'roll-forming-lift-nominated-former-tender',
    'roll-forming-lift-site-power-enquiry',
    'roll-forming-lift-generator-package-boundary',
    'roll-forming-lift-site-cable-supply-scope',
    'roll-forming-lift-separate-former-power',
    'roll-forming-lift-supply-frequency-mismatch',
    'roll-forming-lift-local-versus-remote-controls',
    'roll-forming-lift-former-emergency-stop-boundary',
    'roll-forming-lift-cutting-signal-interface',
    'roll-forming-lift-hydraulic-power-package',
    'roll-forming-lift-control-cabinet-site-conditions',
  ] },
  { name: 'Coil and roof-panel routes', slugs: [
    'site-formed-metal-roof-same-coil-lot-vs-zoned-finish-transition',
    'roof-panel-coil-tail-last-piece-control-vs-measured-crop',
    'roof-panel-traceability-direct-print-vs-individual-labels',
    'roof-panel-coil-storage-conditioned-store-vs-smaller-releases',
    'prepainted-roof-panel-coil-when-to-require-line-trial',
    'roof-panel-delivery-own-fleet-vs-specialist-haulage',
    'standing-seam-panel-completion-mains-vs-drill-driven-seamers',
    'roof-panel-roll-forming-line-magnetic-vs-roller-drop-stacking',
    'standing-seam-roof-removal-recovery-disassembly-vs-scrap',
    'industrial-roof-daylight-smoke-vents-combined-vs-separate',
    'metal-roof-snow-retention-continuous-barrier-vs-individual-pads',
    'roof-panel-coil-store-overhead-crane-vs-forklift-handling',
    'roof-panel-line-powered-decoiler-vs-pull-through-feed',
    'roof-panel-roll-forming-conditioned-coil-vs-entry-leveler',
    'logistics-park-roof-panels-central-project-yard-vs-roving-forming-lift',
    'mobile-roof-panel-production-job-sized-coils-vs-recoiling-line',
    'roof-panel-roll-forming-local-vs-imported-coil-supply',
    'roof-panel-roll-forming-single-decoiler-vs-coil-change-system',
    'roof-panel-roll-forming-runout-table-vs-automatic-stacker',
    'full-length-roof-panels-vs-designed-end-laps-forming-package',
    'roof-panel-roll-forming-buy-slit-coil-vs-slitting-line',
    'roof-panel-roll-forming-coil-vs-finished-panel-inventory',
    'coil-handling-roll-forming-line-feeding-plan',
    'roof-level-roll-forming-lift-coil-loading-plan',
    'roll-forming-lift-coil-handling-option-vs-separate-equipment',
    'elevated-roll-forming-roof-panel-handover-zones',
    'roll-forming-lift-parapet-panel-clearance',
    'roll-forming-lift-coil-feed-handedness',
    'roll-forming-lift-coil-change-supply-boundary',
    'roll-forming-lift-panel-bundle-staging-scope',
  ] },
  { name: 'Truck integration and transport boundaries', slugs: [
    'gb-truck-mounted-roll-forming-lift-iva-vs-multistage-type-approval',
    'truck-mounted-roll-forming-lift-pto-vs-independent-hydraulic-power',
    'mobile-roof-panel-roll-former-trailer-vs-demountable-base',
    'truck-mounted-roll-forming-lift-road-vs-all-wheel-drive-chassis',
    'ceiling-platform-transport-rear-ramps-vs-front-loading-lowbed',
    'truck-mounted-roll-forming-chassis-interface-review',
    'truck-mounted-roll-forming-payload-allocation-review',
    'roll-forming-lift-capacity-load-scope-questions',
    'truck-mounted-lift-destination-chassis-sourcing',
    'truck-mounted-forming-lift-road-transport-documents',
    'crawler-roll-forming-lift-carrier-supply-scope',
    'truck-mounted-forming-lift-jobsite-setup-review',
  ] },
  { name: 'Shipping, documents and equipment handover', slugs: [
    'roll-forming-lift-original-bill-of-lading-vs-sea-waybill',
    'crawler-ceiling-platform-open-vs-covered-low-loader',
    'roll-forming-lift-integrated-factory-acceptance-vs-separate-tests',
    'us-roll-forming-lift-import-post-import-assembly-valuation',
    'retired-roof-forming-lift-auction-vs-negotiated-sale',
    'eu-forming-machinery-purchase-january-2027-transition',
    'us-forming-lift-import-diesel-engine-vs-engine-free-package',
    'forming-equipment-distributor-private-brand-vs-maker-brand',
    'roll-forming-lift-advance-payment-guarantee-vs-escrow',
    'containerized-forming-equipment-shipper-owned-vs-carrier-container',
    'forming-lift-fleet-import-one-shipment-vs-staged-complete-units',
    'roro-vs-lolo-shipping-large-work-platforms',
    'roll-forming-equipment-letter-of-credit-vs-documentary-collection',
    'roll-forming-lift-import-fca-vs-fob-delivery-point',
    'packed-roll-forming-machine-lcl-vs-dedicated-container',
    'roll-forming-equipment-export-wood-vs-steel-packing',
    'roll-forming-machine-shipping-vci-vs-desiccant-barrier',
    'roll-forming-lift-cargo-insurance-vs-carrier-liability',
    'roll-forming-equipment-spares-air-freight-vs-ocean-replenishment',
    'roll-forming-equipment-us-port-clearance-vs-inland-in-bond',
    'roll-forming-lift-direct-ocean-service-vs-transshipment',
    'roll-forming-machine-container-live-unload-vs-drop-delivery',
    'roll-forming-lift-regional-depot-vs-central-dispatch',
    'roll-forming-lift-temporary-export-vs-destination-fleet',
    'ceiling-platform-direct-import-vs-local-equipment-supplier',
    'roll-forming-lift-container-vs-out-of-gauge-shipping',
    'crawler-roll-forming-lift-own-transporter-vs-hired-haulage',
    '40hq-shipping-truck-mounted-roll-forming-lift',
    'large-crawler-platform-transport-data-package',
    'roll-forming-lift-destination-receipt-plan',
    'used-roll-forming-lift-purchase-records',
    'roll-forming-lift-procurement-delivery-dependencies',
    'roll-forming-lift-technical-document-package',
    'roll-forming-lift-price-quotation-cost-scope',
    'lift-roll-forming-system-commissioning-plan',
    'roll-forming-lift-configuration-change-control',
    'roll-forming-lift-control-language-request',
    'roll-forming-lift-order-before-former-selection',
  ] },
  { name: 'Choosing a ceiling-access method', slugs: [
    'battery-ceiling-platform-swappable-power-pack-vs-onboard-charging',
    'ceiling-platform-deck-outlet-vs-cordless-tools',
    'mewp-fleet-exact-machine-vs-approved-substitute',
    'ceiling-work-platform-fixed-vs-folding-guardrails',
    'work-platform-entry-gated-opening-vs-sliding-midrail',
    'high-bay-service-access-vertical-mast-lift-vs-crawler-platform',
    'high-wall-service-towable-boom-vs-crawler-platform',
    'overhead-water-leak-detection-spot-probes-vs-sensing-cable',
    'high-level-window-retrofit-secondary-glazing-vs-replacement',
    'high-bay-smoke-reservoir-fixed-baffles-vs-retractable-curtains',
    'elevated-conveyor-barcode-top-reader-vs-multisided-tunnel',
    'warehouse-fixed-multiview-cameras-vs-ptz-access',
    'factory-overhead-cord-reels-vs-fixed-drop-outlets',
    'bridge-crane-wired-pendant-vs-radio-control-retrofit-access',
    'stage-fly-system-manual-counterweight-vs-motorized-line-sets',
    'warehouse-led-trunking-vs-individual-high-bay-access',
    'tall-interior-wall-graphics-adhesive-film-vs-rigid-panels',
    'high-wall-jet-nozzles-vs-ceiling-diffusers-hall-access',
    'industrial-door-retrofit-sectional-vs-rolling-steel-crane-clearance',
    'chilled-water-pipe-preinsulated-plastic-vs-insulated-steel-access',
    'arena-scoreboard-centerhung-vs-wall-mounted-personnel-access',
    'operable-wall-access-vertical-folding-vs-horizontal-stacking',
    'wall-panel-access-fork-carried-vs-crane-suspended-vacuum-handling',
    'ceiling-installation-platform-pipe-racks-vs-separate-material-lift',
    'high-wall-painting-robot-vs-crewed-platform-access',
    'battery-electric-ceiling-platform-lithium-ion-vs-lead-acid',
    'large-deck-ceiling-platform-single-type-vs-mixed-fleet',
    'aircraft-maintenance-docking-vs-mobile-access-platform',
    'integrated-telehandler-work-platform-vs-dedicated-mewp',
    'external-vs-internal-solar-shading-facade-maintenance-access',
    'etfe-cushions-vs-single-layer-foil-facade-access',
    'articulating-vs-telescopic-boom-lifts-wall-access',
    'rail-depot-track-mounted-vs-floor-based-work-platform',
    'atrium-platform-crane-in-vs-compact-doorway-access',
    'inside-vs-outside-glazed-curtain-wall-replacement-access',
    'asbestos-ceiling-refurbishment-managed-retention-vs-specialist-removal',
    'raised-access-floor-vs-overhead-services-platform-package',
    'factory-bay-overhead-crane-vs-freestanding-workstation-cranes',
    'ceiling-platform-temporary-floor-propping-vs-alternative-access',
    'occupied-ceiling-refit-protection-deck-vs-vacating-work-area',
    'overhead-telescopic-platform-vs-floor-based-large-deck',
    'rough-terrain-scissor-vs-crawler-large-deck-platform',
    'platform-rental-fleet-cross-hire-vs-new-equipment-purchase',
    'under-bridge-inspection-truck-vs-ground-based-work-platform',
    'high-rack-order-picker-vs-ceiling-maintenance-platform',
    'workpiece-positioner-vs-mobile-platform-fabrication-access',
    'construction-hoist-vs-ceiling-work-platform-purchase',
    'ceiling-platform-elevated-travel-vs-repositioning',
    'hazardous-area-ceiling-platform-vs-alternative-work-package',
    'ceiling-platform-consolidated-rental-vs-trade-hire',
    'natural-roof-smoke-vents-vs-mechanical-extraction-access',
    'freestanding-inplant-room-vs-full-height-partition-access',
    'radiant-tube-vs-warm-air-heaters-platform-installation',
    'warehouse-beam-vs-aspirating-smoke-detection-access',
    'overhead-crane-on-site-repair-vs-workshop-overhaul-access',
    'overhead-vs-floor-conveyor-installation-access',
    'industrial-facade-bmu-vs-ground-platform-maintenance',
    'fabric-hangar-door-vs-horizontal-sliding-door-access',
    'hvls-vs-distributed-industrial-fans-installation-access',
    'fire-curtain-vs-compartment-wall-access-package',
    'high-bay-light-lowering-system-vs-platform-maintenance',
    'acoustic-spray-vs-suspended-ceiling-installation-access',
    'walkable-cleanroom-ceiling-vs-access-from-below',
    'ceiling-drilling-robot-vs-complete-platform-access-package',
    'fabric-vs-metal-ductwork-personnel-access-package',
    'unitized-vs-stick-curtain-wall-personnel-access-package',
    'plasterboard-vs-demountable-metal-ceiling-access-package',
    'stretched-fabric-vs-rigid-panel-ceiling-platform-package',
    'radiant-heated-chilled-ceiling-vs-passive-ceiling-access',
    'gym-divider-curtain-vs-fixed-partition-installation-access',
    'acoustic-wall-retrofit-direct-panels-vs-framed-lining',
    'insulated-wall-panel-vs-rainscreen-facade-access-package',
    'industrial-ceiling-cleaning-ground-reach-vs-work-platform',
    'warehouse-bird-exclusion-netting-vs-rigid-lining-access',
    'external-wall-insulation-render-vs-rainscreen-access-package',
    'suspended-acoustic-ceiling-tiles-vs-open-baffle-platform-package',
    'roof-insulation-retrofit-access-from-above-vs-ceiling-platform',
    'steel-roof-fire-protection-board-vs-spray-access-package',
    'large-deck-ceiling-platform-vs-rope-access-contractor',
    'ceiling-platform-vs-suspended-access-deck',
    'ceiling-contractor-labour-only-vs-supply-and-install-platform-purchase',
    'large-deck-crawler-platform-vs-mast-climbing-work-platform',
    'crawler-under-ceiling-platform-buyers-guide',
    'crawler-ceiling-platform-rental-enquiry-scope',
    'crawler-ceiling-wall-panel-platform-project-data',
    'large-deck-crawler-platform-vs-basket-lift',
    'crawler-platform-vs-spider-lift-vs-scaffolding',
    'truck-vs-crawler-ceiling-work-platform-purchase',
    'pick-and-carry-vs-spider-lift',
    'ceiling-platform-equipment-versus-access-service',
  ] },
  { name: 'Indoor routes, floors and work areas', slugs: [
    'crawler-ceiling-platform-fixed-width-vs-adjustable-track-base',
    'crawler-ceiling-platform-fixed-vs-variable-outrigger-footprint',
    'crawler-ceiling-platform-non-marking-vs-standard-tracks',
    'ceiling-platform-approved-tool-tray-vs-ground-tool-staging',
    'ceiling-platform-preorder-site-fit-trial-vs-drawing-review',
    'sloping-site-platform-access-self-levelling-vs-level-stations',
    'data-centre-aisle-containment-rack-supported-vs-freestanding',
    'facade-platform-access-temporary-trackway-vs-permanent-road',
    'overhead-busbar-vs-cable-tray-installation-access-package',
    'wall-cladding-platform-and-vacuum-lifter-package',
    'ceiling-platform-ground-preassembly-vs-overhead-assembly',
    'multi-storey-building-ceiling-platform-access-packages',
    'indoor-aerial-platform-ground-pressure-guide',
    'large-crawler-work-platform-building-entry-survey',
    'large-deck-crawler-platform-work-zone-layout',
    'ceiling-platform-material-replenishment-supply',
    'large-deck-platform-wall-panel-access-planning',
    'ceiling-platform-overhead-clearance-survey',
    'aerial-platform-worker-tool-material-load-planning',
    'ceiling-work-platform-deck-extension-option',
    'ceiling-platform-beam-depth-workface',
    'ceiling-platform-sloping-workface-brief',
    'ceiling-platform-interrupted-beam-grid',
    'ceiling-platform-wall-to-roof-junction',
    'ceiling-platform-service-pipe-obstructions',
    'wall-panel-platform-panel-orientation-inputs',
    'ceiling-platform-long-panels-versus-small-units',
    'ceiling-platform-ductwork-access-positions',
  ] },
  { name: 'Controls, maintenance and handover responsibilities', slugs: [
    'roof-panel-roll-former-sealed-vs-relubricatable-stand-bearings',
    'forming-lift-hydraulic-hose-oem-spare-vs-local-assembly',
    'crawler-platform-track-pad-kit-vs-complete-track-assembly',
    'roof-forming-lift-ground-service-vs-separate-maintenance-access',
    'mewp-fault-diagnostics-connected-portal-vs-offline-service-records',
    'mewp-secondary-guarding-protective-frame-vs-pressure-sensing-device',
    'indoor-personnel-lift-electric-actuation-vs-hydraulic-lift',
    'roof-panel-roll-forming-controls-supplier-managed-vs-owner-maintainable',
    'roll-forming-lift-temporary-mains-vs-generator-supply',
    'ceiling-platform-oem-guarding-retrofit-vs-equipped-new-machine',
    'forming-lift-hydraulic-tube-routes-vs-hose-dominant-layout',
    'roll-forming-lift-constant-speed-vs-variable-speed-hydraulic-power',
    'forming-lift-hydraulic-mineral-vs-biodegradable-fluid-configuration',
    'forming-lift-hydraulic-pump-new-vs-oem-reman-exchange',
    'large-deck-platform-extended-warranty-vs-funded-repair-risk',
    'hydraulic-forming-lift-fleet-offline-filtration-vs-oil-replacement',
    'cast-in-channels-vs-post-installed-overhead-service-supports',
    'concrete-soffit-patch-repair-vs-cathodic-protection-access',
    'access-platform-fleet-telematics-vs-dispatch-records',
    'work-platform-field-repair-vs-workshop-return',
    'mewp-training-centre-investment-vs-external-course-places',
    'removable-valve-insulation-vs-fixed-cladding-high-level-access',
    'used-vs-new-large-deck-ceiling-platform-purchase',
    'high-bay-lighting-retrofit-vs-complete-lighting-renewal-access',
    'industrial-door-operator-retrofit-vs-complete-door-replacement-access',
    'large-led-video-wall-service-vs-complete-display-replacement-access',
    'first-roof-panel-line-experienced-crew-vs-new-team',
    'roof-panel-roll-former-controls-retrofit-vs-new-line',
    'roll-forming-lift-critical-spares-stock-decision',
    'industrial-ceiling-camera-survey-vs-platform-inspection',
    'ceiling-platform-in-house-maintenance-vs-service-contractor',
    'repair-or-replace-roof-panel-roll-forming-lift',
    'dual-power-crawler-platform-selection',
    'remote-control-aerial-platform-safety-planning',
    'aerial-platform-emergency-lowering-rescue-plan',
    'aerial-platform-familiarization-handover',
    'crawler-platform-maintenance-spares-handover',
    'roll-forming-lift-maintenance-spares-supply',
    'ceiling-platform-purchase-service-support-package',
    'crawler-ceiling-platform-site-acceptance-records',
    'ceiling-work-technology-trends',
    'ceiling-maintenance-safety-checklist',
    'ceiling-platform-refurbishment-vs-new-installation',
    'ceiling-platform-lighting-workface-access',
    'ceiling-platform-noise-evidence-enquiry',
    'ceiling-platform-training-service-purchase',
    'roll-forming-lift-radio-control-market-enquiry',
    'roll-forming-lift-remote-support-access-scope',
    'ceiling-platform-dual-power-task-boundary',
    'ceiling-platform-charging-and-parking-brief',
    'ceiling-platform-independent-inspection-purchase',
    'ceiling-platform-indoor-emissions-enquiry',
    'ceiling-platform-control-view-between-workfaces',
  ] },
  { name: 'Planning access around building use', slugs: [
    'ducted-dehumidification-condensation-vs-desiccant-ceiling-access',
    'sprinkler-wet-pipe-vs-preaction-ceiling-platform-package',
    'ceiling-cleaning-platform-dry-ice-vs-wet-wash-package',
    'ceiling-coating-platform-airless-spray-vs-roller-toolchain',
    'high-wall-platform-access-masonry-vs-metal-stud-partitions',
    'new-steel-offsite-intumescent-vs-site-coating-platform-access',
    'overhead-fall-protection-rail-vs-cable-installation-platform-access',
    'high-bay-emergency-lighting-central-battery-vs-self-contained',
    'high-bay-lighting-controls-wired-dali-vs-wireless',
    'overhead-steel-recoat-dry-blasting-vs-waterjetting',
    'industrial-hall-central-ahu-vs-decentralized-ventilation-access',
    'industrial-entry-air-curtain-vs-entrance-vestibule',
    'high-bay-public-address-distributed-speakers-vs-suspended-array',
    'compressed-air-aluminium-modular-vs-steel-header-installation',
    'preinsulated-duct-panels-vs-metal-duct-site-insulation',
    'high-speed-industrial-door-fabric-vs-rigid-rolling-installation',
    'industrial-wall-louvres-stationary-vs-operable-installation',
    'overhead-duct-cleaning-access-doors-vs-section-removal',
    'fire-rated-duct-protection-wrap-vs-board-enclosure',
    'warehouse-wifi-directional-vs-omnidirectional-high-bay-access',
    'high-wall-daylighting-diffuse-panels-vs-transparent-glazing',
    'industrial-humidification-direct-room-nozzles-vs-duct-steam',
    'industrial-wall-movement-joints-sealant-vs-cover-system',
    'large-hall-projection-vs-led-display-installation-access',
    'overhead-cable-installation-manual-vs-powered-pulling-package',
    'precast-wall-connections-bolted-vs-site-welded-access-package',
    'overhead-pipe-expansion-loops-vs-bellows-platform-access',
    'mep-supports-modular-channel-vs-welded-steel-platform-access',
    'compressed-air-ring-main-vs-branch-layout-platform-installation',
    'high-level-cable-penetrations-modular-transits-vs-sealant',
    'indoor-drone-inspection-own-team-vs-contracted-surveys',
    'industrial-crane-electrification-festoon-vs-conductor-bar-access',
    'grooved-vs-welded-overhead-pipework-platform-installation',
    'overhead-cable-support-ladder-vs-wire-basket-installation-access',
    'industrial-noise-control-machine-enclosure-vs-room-treatment-access',
    'siphonic-vs-gravity-roof-drainage-installation-access',
    'welding-fume-extraction-central-system-vs-mobile-units',
    'event-lighting-truss-ground-supported-vs-flown-access',
    'temporary-hall-lighting-mobile-towers-vs-suspended-luminaires',
    'portable-vs-ceiling-suspended-basketball-backstop-access',
    'solar-array-roof-renewal-forming-package-vs-local-panel-repairs',
    'roof-panel-forming-before-vs-after-factory-floor-slab',
    'factory-reroof-single-shutdown-vs-phased-forming-campaign',
    'swimming-pool-ceiling-refurbishment-floor-release-vs-specialist-access',
    'auditorium-ceiling-refit-seat-removal-vs-retained-seating',
    'sports-hall-impact-ceiling-repair-vs-system-replacement',
    'industrial-wall-recladding-zoned-vs-whole-elevation-renewal',
    'sprinkler-retrofit-vs-network-replacement-access-package',
    'overhead-steel-coating-spot-repair-vs-full-recoat-access',
    'food-factory-wall-refurbishment-hygienic-lining-vs-refinish',
    'suspended-ceiling-grid-reuse-vs-complete-replacement-platform-scope',
    'ceiling-platform-snagging-retain-vs-remobilize',
    'ceiling-platform-floor-coating-work-sequence',
    'ceiling-platform-strip-out-and-reinstallation-package',
    'cleanroom-ceiling-platform-before-vs-after-clean-handover',
    'ceiling-platform-continuous-shutdown-vs-short-outages',
    'roof-forming-lift-before-vs-after-wall-enclosure',
    'cold-store-ceiling-platform-before-cooldown-vs-operating-store',
    'metal-roof-overcladding-vs-tear-off-forming-lift-package',
    'warehouse-ceiling-platform-before-racking-installation',
    'factory-ceiling-maintenance-permanent-access-vs-mobile-platform',
    'ceiling-platform-fixed-price-installation-vs-daywork',
    'occupied-factory-reroofing-roll-forming-lift-selection',
    'aircraft-hangar-ceiling-installation-platform-selection',
    'shared-ceiling-platform-multitrade-fitout-sequence',
    'airport-terminal-maintenance-access-planning',
    'airport-terminal-ceiling-access-route-survey-guide',
    'stadium-ceiling-access-platform-planning',
    'warehouse-ceiling-access-platform-planning',
    'ceiling-platform-occupied-building-work-hours',
  ] },
] as const;

export const STARTER_GUIDES = [
  'roof-level-roll-forming-long-panels',
  'truck-mounted-roll-forming-chassis-interface-review',
  'crawler-under-ceiling-platform-buyers-guide',
  'roll-forming-line-specification-long-span-roof-panels',
] as const;

const PRODUCT_GUIDES: Record<string, readonly string[]> = {
  'crawler-roll-forming-lifts': [
    'arc-t25hq-vs-arc-c25-25m-roll-forming-lift-comparison',
    'high-reach-31m-32m-roll-forming-lift-arc-t31-vs-arc-c32',
    'auxiliary-5t-coil-crane-on-crawler-roll-forming-lift-guide',
    'crawler-roll-forming-lift-narrow-2280mm-container-export-spec',
    'hydraulic-outrigger-ground-bearing-checklist-roll-forming-lifts',
    'crawler-vs-truck-mounted-roll-forming-system',
  ],
  'truck-mounted-roll-forming-lifts': [
    'how-to-export-25m-roll-forming-lift-40hq-container-local-truck',
    'arc-t25hq-vs-arc-c25-25m-roll-forming-lift-comparison',
    'arc-t18-vs-arc-c17-18m-peb-warehouse-roll-forming-lift',
    'australia-nz-local-truck-chassis-roll-forming-lift-export-guide',
    'truck-mounted-roll-forming-chassis-interface-review',
    '40hq-shipping-truck-mounted-roll-forming-lift',
  ],
  'crawler-ceiling-platforms': [
    'arc-f-series-12x8m-crawler-ceiling-platform-selection-guide',
    'reverse-ceiling-platform-vs-scaffolding-stadium-airport-roi',
    'cold-storage-warehouse-roof-and-ceiling-platform-package',
    'aircraft-hangar-30m-35m-roof-forming-and-ceiling-access',
    'ceiling-platform-overhead-clearance-survey',
    'warehouse-ceiling-access-platform-planning',
  ],
  'roll-forming-machines': [
    'standing-seam-760-820-470-roof-panel-elevated-forming-guide',
    'bundled-arc-rf8-roll-forming-line-vs-existing-former-mounting',
    'standing-seam-roof-panel-roll-former-lift-sizing-8t-vs-15t',
    'industrial-voltage-380v-415v-440v-480v-roll-forming-lift-power',
    'roll-forming-line-specification-long-span-roof-panels',
  ],
};

function cleanId(id: string): string {
  return id.replace(/\.md$/, '');
}

const KEY_TOKENS = [
  '40hq', 'crawler', 'truck', '8x4', 'ceiling', '12x8m', '96m2', 'standing-seam',
  '760', '820', '470', '840', '900', 'rf8', '25m', '31m', '32m', '18m', '12m', '35m', '15t', '8t',
  'c17', 'c21', 'c25', 'c28', 'c32', 't12', 't18', 't25', 't25hq', 't31', 'f20', 'f25', 'f31', 'f35',
  'crane', 'outrigger', 'voltage', '380v', '400v', '415v', '440v', '480v', 'airport', 'hangar',
  'stadium', 'warehouse', 'cold-storage', 'container', 'spider', 'mast', 'suspended',
  'usa', 'canada', 'uk', 'ireland', 'europe', 'euro6', 'india', 'brazil', 'argentina', 'mexico',
  'australia', 'philippines', 'indonesia', 'vietnam', 'singapore', 'malaysia', 'africa', 'cis',
  'middle-east', 'gcc', 'south-africa', 'ghana', 'nigeria', 'mining', 'plc', 'wireless', 'encoder', 'cut-to-length',
  'slewing', 'spreader', 'huntsman', '42crmo', 'k3v63', 'sunny', 'low-bed', 'gradeability',
  'flat-rack', 'roro', 'packing-list', 'rfq', 'epc', 'load-chart', 'rental', 'cross-hire',
  'distributor', 'dealer', 'roi', 'payback', 'solar', 'al-mn', 'ppgi', 'pvdf', 'asrs',
  'gigafactory', 'shipyard', 'turbine', 'fertilizer', 'undercarriage', 'decoiler', 'export', 'import', 'freight',
];

export function getGuideLinks(slugs: readonly string[], posts: readonly GuidePost[]): GuideLink[] {
  return [...new Set(slugs)].flatMap(slug => {
    const post = posts.find(candidate => cleanId(candidate.id) === slug && !candidate.data.draft);
    return post ? [{ href: `/blog/${cleanId(post.id)}/`, title: post.data.title, description: post.data.description }] : [];
  });
}

export function getGuideTopic(slug: string) {
  const clean = cleanId(slug);
  return GUIDE_TOPICS.find(topic => (topic.slugs as readonly string[]).includes(clean));
}

export function getRelatedGuides(slug: string, posts: readonly GuidePost[], limit = 6): GuideLink[] {
  const clean = cleanId(slug);
  const topicSlugs = (getGuideTopic(clean)?.slugs ?? []).filter(id => id !== clean);
  const topicLinks = getGuideLinks(topicSlugs, posts);

  const current = posts.find(p => cleanId(p.id) === clean);
  const curTags = new Set((current?.data.tags ?? []).map(t => t.toLowerCase()));
  const curText = `${clean} ${current?.data.title ?? ''}`.toLowerCase();
  const curTokens = KEY_TOKENS.filter(tok => curText.includes(tok));

  const scored = posts
    .filter(p => !p.data.draft && cleanId(p.id) !== clean)
    .map(p => {
      const pid = cleanId(p.id);
      let score = 0;
      for (const t of p.data.tags ?? []) {
        if (curTags.has(t.toLowerCase())) score += 4;
      }
      const pText = `${pid} ${p.data.title}`.toLowerCase();
      for (const tok of curTokens) {
        if (pText.includes(tok)) score += 2;
      }
      if (p.data.author === 'ARCLIFT Engineering Team') score += 3;
      const ts = p.data.updated?.getTime() ?? p.data.date?.getTime() ?? 0;
      return { post: p, pid, score, ts };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || b.ts - a.ts);

  const seen = new Set(topicLinks.slice(0, 3).map(l => l.href));
  const combined: GuideLink[] = [...topicLinks.slice(0, 3)];
  for (const item of scored) {
    const href = `/blog/${item.pid}/`;
    if (seen.has(href)) continue;
    seen.add(href);
    combined.push({ href, title: item.post.data.title, description: item.post.data.description });
    if (combined.length >= limit) break;
  }
  for (const extra of topicLinks.slice(3)) {
    if (combined.length >= limit) break;
    if (!seen.has(extra.href)) {
      seen.add(extra.href);
      combined.push(extra);
    }
  }
  return combined.slice(0, limit);
}

export function getProductGuides(familyId: string, posts: readonly GuidePost[]): GuideLink[] {
  return getGuideLinks(PRODUCT_GUIDES[familyId] ?? [], posts);
}

export function getModelAndFamilyGuides(
  model: string,
  familyId: string,
  posts: readonly GuidePost[],
  limit = 8,
): GuideLink[] {
  const indexable = posts.filter(p => !p.data.draft && !p.data.noindex);
  const modelLower = model.toLowerCase();
  const shortCode = modelLower.replace(/^arc-/, '');
  const shortRe = new RegExp(`(?:^|[^a-z0-9])${shortCode}(?:$|[^a-z0-9])`, 'i');

  const modelMatches = indexable
    .map(p => {
      const pid = cleanId(p.id);
      const tagsLower = (p.data.tags ?? []).map(t => t.toLowerCase());
      const hay = `${pid} ${p.data.title} ${p.data.description}`.toLowerCase();
      let score = 0;
      if (tagsLower.includes(modelLower)) score += 10;
      if (pid.includes(modelLower) || shortRe.test(pid)) score += 8;
      if (hay.includes(modelLower)) score += 6;
      const ts = p.data.updated?.getTime() ?? p.data.date?.getTime() ?? 0;
      return { post: p, pid, score, ts };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || b.ts - a.ts);

  const seen = new Set<string>();
  const combined: GuideLink[] = [];

  for (const item of modelMatches.slice(0, 5)) {
    const href = `/blog/${item.pid}/`;
    if (seen.has(href)) continue;
    seen.add(href);
    combined.push({ href, title: item.post.data.title, description: item.post.data.description });
  }

  for (const link of getGuideLinks(PRODUCT_GUIDES[familyId] ?? [], indexable)) {
    if (combined.length >= limit) break;
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    combined.push(link);
  }

  return combined.slice(0, limit);
}

const APPLICATION_BASE_SLUGS: Record<'warehouse' | 'airport' | 'stadium', readonly string[]> = {
  warehouse: [
    'warehouse-ceiling-access-platform-planning',
    'roof-level-roll-forming-long-panels',
    'crawler-vs-truck-mounted-roll-forming-system',
  ],
  airport: [
    'airport-terminal-maintenance-access-planning',
    'airport-terminal-ceiling-access-route-survey-guide',
    'crawler-under-ceiling-platform-buyers-guide',
  ],
  stadium: [
    'stadium-ceiling-access-platform-planning',
    'ceiling-platform-overhead-clearance-survey',
    'large-deck-crawler-platform-work-zone-layout',
  ],
};

const APPLICATION_MATCH_RE: Record<'warehouse' | 'airport' | 'stadium', RegExp> = {
  warehouse: /\b(warehouse|asrs|peb|cold-storage|logistics|gigafactory|industrial-park|40hq|roi|dealer|distributor|freight|rfq)\b/i,
  airport: /\b(airport|hangar|mro|aviation|concourse|al-mn|arc-f31|arc-f35|arc-c32|35m)\b/i,
  stadium: /\b(stadium|arena|convention|exhibition|shipyard|turbine|truss|96m2|12x8m|arc-f31|arc-f35)\b/i,
};

export function getApplicationGuides(
  appSlug: 'warehouse' | 'airport' | 'stadium',
  posts: readonly GuidePost[],
  limit = 8,
): GuideLink[] {
  const indexable = posts.filter(p => !p.data.draft && !p.data.noindex);
  const baseLinks = getGuideLinks(APPLICATION_BASE_SLUGS[appSlug] ?? [], indexable);
  const seen = new Set(baseLinks.map(l => l.href));
  const combined: GuideLink[] = [...baseLinks];
  const matcher = APPLICATION_MATCH_RE[appSlug];

  const dynamic = indexable
    .filter(p => {
      const pid = cleanId(p.id);
      if (seen.has(`/blog/${pid}/`)) return false;
      const hay = `${pid} ${p.data.title} ${(p.data.tags ?? []).join(' ')}`;
      return matcher.test(hay);
    })
    .sort((a, b) =>
      ((b.data.updated ?? b.data.date)?.getTime() ?? 0) - ((a.data.updated ?? a.data.date)?.getTime() ?? 0),
    );

  for (const p of dynamic) {
    if (combined.length >= limit) break;
    const href = `/blog/${cleanId(p.id)}/`;
    seen.add(href);
    combined.push({ href, title: p.data.title, description: p.data.description });
  }

  return combined.slice(0, limit);
}
