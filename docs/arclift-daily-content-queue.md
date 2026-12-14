# ARCLIFT Daily High-Value SEO & Buyer Guide Publishing Queue (5 Flagship Articles / Day)

## Strict Quality & Accuracy Rules (Mandatory for Every Run — Quality First, Never Rush)
1. **5 Flagship Articles / Day (Zero Compromise on Depth):** Pick the next **5** unchecked `- [ ]` topics in order (if fewer than 5 unchecked `- [ ]` items remain, first append 15 new high-intent non-duplicate PEB / roll-forming / 40HQ export / reverse-ceiling buyer topics to this queue before writing today's 5 articles). Every single article must reach **>= 1,400–2,000+ words** of rigorous, buyer-first engineering depth (automated gate blocks `< 1,350` words). Draft in two focused waves (Articles 1–3, then Articles 4–5) so Articles 4 and 5 never drop in depth or precision.
2. **Verified Factory Facts Only:** Every height, tonnage, dimension, power, cylinder OD, track width, and weight figure MUST match `D:\TradeSite\arclift-site-fix\src\lib\product-selection.ts` (never fabricate CE/ISO/UL/OSHA/TÜV certificates, client names, unverified generator kVA ratings, or unverified USD prices).
3. **Real Equipment Photos Only:** Use ONLY existing `.webp` files inside `D:\TradeSite\arclift-site-fix\public\images\equipment\` (1–2 distinct inline `.webp` photos per article, no repeated inline image within the same post).
4. **Astro Frontmatter Schema:** `title` (`30–90` chars, unique), `description` (`110–160` chars, unique), `date` (today's `YYYY-MM-DD`), `updated` (today's `YYYY-MM-DD`), `draft: false`, `noindex: false`, `tags`, `author: "ARCLIFT Engineering Team"`, `coverImage`, `coverAlt` (`≥ 25` chars), `coverCaption` (`≥ 25` chars).
5. **Conversion & GEO Structure:** `**Direct answer:**` opening executive summary, verified Markdown comparison/parameter table, 1–2 embedded real `.webp` equipment photos with italic captions, actionable buyer/engineering checklist (`≥ 5` `- [ ]` items), `≥ 3` FAQs (`## Frequently Asked Questions` + `### ...?`), internal links to `≥ 2` exact `/products/<slug>/` pages + `≥ 3` conversion hubs (`/tools/lift-selector/`, `/catalog/`, `/compare/`, `/cases/`, `/contact/?request=quote`), and direct WhatsApp `+86 15515922444`.
6. **No Duplicate Slugs:** Always verify none of today's 5 slugs already exist in `src/content/blog/` before writing.
7. **Mandatory 3-Stage Review Gate Before Push (NO EXCEPTIONS — ALL 5 ARTICLES MUST PASS):**
   - **Gate A (Automated 14-Point Quality Script):** Run `node.exe D:\TradeSite\arclift-site-fix\scripts\review-article-quality.mjs` across all 5 `.md` files — enforces `>= 1,350` words, direct-answer opening, verified spec table, real `.webp` images on disk, `>= 4` H2s, `>= 3` FAQs, `>= 5` checklist items, valid `/products/`, `/cases/`, and `/blog/` links on disk, `>= 3` conversion hubs, WhatsApp CTA, zero banned claims, and unique titles/descriptions. (`scripts/publish-articles.mjs` re-runs this gate and blocks push if any article fails.)
   - **Gate B (Parallel Independent Chief Editor Audit):** Launch **two parallel `research` subagents** (Auditor 1 auditing Articles 1–3; Auditor 2 auditing Articles 4–5) acting as skeptical overseas PEB contractors & chief editors to cross-check EVERY engineering figure line-by-line against `src/lib/product-selection.ts`. **Every single one of the 5 articles must score `>= 95/100`** — revise and re-verify any article scoring `< 95/100` before proceeding.
   - **Gate C (Full Site Build & SEO Audit):** Run `astro.mjs build` + `scripts/audit-build.mjs` (must pass with **0 errors**) before marking `[x]` and pushing via `node.exe D:\TradeSite\arclift-site-fix\scripts\publish-articles.mjs`.

---

## Publishing Ledger & Queue

### Completed Batches (Days 1–9 · 18 Articles Live)
- [x] **Day 1 (2026-12-06):** `arc-t25hq-vs-arc-c25-25m-roll-forming-lift-comparison` — ARC-T25HQ vs. ARC-C25: Choosing the Right 25m Roof-Panel Roll Forming Lift (Commit `60345409`)
- [x] **Day 1 (2026-12-06):** `standing-seam-roof-panel-roll-former-lift-sizing-8t-vs-15t` — Standing-Seam & PEB Roof Roll Former Lift Sizing: 8 t vs. 15 t Capacity Guide (Commit `60345409`)
- [x] **Day 2 (2026-12-06):** `arc-f-series-12x8m-crawler-ceiling-platform-selection-guide` — ARC-F20 / F25 / F31 / F35 12×8m Crawler Reverse Ceiling Platform Selection & Indoor Floor/Doorway Guide
- [x] **Day 2 (2026-12-06):** `how-to-export-25m-roll-forming-lift-40hq-container-local-truck` — Step-by-Step Guide: Importing a 25m Roll Forming Lift in 40HQ Containers for Local 8×4 Truck Mounting
- [x] **Day 3 (2026-12-07):** `arc-t18-vs-arc-c17-18m-peb-warehouse-roll-forming-lift` — ARC-T18 vs. ARC-C17: Best 17–18.5m Roof-Panel Roll Forming Lift for Standard PEB Warehouses
- [x] **Day 3 (2026-12-07):** `high-reach-31m-32m-roll-forming-lift-arc-t31-vs-arc-c32` — ARC-T31 vs. ARC-C32: 31–32m High-Reach Roll Forming Lifts for Mega-Logistics Hubs & Hangars
- [x] **Day 4 (2026-12-09):** `auxiliary-5t-coil-crane-on-crawler-roll-forming-lift-guide` — Why Adding a 5 t 360° Auxiliary Coil Crane Eliminates Jobsite Crane Wait Time on PEB Roofs
- [x] **Day 4 (2026-12-09):** `crawler-roll-forming-lift-narrow-2280mm-container-export-spec` — Narrow-Track 2.28m Crawler Roll Forming Lifts (ARC-C17 / ARC-C21): Container Shipping Specs & Limits
- [x] **Day 5 (2026-12-10):** `peb-roof-sheeting-equipment-middle-east-gcc-voltage-heat-guide` — Specifying High-Altitude Roll Forming Lifts for Middle East & GCC Projects (415V, Ambient Heat & 40HQ Freight)
- [x] **Day 5 (2026-12-10):** `southeast-asia-monsoon-peb-roofing-crawler-vs-truck-lift` — PEB Metal Roofing in Southeast Asia: Why 600mm Steel-Track Crawlers Outperform Trucks on Unpaved Rainy Sites
- [x] **Day 6 (2026-12-11):** `australia-nz-local-truck-chassis-roll-forming-lift-export-guide` — Importing Roll Forming Lifts into Australia & New Zealand: Local ADR Truck Mounting via ARC-T25HQ
- [x] **Day 6 (2026-12-11):** `bundled-arc-rf8-roll-forming-line-vs-existing-former-mounting` — Buying a Bundled ARC-RF8 Roll Former + Lift Platform vs. Mounting Your Existing Standing-Seam Machine
- [x] **Day 7 (2026-12-12):** `reverse-ceiling-platform-vs-scaffolding-stadium-airport-roi` — 12×8m (96 m²) Reverse Ceiling Work Platform vs. Tubular Scaffolding: Crew Speed & Safety Comparison
- [x] **Day 7 (2026-12-12):** `hydraulic-outrigger-ground-bearing-checklist-roll-forming-lifts` — Outrigger Ground Bearing & Pad Sizing Checklist for 20–43 t High-Altitude Roll Forming Lifts
- [x] **Day 8 (2026-12-13):** `cold-storage-warehouse-roof-and-ceiling-platform-package` — Cold-Storage & Logistics Warehouse Construction: Pairing Roof-Level Roll Forming with 12×8m Ceiling Platforms
- [x] **Day 8 (2026-12-13):** `aircraft-hangar-30m-35m-roof-forming-and-ceiling-access` — Aircraft Hangar Construction (28–35m): Matching ARC-C32 / ARC-T31 & ARC-F35 Ceiling Decks
- [x] **Day 9 (2026-12-14):** `standing-seam-760-820-470-roof-panel-elevated-forming-guide` — Forming 760, 820 & 470 Standing-Seam Panels at Eave Height: Preventing Oil-Canning & End-Lap Leaks
- [x] **Day 9 (2026-12-14):** `industrial-voltage-380v-415v-440v-480v-roll-forming-lift-power` — Specifying 380V / 415V / 440V / 480V Power & Generator Sizing for High-Altitude Roll Forming Lifts

---

### Upcoming 5-Articles/Day Flagship Schedule

#### Batch 10 — FAT Inspection, Long-Span Wind Safety, Heavy 15 t Lifts & Arena Decks (5 Articles)
- [ ] **Batch 10-1:** `how-to-inspect-high-altitude-roll-forming-lift-before-shipment` — Pre-Shipment Factory Inspection Checklist (FAT Video, Hydraulic Cylinders, Load Test & 40HQ Bracing)
- [ ] **Batch 10-2:** `long-span-100m-metal-roof-sheets-wind-safety-elevated-forming` — Producing 50–150m Continuous Roof Sheets at Height: Wind Speed Hold Points & Roof Crew Coordination
- [ ] **Batch 10-3:** `arc-c28-15t-heavy-duty-crawler-lift-twin-deck-roll-formers` — ARC-C28 (28m / 15 t): Heavy-Duty Crawler Lift Guide for Twin-Deck & Wide Standing-Seam Roll Formers
- [ ] **Batch 10-4:** `local-8x4-truck-chassis-wheelbase-axle-guide-for-arc-t18-t25` — Local 8×4 Truck Chassis Requirements for Mounting ARC-T18, ARC-T25 & ARC-T25HQ Upper Modules
- [ ] **Batch 10-5:** `stadium-arena-curved-steel-roof-ceiling-platform-planning` — Stadium & Arena High-Bay Steelwork: Using ARC-F31 / ARC-F35 (96 m² Deck) for Multi-Trade Ceiling Work

#### Batch 11 — Fleet Distribution, PLC Safety, Hydraulics Maintenance & 2026 Master Checklist (5 Articles)
- [ ] **Batch 11-1:** `distributor-dealer-guide-importing-arclift-roll-forming-lifts` — Equipment Distributor & Rental Fleet Guide: Stocking Modular High-Altitude Roll Forming Lifts
- [ ] **Batch 11-2:** `wireless-remote-plc-controls-hydraulic-safety-roll-forming-lifts` — PLC Controls, Wireless Remotes & Hydraulic Safety Locks on Modern High-Altitude Roll Forming Lifts
- [ ] **Batch 11-3:** `preventive-maintenance-42crmo-cylinders-huntsman-seals-guide` — Preventive Maintenance & Spare Parts Kit Guide for 42CrMo Cylinders & Huntsman Seals on Roll Forming Lifts
- [ ] **Batch 11-4:** `complete-2026-buyers-checklist-high-altitude-roll-forming-lifts` — The Complete 2026 Buyer's Checklist for High-Altitude Roof-Panel Roll Forming Lifts (12–35m)
- [ ] **Batch 11-5:** `arc-t12-compact-12m-truck-roll-forming-lift-urban-peb-guide` — ARC-T12 (12m Class / 8 t): Compact Truck-Mounted Roll Forming Lift Guide for Tight Urban Industrial Yards

#### Batch 12 — High-Intent Head-to-Head Model Comparisons (5 Articles)
- [ ] **Batch 12-1:** `arc-c21-vs-arc-c25-mid-rise-peb-crawler-roll-forming-lift` — ARC-C21 (20–23m) vs. ARC-C25 (25m): Choosing the Right Mid-Rise Crawler Roll Forming Lift
- [ ] **Batch 12-2:** `arc-t25-complete-truck-vs-arc-t25hq-40hq-modular-export` — ARC-T25 Complete Truck vs. ARC-T25HQ 40HQ Upper Module: Landed Cost, GVW & Registration Comparison
- [ ] **Batch 12-3:** `arc-c25-hd-15t-vs-arc-c28-15t-heavy-crawler-lift-comparison` — ARC-C25 Heavy-Duty (25m / 15 t) vs. ARC-C28 (28m / 15 t): Sizing Heavy Crawler Lifts for Wide Formers
- [ ] **Batch 12-4:** `arc-f20-vs-arc-f25-warehouse-reverse-ceiling-platform-guide` — ARC-F20 (21.7m) vs. ARC-F25 (26.7m): 12×8m Crawler Ceiling Platform Comparison for Logistics Halls
- [ ] **Batch 12-5:** `arc-f31-vs-arc-f35-ultra-high-ceiling-platform-slab-load-guide` — ARC-F31 (32.7m / 41.6 t) vs. ARC-F35 (36.7m / 53 t): Ultra-High Ceiling Platform & Floor Bearing Guide

#### Batch 13 — Regional Export, Chassis Compliance & Climate Playbooks (5 Articles)
- [ ] **Batch 13-1:** `latin-america-mexico-brazil-peb-roll-forming-lift-import-guide` — Importing High-Altitude Roll Forming Lifts to Mexico, Brazil & Latin America: 440V/480V 60Hz & 40HQ Freight
- [ ] **Batch 13-2:** `india-south-asia-peb-industrial-park-roll-forming-lift-guide` — High-Altitude Roll Forming Lifts for South Asia PEB Parks: 415V Power, Monsoon Yards & Local 8×4 Mounting
- [ ] **Batch 13-3:** `africa-mining-port-warehouse-crawler-roll-forming-lift-guide` — Specifying Crawler & 40HQ Truck Roll Forming Lifts for African Mining, Port & Industrial Projects
- [ ] **Batch 13-4:** `cis-central-asia-cold-climate-hydraulic-roll-forming-lift-spec` — Cold-Climate Hydraulic Oil, 380V 50Hz Power & Overland Transport Specs for Central Asia & CIS PEB Projects
- [ ] **Batch 13-5:** `european-eastern-europe-local-euro6-truck-mounting-arc-t25hq` — Mounting ARC-T18 & ARC-T25HQ Upper Lift Modules on Local Euro VI 8×4 Trucks & Semi-Trailers

#### Batch 14 — Roof Profile, Al-Mn Material, Coil Feeding & Tooling Integration (5 Articles)
- [ ] **Batch 14-1:** `al-mn-aluminum-standing-seam-roof-elevated-roll-forming-guide` — Elevated Roll Forming of 0.7–1.0mm Al-Mn Alloy Standing-Seam Roofs: Thermal Expansion & Roller Setup
- [ ] **Batch 14-2:** `840-900-trapezoidal-ribbed-roof-panel-elevated-forming-guide` — High-Speed Elevated Forming of 840 & 900 Trapezoidal Roof Sheets on PEB Factories (0.3–1.0mm PPGI/GI)
- [ ] **Batch 14-3:** `ground-decoiler-to-eave-strip-feeding-geometry-roll-forming-lift` — Ground-Decoiler to 25–32m Eave Strip Feeding: Entry Guides, Tension Control & Coil Staging Layout
- [ ] **Batch 14-4:** `hydraulic-post-cut-shear-plc-encoder-accuracy-elevated-formers` — Preventing Seam Distortion & Length Drift: Hydraulic Post-Cut Shears & PLC Encoders on ARC-RF8 Lifts
- [ ] **Batch 14-5:** `quick-change-subframe-swapping-two-roll-formers-one-arclift` — Running Two Roof Profiles on One ARCLIFT Platform: Quick-Change Sub-Frame & CG Alignment Guide

#### Batch 15 — Mega-Project Industry Vertical Playbooks (5 Articles)
- [ ] **Batch 15-1:** `asrs-automated-high-bay-warehouse-31m-roof-forming-lift-guide` — 28–32m AS/RS Automated High-Bay Warehouses: Roof-Level Roll Forming with ARC-T31 & ARC-C32
- [ ] **Batch 15-2:** `airport-concourse-terminal-long-span-roof-and-ceiling-platforms` — Airport Terminal & Concourse Construction: Pairing Long-Span Elevated Roof Forming with 96 m² Ceiling Decks
- [ ] **Batch 15-3:** `ev-battery-gigafactory-clean-industrial-hall-roof-ceiling-lifts` — EV, Battery & Semiconductor Megafactories: Fast-Track Roof Forming & Low-Emission 380V Ceiling Platforms
- [ ] **Batch 15-4:** `port-bulk-grain-fertilizer-shed-corrosion-roof-forming-lifts` — Port Bulk Storage & Fertilizer Sheds: Forming Continuous Corrosion-Free Metal Roofs Without End Laps
- [ ] **Batch 15-5:** `power-plant-turbine-hall-steel-mill-high-reach-roof-lifts` — Power Plant & Steel Mill High-Eave Cladding: Heavy-Duty 28–32m Crawler Roll Forming Lift Planning

#### Batch 16 — Ocean Freight Modes, Trailer Axle Math & Destination Assembly (5 Articles)
- [ ] **Batch 16-1:** `40hq-container-vs-flat-rack-vs-roro-roll-forming-lift-freight` — 40HQ Container vs. Flat-Rack vs. Ro-Ro: Complete Ocean Freight Comparison for 17–32m Roll Forming Lifts
- [ ] **Batch 16-2:** `semi-trailer-mounted-vs-rigid-8x4-truck-roll-forming-lift-gvw` — Rigid 8×4 Truck vs. Multi-Axle Flatbed Semi-Trailer Mounting for 25–31m Roll Forming Lifts (GVW & Axle Math)
- [ ] **Batch 16-3:** `low-bed-trailer-ramp-loading-30-percent-gradeability-crawlers` — Mobilizing 20–53 t Crawler Roll Forming & Ceiling Lifts: Low-Bed Ramps, 30% Gradeability & Tie-Downs
- [ ] **Batch 16-4:** `port-customs-packing-list-cg-drawings-roll-forming-lifts` — Importing Roll Forming Lifts & ARC-RF8 Lines: Packing Lists, CG Drawings & Port Unloading Preparation
- [ ] **Batch 16-5:** `destination-workshop-assembly-guide-arc-t25hq-40hq-modules` — What Your Local Truck-Body Workshop Needs to Assemble ARC-T25HQ From 40HQ Containers (Cranes, Oil & Tools)

#### Batch 17 — Structural Clearances, Slab Bearing & 96 m² Multi-Trade Operations (5 Articles)
- [ ] **Batch 17-1:** `360-degree-slewing-radius-5000mm-vs-8000mm-trench-clearance` — 5,000mm vs. 8,000mm Slewing Output Radius: Clearing Perimeter Trenches, Canopies & Scaffolds at Eave Height
- [ ] **Batch 17-2:** `indoor-concrete-slab-point-load-spreader-mats-arc-f-platforms` — Calculating Spreader Mats & Concrete Slab Protection for 25.5–53 t ARC-F 12×8m Ceiling Platforms
- [ ] **Batch 17-3:** `main-deck-4t-vs-extension-wing-500kg-load-zone-safety-arc-f` — Load-Zone Discipline on 96 m² Reverse Ceiling Platforms: Managing 3–4 t Main Decks vs. 0.3–0.5 t Wings
- [ ] **Batch 17-4:** `detachable-8x12m-ceiling-deck-on-arc-c25-c32-vs-dedicated-arc-f` — Detachable 8×12m Ceiling Deck on ARC-C25 / ARC-C32 vs. Dedicated ARC-F Platforms: When Each Wins
- [ ] **Batch 17-5:** `multi-trade-hvac-sprinkler-liner-sequencing-96m2-ceiling-deck` — Coordinating Roof Liner, Fire Sprinkler, HVAC & LED Crews Simultaneously on One 12×8m Crawler Deck

#### Batch 18 — Payback Modeling, Engineering RFQs, Hydraulics & EPC Submittals (5 Articles)
- [ ] **Batch 18-1:** `peb-contractor-roi-calculator-crane-rental-vs-owned-arclift` — PEB Roofing Contractor Payback Analysis: How Many m² of Long-Span Roof Pays Back an Elevated Forming Lift?
- [ ] **Batch 18-2:** `how-to-write-technical-rfq-high-altitude-roll-forming-lift` — How to Write an Engineering-Grade RFQ for a High-Altitude Roll Forming Lift (Avoid Vague Quotes)
- [ ] **Batch 18-3:** `hydraulic-oil-selection-thermal-management-dual-pump-lifts` — Hydraulic Oil Viscosity, Tank Cooling & Dual-Pump Duty Cycles (2×11 kW / 2×15 kW) on Long Roofing Shifts
- [ ] **Batch 18-4:** `komatsu-pc200-class-60t-crawler-undercarriage-care-jobsite-mud` — Maintaining 500/600mm Steel Tracks & 60 t Crawler Undercarriages on Abrasive Gravel and Monsoon Clay Sites
- [ ] **Batch 18-5:** `epc-tender-submittal-drawings-load-charts-roll-forming-lifts` — EPC & Industrial Park Method Statements: Required Load Charts, Outrigger Drawings & Rescue Plans for Elevated Lifts
