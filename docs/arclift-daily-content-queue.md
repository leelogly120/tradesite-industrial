# ARCLIFT Daily High-Value SEO & Buyer Guide Publishing Queue (1–2 Articles / Day)

## Strict Quality & Accuracy Rules (Mandatory for Every Run)
1. **Verified Factory Facts Only:** Every height, tonnage, dimension, power, and weight figure MUST match `D:\TradeSite\arclift-site-fix\src\lib\product-selection.ts` (never fabricate CE/ISO certificates, client names, or unverified domestic prices).
2. **Real Equipment Photos Only:** Use ONLY existing `.webp` files inside `D:\TradeSite\arclift-site-fix\public\images\equipment\`.
3. **Astro Frontmatter Schema:** `title`, `description` (≤ 160 chars), `date` (today's YYYY-MM-DD), `updated` (today's YYYY-MM-DD), `draft: false`, `noindex: false`, `tags`, `author: "ARCLIFT Engineering Team"`, `coverImage`, `coverAlt` (≥ 20 chars), `coverCaption` (≥ 20 chars).
4. **Conversion & GEO Structure:** Direct-answer opening paragraph, verified Markdown comparison/parameter table, 1–2 embedded real `.webp` equipment photos with italic captions, actionable buyer checklist, 3+ FAQs, and internal links to exact `/products/<slug>/`, `/tools/lift-selector/`, `/catalog/`, `/compare/`, and `/contact/?request=quote` (+ WhatsApp `+86 15515922444`).
5. **No Duplicate Slugs:** Always verify the slug does not already exist in `src/content/blog/` before writing (unless explicitly marked `[UPGRADE]` to rewrite an existing weak post).
6. **Mandatory 3-Stage Review Gate Before Push (NO EXCEPTIONS):**
   - **Gate A (Automated Quality Script):** Run `node scripts/review-article-quality.mjs <slug1.md> <slug2.md>` — enforces >= 850 words, direct-answer opening, verified spec table, real `.webp` images on disk, >= 4 H2s, >= 3 FAQs, >= 2 valid `/products/` links, >= 2 conversion hub links, WhatsApp CTA, zero banned/hallucinated claims, and unique titles. (`scripts/publish-articles.py` also re-runs this gate and blocks push if it fails.)
   - **Gate B (Independent Critical Editor Audit):** Re-read every written article as a skeptical overseas PEB contractor & chief editor: cross-check EVERY engineering spec number against `src/lib/product-selection.ts`, verify logical flow, eliminate generic filler/repetition, and polish weak paragraphs before proceeding. If an article feels below flagship quality, rewrite it — never publish mediocre drafts.
   - **Gate C (Full Site Build & SEO Audit):** Run `astro build` + `node scripts/audit-build.mjs` (must pass with 0 errors) before pushing via `scripts/publish-articles.py`.

---

## Publishing Ledger & Queue

### Week 1 — Commercial Model Comparisons & Core Sizing (Highest Purchase Intent)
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

### Week 2 — Engineering Deep-Dives, Export Logistics & Application Playbooks
- [x] **Day 8 (2026-12-13):** `cold-storage-warehouse-roof-and-ceiling-platform-package` — Cold-Storage & Logistics Warehouse Construction: Pairing Roof-Level Roll Forming with 12×8m Ceiling Platforms
- [x] **Day 8 (2026-12-13):** `aircraft-hangar-30m-35m-roof-forming-and-ceiling-access` — Aircraft Hangar Construction (28–35m): Matching ARC-C32 / ARC-T31 & ARC-F35 Ceiling Decks
- [x] **Day 9 (2026-12-14):** `standing-seam-760-820-470-roof-panel-elevated-forming-guide` — Forming 760, 820 & 470 Standing-Seam Panels at Eave Height: Preventing Oil-Canning & End-Lap Leaks
- [x] **Day 9 (2026-12-14):** `industrial-voltage-380v-415v-440v-480v-roll-forming-lift-power` — Specifying 380V / 415V / 440V / 480V Power & Generator Sizing for High-Altitude Roll Forming Lifts
- [ ] **Day 10:** `how-to-inspect-high-altitude-roll-forming-lift-before-shipment` — Pre-Shipment Factory Inspection Checklist (FAT Video, Hydraulic Cylinders, Load Test & 40HQ Bracing)
- [ ] **Day 10:** `long-span-100m-metal-roof-sheets-wind-safety-elevated-forming` — Producing 50–150m Continuous Roof Sheets at Height: Wind Speed Hold Points & Roof Crew Coordination
- [ ] **Day 11:** `arc-c28-15t-heavy-duty-crawler-lift-twin-deck-roll-formers` — ARC-C28 (28m / 15 t): Heavy-Duty Crawler Lift Guide for Twin-Deck & Wide Standing-Seam Roll Formers
- [ ] **Day 11:** `local-8x4-truck-chassis-wheelbase-axle-guide-for-arc-t18-t25` — Local 8×4 Truck Chassis Requirements for Mounting ARC-T18, ARC-T25 & ARC-T25HQ Upper Modules
- [ ] **Day 12:** `stadium-arena-curved-steel-roof-ceiling-platform-planning` — Stadium & Arena High-Bay Steelwork: Using ARC-F31 / ARC-F35 (96 m² Deck) for Multi-Trade Ceiling Work
- [ ] **Day 12:** `distributor-dealer-guide-importing-arclift-roll-forming-lifts` — Equipment Distributor & Rental Fleet Guide: Stocking Modular High-Altitude Roll Forming Lifts
- [ ] **Day 13:** `wireless-remote-plc-controls-hydraulic-safety-roll-forming-lifts` — PLC Controls, Wireless Remotes & Hydraulic Safety Locks on Modern High-Altitude Roll Forming Lifts
- [ ] **Day 13:** `preventive-maintenance-42crmo-cylinders-huntsman-seals-guide` — Preventive Maintenance & Spare Parts Kit Guide for High-Altitude Hydraulic Roll Forming Lifts
- [ ] **Day 14:** `complete-2026-buyers-checklist-high-altitude-roll-forming-lifts` — The Complete 2026 Buyer's Checklist for High-Altitude Roof-Panel Roll Forming Lifts (12–35m)
