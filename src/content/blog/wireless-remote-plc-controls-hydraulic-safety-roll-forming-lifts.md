---
title: "PLC Controls, Wireless Remotes & Hydraulic Safety on Lifts"
description: "Engineer safe high-altitude roll forming: PLC length encoders, wireless remotes, 42CrMo outriggers, K3V63/SUNNY pumps, and emergency lowering on ARCLIFT lifts."
date: 2026-12-21
updated: 2026-12-21
author: "ARCLIFT Engineering Team"
tags: ["PLC Controls", "Wireless Remote", "Hydraulic Safety", "42CrMo Outriggers", "ARC-C25", "ARC-F31"]
coverImage: "/images/equipment/buyer-20261101-crawler-former-yard.webp"
coverAlt: "Orange ARCLIFT crawler lifting platform carrying a blue standing-seam roll former with four outriggers leveled in factory yard"
coverCaption: "Factory functional testing of an ARCLIFT crawler roll forming lift with four 42CrMo hydraulic outriggers stabilized and upper forming machine energized."
draft: false
noindex: false
---

**Direct answer:** Safe high-altitude panel forming up to 32 m depends on three tightly coupled layers: PLC length synchronization and wireless remote control that let operators monitor strip feed and roof handover from either ground or eave level, dual-pump hydraulic drives (2 x 7.5 kW to 2 x 15 kW on crawlers; 15 kW SUNNY internal gear pumps on truck lifts), and heavy-wall 42CrMo outrigger cylinders (OD 160 mm or 180 mm) paired with imported Huntsman seals (on truck and specified crawler models) and documented emergency lowering pathways (such as on ARC-F31).

When lifting an 8 t to 15 t rated payload (steel roll forming machine plus mounting platform) to 18.5 m, 25 m, or 31 m eave height—or raising 6 to 10 interior tradespeople 36.7 m beneath stadium trusses—structural steel strength alone does not govern jobsite safety or panel tolerances. Every cycle involves coordinating chassis leveling, multi-stage scissor or articulated boom elevation, 360-degree slewing at eave height, coil strip tensioning, and hydraulic post-cut shearing without climbing up and down ladders. Understanding how ARCLIFT structures its PLC logic, wireless remotes, hydraulic pump sizing, and outrigger circuit protection allows engineering managers and EPC safety reviewers to evaluate submittals rigorously before procurement.

For contractors assembling tender documentation, pair this control-and-safety breakdown with our [hydraulic outrigger ground-bearing checklist](/blog/hydraulic-outrigger-ground-bearing-checklist-roll-forming-lifts/) and review pre-dispatch functional validation in our [FAT and SAT acceptance guide](/blog/roll-forming-line-fat-sat-acceptance-checklist/).

## Why Elevated Roll Forming Demands Synchronized Control Architecture

On a conventional warehouse slab, the roll forming operator stands beside an indoor line, checks sheet length mechanically, and relies on overhead factory power. On an elevated PEB roof jobsite, control responsibilities split physically across three vertical zones:

1. **Ground Staging & Coil Feed Zone:** A ground crew manages the decoiler, monitors 0.3–1.0 mm flat PPGI, galvanized, or Al-Mn strip tracking into the elevated entry throat, and verifies outrigger pad stability.
2. **Upper Lifting Bed Zone (5 m to 32 m Vertical):** The [ARC-RF8](/products/arc-rf8-roll-forming-machine/) roll former sits bolted on a 9.0 x 2.3 m upper bed, where motor-plus-reducer forming rollers and a hydraulic post-cut shear cut continuous 1–200 m sheets to millimeter length under PLC encoder feedback.
3. **Roof Edge Receiving Crew Zone:** Ironworkers standing along the structural purlins guide each emerging 760, 820, 470, 840, or 900 profile onto clips or purlins and need immediate stop/start authority if high wind or clip alignment stalls sheet run-out.

If the hydraulic lift platform and the mounted roll forming machine run on isolated, incompatible controls, crews resort to shouted hand signals or overloaded radio channels—creating missed shear cuts, buckled roof panels, or abrupt hydraulic starts under full stroke. On ARCLIFT systems, the onboard electrical control cabinet and hydraulic pump station integrate directly with compatible formers across 380 V, 415 V, or 440 V (50 Hz or 60 Hz) destination voltages, while dual local-cabinet and wireless-remote operation gives both the platform spotter and roof lead clear authority over start, stop, jog, and emergency cut-off.

![Orange ARCLIFT crawler lift positioned on concrete test pad with elongated blue roll forming machine mounted and outriggers braced](/images/equipment/buyer-20261031-crawler-line-low.webp)

*ARCLIFT crawler unit leveled on four numbered hydraulic outriggers during workshop commissioning of its onboard electrical cabinet, remote interface, and full-length former mounting bed.*

## PLC Logic, Wireless Remotes & Dual-Pump Specifications Across Models

Every ARCLIFT family allocates hydraulic power and control instrumentation differently depending on deadweight (13.6 t upper modules up to 53 t ceiling platforms), track vs. truck chassis mobility, and whether an onboard hydraulic shear shares power with boom lifting.

| Machine Family & Model | Control Interface & Feedback | Hydraulic Pump & Motor Drive | Outrigger Cylinders & Seals | Height / Load Safety Envelope |
| :--- | :--- | :--- | :--- | :--- |
| [ARC-C17](/products/arc-c17-crawler-roll-forming-lift/) (17–18 m) | Onboard cabinet + PLC & wireless remote | 380 V, 50 Hz, 2 x 7.5 kW electric pumps + 110–150 HP diesel travel | 4 x 42CrMo outrigger cylinders + 500/600 mm steel tracks | **8 t** full-stroke; **<= 6,000 mm** 360-deg slewing |
| [ARC-C21](/products/arc-c21-crawler-roll-forming-lift/) (20–23 m) | PLC length/operation interface + wireless remote | 380 V, 50 Hz, 2 x 11 kW dual energy-saving pumps (2 x 7.5 kW container spec) + K3V63 travel pump | **OD 160 mm** 42CrMo outriggers; 500 mm tracks (60 t chain) | **8 t** full-stroke; **<= 6,000–8,000 mm** slewing |
| [ARC-C25](/products/arc-c25-crawler-roll-forming-lift/) (25 m) | PLC control + wireless remote (ground/roof handover) | 380 V, 50 Hz, 2 x 11 kW dual pumps (lift + shear) + 150 HP Yuchai diesel | **OD 180 mm** 42CrMo outriggers; 600 mm steel tracks | **8 t** std (**9–15 t** HD option); **<= 8,000 mm** slewing |
| [ARC-C28](/products/arc-c28-crawler-roll-forming-lift/) & [ARC-C32](/products/arc-c32-crawler-roll-forming-lift/) (28–32 m) | PLC control + wireless remote; Crane/deck circuit ready | C28: 2 x 11 kW; C32: **2 x 15 kW** dual pumps + 150–160 HP diesel | **OD 180 mm** 42CrMo (C28); crane outriggers (C32) | C28: **15 t** HD; C32: **8 t** + opt. 5 t 360-deg crane |
| [ARC-T18](/products/arc-t18-truck-mounted-roll-forming-lift/) / [ARC-T25](/products/arc-t25-truck-mounted-roll-forming-lift/) / [ARC-T31](/products/arc-t31-truck-mounted-roll-forming-lift/) | Onboard electrical control box + PLC + wireless remote | **380 V, 50 Hz, 15 kW** (**415 V, 50/60 Hz** on T25; custom voltage opt.) with **SUNNY internal gear hydraulic pump** | T18: **OD 160 mm / rod 115 mm** 42CrMo; T25/T31: **OD 180 mm**; **Huntsman seals** | T18: **8 t** (15 t opt.); T25: **15 t**; T31: **9 t / 15 t <28 m** |
| [ARC-F20](/products/arc-f20-crawler-ceiling-platform/) – [ARC-F35](/products/arc-f35-crawler-ceiling-platform/) (20–35 m Ceiling) | PLC & wireless remote (F31/F35); tilt alarm, emergency lowering & overload opt. (F31) | **380 V / 18 kW** electric lift (**K3V63** pump) + **110–120 kW** diesel travel | 4 heavy hydraulic outriggers (tilt alarm on F31; 42CrMo on F35) | **12 x 8 m (96 m²)** deck; **1.2–4.0 t** main SWL + **0.3–0.5 t** ext. |
| [ARC-RF8](/products/arc-rf8-roll-forming-machine/) (Roll Former) | PLC batch/length counter + wireless remote sync | 380 V / 415 V, 50/60 Hz motor-reducer + **hydraulic post-cut shear** | Mounted directly to lift upper frame (**9.0 x 2.3 m** footprint) | **0.3–1.0 mm** steel/Al-Mn; **1–200 m** continuous sheet |

Engineers reviewing this matrix should note two critical separation principles inside the dual-pump architecture:

- **Dedicated Elevation vs. Shear Circuit Separation (ARC-C21 through ARC-C32):** On ARCLIFT's mid- and heavy-duty crawler platforms, dual electric pump sets (2 x 11 kW on ARC-C21/C25/C28 and 2 x 15 kW on ARC-C32) ensure hydraulic elevation pressure remains isolated from active forming and post-cut shear actuation. Operators never steal oil flow from boom holding valves to trigger a shear blade cut.
- **Electric Indoor/Quiet Lifting vs. Diesel Crawler Travel:** Notice on both crawler roll forming lifts and the [ARC-F31](/products/arc-f31-crawler-ceiling-platform/) / [ARC-F35](/products/arc-f35-crawler-ceiling-platform/) reverse ceiling series that diesel engines (110–160 HP on roll forming crawlers; 110–120 kW on ARC-F ceiling decks) drive heavy undercarriage traction—including 30% gradeability specified on the ARC-F ceiling range—whereas vertical scissor/boom lifting runs smoothly off clean **380 V (or custom 415 V / 440 V destination voltage)** electric hydraulic pump stations. That makes zero-exhaust indoor ceiling work feasible once the crawler parks at its work bay.

## Wireless Remote Discipline, Signal Backup & PLC Shear Synchronization

A frequent concern among experienced PEB site superintendents is straightforward: what happens if wireless remote batteries run flat at 25 m height, RF interference from adjacent welding rigs drops link quality, or two operators press conflicting switches?

ARCLIFT addresses field ergonomics and reliability through layered command hierarchy rather than relying solely on a handheld transmitter:

1. **Primary Ground & Platform Electrical Control Cabinet Backup:** Every truck-mounted upper unit (including the export-modular [ARC-T25HQ](/products/arc-t25hq-truck-mounted-roll-forming-lift-40hq/)) and crawler chassis mounts an onboard electrical control cabinet housing wired selector controls, emergency-stop switches, and electrical circuit protection confirmed on approved project schematics. If a wireless remote battery depletes mid-shift, operators immediately switch control priority back to the hardwired cabinet without stalling the crane-free roof erection schedule.
2. **Hold-to-Run Operator Discipline & E-Stop Loop:** Elevation, slewing, and outrigger deployment commands follow controlled operator actuation and FAT-verified emergency stop interlocks. Releasing the control or depressing any emergency-stop switch halts powered motion while hydraulic holding protection stabilizes static boom elevation.
3. **PLC Batch Counter + Post-Cut Shear Accuracy:** Integrated into the [ARC-RF8](/products/arc-rf8-roll-forming-machine/) control loop, a shaft encoder reads linear sheet travel past the forming stands and signals the hydraulic post-cut shear only after reaching the programmed panel length (anywhere from 1 m flashing cuts up to 200 m mega-shed sheets). When connected directly to the ARCLIFT platform's power box, both ground feed crew and roof-edge lead work off identical start/hold states, avoiding half-sheared sheets hanging out of the 360-degree slewing outlet.

For buyers evaluating how local cabinet switches and wireless handheld controllers coordinate across multi-bay roof jobs, review [local versus wireless remote control workflows](/blog/roll-forming-lift-local-versus-remote-controls/) and [remote aerial platform safety planning](/blog/remote-control-aerial-platform-safety-planning/).

![Heavy steel hydraulic lifting boom and crawler undercarriage under fabrication inside industrial workshop](/images/equipment/buyer-20261103-low-deck-workshop.webp)

*Heavy structural scissor-boom arms, pivot pins, and dual-pump hydraulic assembly inside the ARCLIFT manufacturing bay prior to load-chart commissioning.*

## Structural Hydraulic Safety: Outriggers, Load Charts & Emergency Lowering

High-altitude platform accidents in overseas construction rarely trace back to main boom steel snapping—they trace back to unverified outrigger pads sinking into soft backfill, side-loading outside slewing boundaries, or trapped elevated crews during a grid power outage. ARCLIFT embeds five verifiable mechanical and hydraulic safeguards across its fleet:

- **High-Tensile 42CrMo Outrigger Cylinders (OD 160–180 mm):** Rather than light commercial mild-steel jacks, ARCLIFT fits **42CrMo alloy steel** hydraulic outrigger cylinders—OD 160 mm with 115 mm chrome rods on ARC-T18, OD 160 mm 42CrMo cylinders on ARC-C21, and **OD 180 mm** heavy cylinders on ARC-C25, ARC-C28, ARC-T25, and ARC-T31. Larger bore geometry drops operating line pressure for the same ground-reaction force and resists bending deflection on uneven industrial gravel yards.
- **Imported Huntsman Hydraulic Seals:** Long vertical cylinders sitting statically elevated for 6 to 8 hours per roof bay rely on tight rod-seal integrity so the platform neither creeps downward at parapet height nor weeps hydraulic oil onto finished concrete warehouse slabs. Across ARC-T18, ARC-T25, ARC-T31, and specified crawler builds, imported Huntsman sealing packs minimize internal bypass and extend seal service intervals in hot tropical or dusty quarry climates.
- **Segregated Load Chart Boundaries (Main vs. Extension Zones):** On 8–15 t roll forming lifts, rated capacity explicitly includes the roll former and mounting frame so buyers do not unintentionally exceed structural boom moment when upgrading from a single-profile machine to a twin-deck unit. Similarly, on [ARC-F20](/products/arc-f20-crawler-ceiling-platform/) through [ARC-F35](/products/arc-f35-crawler-ceiling-platform/), main 12 x 3 m deck capacity (1.2 t to 4.0 t depending on height zone) stays strictly separated from the 0.3–0.5 t hydraulic extension-wing SWL.
- **Tilt Alarms & Outrigger Leveling Verification:** Before raising a 25 m or 31 m former—or expanding a 12 x 8 m (96 m²) reverse ceiling deck—operators level all four hydraulic outriggers on timber or steel spreader mats. Models like ARC-F31 integrate **4 hydraulic outriggers + tilt alarm**, **overload protection options**, and **emergency lowering**, protecting crews if localized soil compaction settles one pad slightly.
- **Documented Emergency Lowering Procedures:** Even if site grid power fails mid-lift—a realistic hazard on greenfield PEB parks fed by temporary generators—manual emergency lowering provisions (specified on models such as ARC-F31 and detailed in project operation manuals) allow technicians to lower elevated platforms safely rather than leaving equipment stranded overnight.

Use ARCLIFT's interactive [Lift Selector tool](/tools/lift-selector/) or [side-by-side model comparison](/compare/) to check which height, pump rating, and outrigger bore match your project's wind, voltage, and slab constraints.

## EPC Safety & Pre-Commissioning Checklist (Controls & Hydraulics)

Before releasing payment or signing an overseas site-acceptance sheet, have your mechanical and HSE engineers confirm every item below:

- [ ] **Grid Voltage & Frequency Match:** Specify exact jobsite supply (e.g., 380 V 50 Hz, 415 V 50 Hz, or 440 V 60 Hz) in the signed technical schedule so motor starters, contactors, and custom voltage equipment arrive ready for local generators.
- [ ] **Outrigger Bore & Seal Verification:** Confirm OD 160 mm / rod 115 mm (ARC-T18), OD 160 mm (ARC-C21), or OD 180 mm (C25/C28/T25/T31 class) 42CrMo outrigger cylinders with specified Huntsman seal kits on the approved BOM.
- [ ] **Outrigger Mat Sizing for Ground Bearing:** Calculate maximum reaction load per pad against compacted gravel or warehouse floor slab thickness (especially critical for 30–53 t ceiling crawlers).
- [ ] **Dual Control Priority Test:** During pre-shipment FAT inspection, test E-Stop override, cabinet-to-wireless handover, 360-degree slewing limit behavior, and emergency lowering sequence under rated test weights.
- [ ] **Encoder & Hydraulic Shear Sync Check:** Run a test coil strip on [ARC-RF8](/products/arc-rf8-roll-forming-machine/) linked to the platform box to verify PLC cut-length repeatability across multiple panel lengths before loading container/truck.
- [ ] **Approved Load Chart & Rescue Plan Posted:** Confirm signed GA drawings, electrical/hydraulic schematics, and rated load chart arrive in both English documentation and waterproof cab plaques; browse real jobsite configurations in [ARCLIFT field case studies](/cases/) or request factory FAT videos directly via WhatsApp at +86 15515922444.

## Frequently Asked Questions

### Can the roll forming machine and the lifting platform run simultaneously off one 380V power drop?
Yes, when sized properly against the model's electric pump draw (15 kW on truck models; 2 x 7.5 kW to 2 x 15 kW on crawler models) plus the mounted [ARC-RF8](/products/arc-rf8-roll-forming-machine/) main motor load. Once the lift reaches target eave elevation and sits statically supported on its hydraulic cylinders and mechanical locks, the lift pumps remain idle while the former and hydraulic post-cut shear operate. Confirm total site generator kVA headroom with your project engineer via [the engineering RFQ desk](/contact/?request=quote) or WhatsApp +86 15515922444 before mobilization.

### What happens if the wireless remote control loses battery or signal while the roll former is at 25m height?
Losing handheld RF signal never drops the platform or leaves the machine stranded. Holding valves maintain static elevation pressure, and operators immediately switch priority at the machine's hardwired onboard electrical control cabinet to pause forming, retract the boom, or complete controlled emergency lowering per the operation manual.

### Are emergency lowering and tilt alarms available across ARCLIFT high-reach models?
Yes. [ARC-F31](/products/arc-f31-crawler-ceiling-platform/) explicitly lists 4 hydraulic outriggers plus tilt alarm alongside emergency lowering and overload protection options, and ARCLIFT supplies full hydraulic/electrical diagrams and manual emergency lowering procedures across the elevated platform range. Confirm exact project-specific safety options in your signed technical schedule via [the equipment catalog](/catalog/).

### Does every ARCLIFT model use imported Huntsman seals and 42CrMo outrigger cylinders?
ARCLIFT specifies 42CrMo hydraulic outrigger cylinders across listed crawler and truck platforms (such as OD 160 mm / rod 115 mm on ARC-T18, OD 160 mm on ARC-C21, and OD 180 mm on ARC-C25, ARC-C28, ARC-T25, and ARC-T31, plus 42CrMo cylinders on ARC-F35) and highlights imported Huntsman seals alongside SUNNY internal gear or K3V63 pumps across its technical schedules. Always confirm exact cylinder bore and spare-seal kit quantities inside your project BOM prior to shipment.
