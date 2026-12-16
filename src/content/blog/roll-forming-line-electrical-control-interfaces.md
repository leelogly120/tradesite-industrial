---
title: "Electrical, PLC & Shear Control Interfaces on Roll Forming Lifts"
description: "Configure 380/415/440V power, PLC length encoders, hydraulic post-cut shear interlocks & wireless remotes across 12–32m ARCLIFT lifts and ARC-RF8."
date: 2026-07-27
updated: 2026-12-16
author: "ARCLIFT Engineering Team"
tags: ["PLC Controls", "Hydraulic Shear", "Electrical Interface", "ARC-RF8", "ARC-C25", "ARC-T25HQ"]
coverImage: "/images/equipment/buyer-20261101-crawler-former-yard.webp"
coverAlt: "ARCLIFT crawler hydraulic roll forming lift with blue roll former mounted and outriggers stabilized"
coverCaption: "Integrated lift-and-former assembly combining onboard hydraulic pump cabinet, PLC controls, and roof-edge wireless remote."
draft: false
noindex: false
---

**Direct answer:** A trouble-free elevated roll forming setup requires **one unified power-and-control architecture**: wire your destination **380 V / 415 V / 440 V** (`50/60 Hz`) supply cleanly into the lift's onboard electrical cabinet (**15 kW** on truck models `ARC-T12–T31`; dual **2 × 7.5 / 11 / 15 kW** pumps on crawlers `ARC-C17–C32`), plug [ARC-RF8](/products/arc-rf8-roll-forming-machine/) into the platform hydraulic/control box, and tie the **PLC length encoder**, **hydraulic post-cut shear**, and **wireless remote** together under one emergency-stop circuit.

Ordering a lifting boom from one workshop and dropping an isolated standing-seam machine onto its **9.0 × 2.3 m** deck without matching voltage, hydraulic pump flow, or e-stop interlocks turns **25–32 m** elevated sheet production into chaos. Crews end up dangling fragile temporary extension leads off handrails, shouting down noisy radios for shear cuts, or tripping thermal overload relays because **50 Hz vs. 60 Hz** grid motors spin hydraulic pumps backward or overheat under continuous **1–200 m** runs. Defining every electrical and PLC control interface before fabrication turns four subsystems into one coordinated machine.

## Four Subsystems Sharing One Elevated Control Architecture

When a roof-panel roll former rides up **12 m to 32 m** inside an ARCLIFT lifting cradle, four electrical and hydraulic circuits interact continuously throughout every panel cycle:

1. **Undercarriage vs. Elevated Hydraulic Pump Power:** On crawler platforms ([ARC-C17](/products/arc-c17-crawler-roll-forming-lift/) through [ARC-C32](/products/arc-c32-crawler-roll-forming-lift/)), tracked relocation runs off the **110–160 HP** turbocharged diesel engine (`Quanchai / Yuchai`), while boom elevation, hydraulic outriggers, and former cutting run off **dual electric hydraulic pumps** (`2 × 7.5 kW`, `2 × 11 kW`, or `2 × 15 kW`). On truck-mounted platforms ([ARC-T12](/products/arc-t12-truck-mounted-roll-forming-lift/) through [ARC-T31](/products/arc-t31-truck-mounted-roll-forming-lift/)), an independent **15 kW** electric motor drives the onboard hydraulic pump station (with high-pressure **SUNNY** internal gear pumps specified on `ARC-T18`, `ARC-T25`, and `ARC-T31`), letting crews turn off the truck diesel engine on site during forming shifts.
2. **Roll-Former Main Drive (`Motor + Reducer`) & Coil Decoiler Boundary:** Mounted on top, [ARC-RF8](/products/arc-rf8-roll-forming-machine/) uses a heavy **motor + reducer drive** (`380 V / 415 V, 50/60 Hz`) to pull flat **0.3–1.0 mm** PPGI, GI, or Al-Mn strip smoothly up from the ground decoiler. Always confirm whether the ground decoiler runs powered motor-jogging or passive mechanical brake tension—if powered, keep decoiler jog controls synchronized safely with upper forming start/stop!
3. **PLC Length Counter & Hydraulic Post-Cut Shear:** Instead of measuring 65 m or 140 m standing-seam strips by tape overhead, the roll former's **PLC length encoder** counts exact roller travel, automatically slows or pauses drive rotation at preset sheet length, and commands the **hydraulic post-cut shear** cleanly to leave burr-free edges for roof seaming.
4. **Dual-Point Wireless Remote & Boom Umbilical Routing:** Every ARCLIFT lift ships with an onboard electrical control cabinet plus **PLC and wireless remote control**. Operators standing cleanly behind roof-edge handrails or beside the lift chassis trigger emergency stops without climbing down ladders.

![ARCLIFT standing-seam roof panel roll forming machine with safety guards and electrical cabinet in workshop](/images/equipment/buyer-20261027-forming-line.webp)

*Factory assembly of an ARC-RF8 roll-forming line prior to electrical cabinet wiring and PLC encoder calibration.*

For country-specific grid compatibility across North America, Europe, UK, Australia, India, and the Middle East, align your motor spec with our [380V / 415V / 440V industrial voltage & power guide](/blog/industrial-voltage-380v-415v-440v-480v-roll-forming-lift-power/).

## Verified Electrical, Pump & Control Matrix Across ARCLIFT Models

Use this factory-reference schedule to match your destination site mains or portable diesel generator to the exact lift and roll-former cabinet before ordering. Voltage customization per country is confirmed in the signed technical specification.

| Model | Electric Lift / Pump Power | Hydraulic Pump & Cylinders | Standard Voltage & Custom Option | Integrated Controls & Former Interface |
| :--- | :--- | :--- | :--- | :--- |
| **[ARC-C17](/products/arc-c17-crawler-roll-forming-lift/)** (17–18 m) | **2 × 7.5 kW** dual electric pumps | **42CrMo** outrigger cylinders | **380 V, 50 Hz** (voltage customizable) | PLC & wireless remote; **8 t** full stroke |
| **[ARC-C21](/products/arc-c21-crawler-roll-forming-lift/)** (20–23 m) | **2 × 11 kW** (`2 × 7.5 kW` container spec) | **K3V63** pump; **OD 160 mm 42CrMo** | **380 V, 50 Hz** (voltage customizable) | PLC & wireless remote; **8 t** full stroke |
| **[ARC-C25](/products/arc-c25-crawler-roll-forming-lift/)** (25 m) | **2 × 11 kW** dual pumps (lifting + shear) | **OD 180 mm 42CrMo** outriggers | **380 V, 50 Hz** (destination optional) | PLC & remote; optional **5 t crane** & ceiling deck |
| **[ARC-C28](/products/arc-c28-crawler-roll-forming-lift/)** (28 m) | **2 × 11 kW** dual hydraulic pumps | **OD 180 mm 42CrMo** outriggers | **380 V, 50 Hz** · wide-voltage motor | PLC & wireless remote; **15 t** twin-deck ready |
| **[ARC-C32](/products/arc-c32-crawler-roll-forming-lift/)** (31–32 m) | **2 × 15 kW** dual hydraulic pumps | Hydraulic outriggers under opt. crane | **380 V, 50 Hz** · wide-voltage option | PLC & remote; optional **5 t crane** & ceiling deck |
| **[ARC-T12](/products/arc-t12-truck-mounted-roll-forming-lift/)** (12 m) | **15 kW** onboard hydraulic station | 4 outriggers + **360° slewing** | **380 V, 50 Hz** (customizable) | Onboard electrical control cabinet & wireless remote |
| **[ARC-T18](/products/arc-t18-truck-mounted-roll-forming-lift/)** (18.5 m) | **15 kW** hydraulic pump station | **SUNNY** gear pump; **OD 160 / 115 mm 42CrMo**, Huntsman | **380 V, 50 Hz** (customizable) | Onboard cabinet + PLC & wireless remote |
| **[ARC-T25](/products/arc-t25-truck-mounted-roll-forming-lift/)** (25 m) | **15 kW** hydraulic pump station | **SUNNY** gear pump; **OD 180 mm 42CrMo**, Huntsman | **380 V / 415 V, 50/60 Hz** | Integrated electrical control box & wireless remote |
| **[ARC-T25HQ](/products/arc-t25hq-truck-mounted-roll-forming-lift-40hq/)** (25 m 40HQ) | **15 kW** pre-tested pump station | 4 hydraulic outriggers | **380 V / 415 V / 440 V** (destination grid) | PLC + wireless remote; modular export harnesses |
| **[ARC-T31](/products/arc-t31-truck-mounted-roll-forming-lift/)** (31 m) | **15 kW** hydraulic pump station | **SUNNY** pump; **OD 180 mm 42CrMo**, Huntsman | **380 V, 50 Hz** (destination optional) | Onboard electrical box & wireless remote |
| **[ARC-RF8](/products/arc-rf8-roll-forming-machine/)** (Former) | Driven via lift electrical/hydraulic box | Hydraulic post-cut shear | **380 V / 415 V, 50/60 Hz** | **PLC length counter + wireless remote**, plugs into lift box |

## Bundled Package vs. Buyer-Owned Former Interface Boundaries

Whether you buy a factory-wired `ARC-RF8 + Lift` bundle or integrate your existing forming line onto an ARCLIFT chassis, document **four clear responsibility boundaries** in the purchase contract:

* **Bundled Order (`ARC-RF8 + ARCLIFT Lift`):** The lift's electrical cabinet feeds three-phase power and hydraulic shear pressure directly into the `ARC-RF8` manifold through factory-loomed umbilical leads rated for **360° slewing** and **4–32 m** full extension. Both PLC cut-off triggers and emergency-stop loops are factory-tested during **FAT** before shipping. See our [ARC-RF8 long-span line specification guide](/blog/roll-forming-line-specification-long-span-roof-panels/).
* **Separate Buyer-Owned Former (`Lift-Only Order`):** Your quotation must specify which side builds the adapter harness—does ARCLIFT terminate a switched **380 V / 415 V / 440 V** auxiliary outlet and hydraulic tap on the upper deck, while your local electrician wires your existing former's drive contactor and shared e-stop relay during **SAT**? Never assume an older former's PLC plugs into a modern lift box without sharing schematics first! Review our [existing roll-former mounting guide](/blog/existing-roof-panel-former-lift-retrofit-purchase/) and [FAT & SAT commissioning checklist](/blog/roll-forming-line-fat-sat-acceptance-checklist/).

![Orange ARCLIFT crawler lift raised to building eave height feeding flat coil strip upward into enclosed top former](/images/equipment/buyer-20261031-crawler-roof-side.webp)

*Elevated crawler lift holding an enclosed roll former at roof eave height—showing why protected boom cable routing and ground-to-eave wireless remote synchronization matter on site.*

Also protect every field connection against harsh environments: request IP-rated cabinet seals, moisture-resistant conduit glands on **360° slew** rotary passes, and numbered waterproof plug tags on modular **40HQ** shipments (`ARC-T25HQ` / `ARC-C17` / `ARC-C21`) so destination truck workshops reassemble harnesses error-free!

## Electrical & Control Interface Commissioning Checklist

Complete these six electrical and PLC verification steps during quotation review and site commissioning (**SAT**):

- [ ] **Confirm Exact Destination Voltage & Frequency (`380 V / 415 V / 440 V`, `50/60 Hz`):** Specify local utility mains or portable diesel generator output voltage before motor and transformer assembly begins.
- [ ] **Verify Three-Phase Rotation Direction Before Building Pressure:** Bump **15 kW** (`SUNNY` on T18/T25/T31) or dual **2 × 7.5–15 kW** (`K3V63` on `ARC-C21`) pump motors momentarily on first site hookup so hydraulic pumps rotate strictly per housing arrows.
- [ ] **Unify Emergency-Stop Loop Between Lift & Former:** Confirm pressing either the ground cabinet e-stop, elevated deck e-stop, or wireless remote cuts roll-former feed and shear actuation cleanly without trapping boom pressure.
- [ ] **Check Boom Articulation & 360° Slew Cable Slack:** Run a full empty vertical stroke (`4–32 m`) and **360°** slew sweep while inspecting power/hydraulic umbilical hoses for pinching or over-tension.
- [ ] **Calibrate PLC Encoder Length Against Steel Tape (`SAT`):** Run three short calibration test sheets (`2 m`, `5 m`, `10 m`) off the mounted former at working temperature before starting **50–200 m** roof runs.
- [ ] **Verify Grounding Earthing Rod & Lightning Hold Rules:** Bond the crawler or outrigger chassis properly when running on high-moisture sites and lock down all forming power ahead of approaching electrical storms.

Ready to confirm electrical drawings, pump ratings, and PLC integration options for your country? Run voltage and lift height parameters through our [30-second Lift Selector](/tools/lift-selector/), compare lift electrical packages side by side on the [Compare Matrix](/compare/), browse full project records in [Case Studies](/cases/) and our [PDF Catalog](/catalog/), or request schematic packages via [our RFQ quote page](/contact/?request=quote) and WhatsApp **+86 15515922444**.

## Frequently Asked Questions

### How does power reach the roof-panel roll former when lifted 25 m or 32 m in the air?

Every ARCLIFT platform integrates an onboard electrical cabinet and hydraulic pump station (**15 kW** on truck mounts `ARC-T12–T31`; **2 × 7.5–15 kW** on crawlers `ARC-C17–C32`), routing factory-protected leads safely up the boom so [ARC-RF8](/products/arc-rf8-roll-forming-machine/) (**380 V / 415 V, 50/60 Hz**) plugs directly into the elevated work deck box.

### Can ARCLIFT build lifts and roll formers for 60 Hz or 415 V / 440 V countries?

Yes. While **380 V, 50 Hz** is standard on crawler specs, `ARC-T25` specifies **380 V / 415 V, 50/60 Hz**, `ARC-T25HQ` specifies **380 V / 415 V / 440 V**, `ARC-C28/C32` note wide-voltage motor options, and every ARCLIFT model supports destination-voltage customization confirmed in your order schedule.

### Do I need to climb down to ground level to adjust panel cut lengths or pause production?

No. [ARC-RF8](/products/arc-rf8-roll-forming-machine/) pairs a **PLC length counter** with a synchronized **wireless remote control**—and every ARCLIFT lift includes PLC & wireless remote controls—allowing roof-edge installers to start, pause, and trigger clean **hydraulic post-cut shear** cycles right at eave datum.

### What should I verify first if connecting my own existing roll former to an ARCLIFT lift?

Provide your existing former's drive motor kW, exact supply voltage/frequency, shear actuation type (`hydraulic vs. electric`), and control diagram during RFQ so ARCLIFT can supply matched power/e-stop interface terminals on the **9.0 × 2.3 m** lifting deck.
