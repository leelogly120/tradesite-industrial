---
title: "380V, 415V, 440V & 480V Power and Generator Sizing for Roll Forming Lifts"
description: "Specify 380V, 415V, 440V, or 480V (50/60 Hz) power and size site diesel generators for 15 kW to 2×15 kW ARCLIFT high-altitude roll forming lifts."
date: 2026-12-14
updated: 2026-12-14
draft: false
noindex: false
tags: ["Industrial Power", "Generator Sizing", "Electrical Specification"]
author: "ARCLIFT Engineering Team"
coverImage: "/images/equipment/buyer-20261101-crawler-former-yard.webp"
coverAlt: "ARCLIFT crawler high-altitude roll forming lift staged with outriggers deployed and electric hydraulic power cabinet"
coverCaption: "ARCLIFT crawler high-altitude lifting platform with mounted roll former — hydraulic boom elevation and shearing run on destination-matched 3-phase electric power."
---

**Direct answer:** Standard ARCLIFT factory builds ship wired for **380 V, 50 Hz** 3-phase power (**15 kW** single pump on truck-mounted units; **2 × 7.5 kW** to **2 × 15 kW** dual pumps on crawlers; **18 kW** on ARC-F ceiling platforms), while destination-customized builds support **415 V / 50 Hz** (Australia, UK, UAE, Qatar, Malaysia), **440 V / 60 Hz** (Saudi industrial grids, marine/offshore, Americas), and **480 V / 60 Hz** (North America / 480 V industrial parks via custom motor/control configuration confirmed on quotation). Crucially, the **110–160 HP diesel engine** on crawler lifts drives **tracked travel only**—meaning greenfield sites without 3-phase mains must supply a properly sized **3-phase diesel generator** capable of handling hydraulic pump motor startup plus your roll forming line load without voltage sag.

Electrical mismatches are one of the fastest ways to stall commissioning after a container arrives at port. Ordering a default **380 V / 50 Hz** electrical cabinet for a **415 V / 50 Hz** or **440–480 V / 60 Hz** project risks motor overheating, blown contactors, altered pump speed, or costly local step-down transformer rentals.

## 1. Verified Factory Electrical & Hydraulic Power Matrix Across All ARCLIFT Models

Every ARCLIFT platform separates **chassis propulsion** (local truck or crawler diesel engine) from **3-phase electric hydraulic elevation, outrigger deployment, and roll-former feed/shear power**. Compare target models side by side in our [interactive comparison matrix](/compare/?items=arc-t25hq-truck-mounted-roll-forming-lift-40hq,arc-c25-crawler-roll-forming-lift,arc-c32-crawler-roll-forming-lift,arc-f25-crawler-ceiling-platform).

| Model Family & Slug | Standard / Listed Electric Voltage | Electric Hydraulic Power Rating | Hydraulic Pump Architecture | Chassis Travel Drive |
|---|---|---|---|---|
| **[ARC-T12](/products/arc-t12-truck-mounted-roll-forming-lift/)** & **[ARC-T18](/products/arc-t18-truck-mounted-roll-forming-lift/)** | **380 V, 50 Hz** (voltage customizable) | **15 kW** | SUNNY internal gear pump (`ARC-T18`) | Local truck / **9.6 m 8×4** chassis |
| **[ARC-T25](/products/arc-t25-truck-mounted-roll-forming-lift/)** | **380 V / 415 V, 50/60 Hz** | **15 kW** | High-pressure SUNNY internal gear pump | Complete truck or local 8×4 |
| **[ARC-T25HQ](/products/arc-t25hq-truck-mounted-roll-forming-lift-40hq/)** | **380 V / 415 V / 440 V** (50/60 Hz) | **15 kW** | Pre-tested onboard pump station + PLC | Local **8×4** truck or semi-trailer |
| **[ARC-T31](/products/arc-t31-truck-mounted-roll-forming-lift/)** | **380 V, 50 Hz** (destination voltage opt.) | **15 kW** | SUNNY internal gear pump | Heavy 8×4 truck or semi-trailer |
| **[ARC-C17](/products/arc-c17-crawler-roll-forming-lift/)** | **380 V, 50 Hz** (customizable per country) | **2 × 7.5 kW** (**15 kW** total) | Dual hydraulic pumps | **110–150 HP** turbocharged diesel |
| **[ARC-C21](/products/arc-c21-crawler-roll-forming-lift/)** | **380 V, 50 Hz** (customizable) | **2 × 11 kW** (**2 × 7.5 kW** container spec) | Dual pumps + K3V63 travel pump | **110 HP** turbocharged diesel |
| **[ARC-C25](/products/arc-c25-crawler-roll-forming-lift/)** & **[ARC-C28](/products/arc-c28-crawler-roll-forming-lift/)** | **380 V, 50 Hz** (wide-voltage / opt.) | **2 × 11 kW** (**22 kW** total) | Dual hydraulic pumps (`lifting + shear` on `C25`) | **150 HP** turbocharged Yuchai diesel |
| **[ARC-C32](/products/arc-c32-crawler-roll-forming-lift/)** | **380 V, 50 Hz** (wide-voltage motor opt.) | **2 × 15 kW** (**30 kW** total) | Dual heavy-duty hydraulic pumps | **150–160 HP** turbocharged diesel |
| **[ARC-F20](/products/arc-f20-crawler-ceiling-platform/) / [F25](/products/arc-f25-crawler-ceiling-platform/) / [F31](/products/arc-f31-crawler-ceiling-platform/) / [F35](/products/arc-f35-crawler-ceiling-platform/)** | **380 V** (customizable destination voltage) | **18 kW** electric lift | K3V63 hydraulic pump + cylinder expansion drive | **110 kW** diesel (`F20–F31`) / **120 kW** (`F35`) |
| **[ARC-RF8 Roll Former](/products/arc-rf8-roll-forming-machine/)** | **380 V / 415 V, 50/60 Hz** | Integrated motor + reducer + shear | Plugs directly into ARCLIFT platform box | Mounted on lift bed (**9.0 × 2.3 m**) |

![Dual roof-panel roll forming lines and electrical drive frames during assembly inside ARCLIFT workshop](/images/equipment/buyer-20261103-forming-lines-workshop.webp)

*Roll forming lines in the ARCLIFT assembly workshop — motor-reducer drives, hydraulic shear power packs, and platform electrical cabinets are wired to match destination voltage and frequency prior to shipment.*

## 2. Regional Voltage & 50 Hz vs. 60 Hz Engineering Traps

Do not treat voltage and frequency as minor accessories that an electrician can fix with wire jumpers after unloading. Changing voltage or frequency affects four physical subsystems:

1. **50 Hz vs. 60 Hz motor speed (+20% RPM shift):** Running a motor wound for **50 Hz** on a **60 Hz** supply spins the hydraulic gear pump and roll-former gearbox roughly **20% faster**. On hydraulic lifts, higher pump speed raises relief valve flow and oil temperature; on roll formers, it alters line speed and demands careful verification of **PLC length encoder** calibration. Conversely, running a 60 Hz motor on 50 Hz drops speed and cuts cooling fan airflow while raising magnetizing current if voltage is not scaled proportionally.
2. **400/415 V / 50 Hz (Australia, UK, UAE, Qatar, Malaysia, Singapore):** Across 400 V nominal (+10%/-6%) and 415 V industrial supplies, sustained summer operation on unadjusted 380 V coils accelerates contactor coil heating and motor insulation stress. Specify **400/415 V / 50 Hz** at order time (`ARC-T25`, `ARC-T25HQ`, and `ARC-RF8` list 415 V directly; all models can be customized in factory build).
3. **440 V / 60 Hz vs. 480 V / 60 Hz (Saudi Industrial, North & South America):** **440 V** is explicitly supported as a listed configuration on **[ARC-T25HQ](/products/arc-t25hq-truck-mounted-roll-forming-lift-40hq/)**. For **480 V / 60 Hz** jobsite grids or North American rental diesel generators, specify **480 V / 60 Hz** as a **custom quotation build** so ARCLIFT engineers configure matching 60 Hz pump motors, overload relays, and control-circuit step-down transformers (matching the onboard PLC and wireless remote receiver) rather than risking over-voltage trips on site.
4. **Control voltage & phase-sequence protection:** Three-phase hydraulic gear pumps (such as **SUNNY** internal gear pumps on `ARC-T18`, `ARC-T25`, `ARC-T31`) must spin in one direction only. Reversing two incoming phases when plugging into a new site generator spins the pump backward with zero pressure or risks seal damage—always verify phase rotation during initial test jog.

For regional deployment details on local chassis and 40HQ container builds, review our [ARC-T25HQ 40HQ Export Case Study](/cases/arc-t25hq-40hq-container-export-local-chassis-setup/).

## 3. Sizing a Diesel Site Generator for Off-Grid PEB Construction

Most greenfield PEB warehouses and logistics parks do not have permanent utility transformers energized when roof sheeting begins. When sizing a portable 3-phase diesel generator, avoid adding bare nameplate kW alone—**electric motors pull high locked-rotor inrush current during startup**, and hydraulic shears spike load instantaneously at every panel cut.

Follow this practical four-step engineering sizing method (always verify exact motor nameplate FLA and roll-former kW on your signed technical schedule):

- **Step 1 — Separate simultaneous vs. sequential loads:** On normal roofing shifts, **boom elevation** (`15 kW` on truck lifts, `2 × 7.5 kW` to `2 × 15 kW` on crawlers) happens **before** continuous roll forming begins. Once the lift reaches eave height and locks hydraulic valves, the **roll former drive + hydraulic post-cut shear** draws power while the lift pump idles. However, dual-pump crawler lifts (`ARC-C17` through `ARC-C32`) may dedicate one pump to elevation and the second to shearing/auxiliary circuits—confirm exact circuit interlocks on your wiring schematic.
- **Step 2 — Convert kW to kVA and apply startup headroom:** Divide active motor kW by standard industrial generator power factor (**0.8 PF**), then allow generous transient starting capacity for **direct-on-line (DOL)** motor starts (commonly **2.5× to 3×** running kVA headroom for the largest single starting motor, or confirm soft-starter / VFD options if generator capacity is tight) plus **15–20% derating** for ambient heat above 40 °C or high altitude.
- **Step 3 — Account for cable voltage drop over long yard runs:** A lift working along a 150 m warehouse eave often sits **60–120 m** away from the stationary diesel generator. Undersized trailing copper cables cause severe voltage drop during motor startup, causing contactors to chatter and thermal overloads to trip. Upsize **4-core (3P+E) or 5-core (3P+N+E, per the approved electrical schematic)** armored/rubber power cables to keep voltage drop within **≤ 3–5%** at full load.
- **Step 4 — Plan generator staging & 360° slewing umbilical slack:** Because crawler diesel engines (**110–160 HP** on `ARC-C17`–`C32`; **110–120 kW** on `ARC-F20`–`F35`) only power track travel, contractors working off-grid stage a trailer-towed 3-phase diesel generator at mid-building (or relocate it along the apron) to cap cable length. Request motor **full-load amperage (FLA), locked-rotor amperage (LRA), and starter type** on your signed quotation so your electrical engineer sizes exact generator kVA, and confirm umbilical cable slack along the 18–32 m boom so **360° slewing** never snags or shears power lines.

![Truck-mounted high-altitude roll forming lift elevated to multi-story building roof outputting continuous metal sheet](/images/equipment/buyer-20261027-truck-roof.webp)

*Truck-mounted high-altitude roll forming lift operating at roof height — stable 3-phase supply from grid or site generator ensures smooth hydraulic lifting and accurate PLC shear timing.*

## 4. Electrical & Power Pre-Order Checklist

Complete these six electrical checks before confirming your factory build schedule:

- [ ] **Exact nominal voltage & tolerance:** Specify **380 V, 400/415 V, 440 V, or 480 V (custom quotation build)** (3-phase) based on local industrial mains and rental generator fleet standards.
- [ ] **Grid frequency locked:** Confirm **50 Hz** vs. **60 Hz** in writing so pump RPM, roll-former speed, and PLC timers match locally.
- [ ] **Combined former + lift load audit & pass-through rating:** Total your lift pump rating (**15 kW**, **2 × 7.5 kW**, **2 × 11 kW**, **2 × 15 kW**, or **18 kW** on ARC-F) plus your existing roll former / [ARC-RF8](/products/arc-rf8-roll-forming-machine/) drive and shear motor kW; if mounting an existing third-party former, verify the platform cabinet's **auxiliary pass-through breaker/amperage rating** (or whether a parallel feed cable is required).
- [ ] **Starter & generator reserve:** Confirm whether motors start direct-on-line or via soft-starter/VFD, and verify portable generator kVA headroom (including **0.8 PF** and ambient heat derating).
- [ ] **Site cable & plug standard:** Specify length of flexible 3-phase trailing power cable and local industrial plug/receptacle pin standard (3P+N+E vs. 3P+E).
- [ ] **Phase-sequence & earthing plan:** Include a phase-rotation meter and portable ground rod on site for off-grid generator setups.

> **Need quick model & power matching?** Run our [Interactive Lift Model Selector](/tools/lift-selector/) or download the [2026 ARCLIFT Product Catalog (PDF)](/catalog/) for full model specifications.

## 5. Request Custom Electrical Schematics & FOB / CIF Pricing

Building a project in a **415 V, 440 V, or 480 V** zone, or pairing an existing roll former with a new lift platform? Share your voltage, frequency, former motor kW, and destination port via our [Quote Request Form](/contact/?request=quote) or **WhatsApp +86 15515922444**. Our engineers reply within **12–24 hours** with electrical schematic summaries, generator sizing guidance, and itemized pricing.

## Frequently Asked Questions

### Does the 110–160 HP diesel engine on ARCLIFT crawler lifts power the lifting boom and roll former?
No. On [ARC-C17](/products/arc-c17-crawler-roll-forming-lift/) through [ARC-C32](/products/arc-c32-crawler-roll-forming-lift/), the **110–160 HP diesel engine** drives **crawler track travel and undercarriage movement**, while hydraulic lifting, shearing, and roll forming run on the **3-phase electric power unit** (`2 × 7.5 kW` to `2 × 15 kW`). Similarly, on [ARC-F20](/products/arc-f20-crawler-ceiling-platform/)–[ARC-F35](/products/arc-f35-crawler-ceiling-platform/) reverse ceiling platforms, the **110–120 kW diesel engine** drives crawler travel while the **18 kW electric unit** powers overhead deck lifting and hydraulic expansion. Off-grid sites therefore still require a 3-phase diesel generator.

### Can ARCLIFT build a lift ready for 415 V / 50 Hz or 440–480 V / 60 Hz without an external transformer?
Yes. Factory builds can be configured directly for destination voltages—including **415 V / 50 Hz** (listed on [ARC-T25](/products/arc-t25-truck-mounted-roll-forming-lift/), [ARC-T25HQ](/products/arc-t25hq-truck-mounted-roll-forming-lift-40hq/), and [ARC-RF8](/products/arc-rf8-roll-forming-machine/)) and **440 V / 60 Hz** (listed on [ARC-T25HQ](/products/arc-t25hq-truck-mounted-roll-forming-lift-40hq/)), as well as custom **480 V / 60 Hz** builds—by matching the hydraulic pump motors, contactors, thermal overloads, and control transformers in our Xinxiang workshop before shipment.

### Why shouldn't I run a 380 V / 50 Hz lift on a 440–480 V / 60 Hz jobsite generator?
Connecting a 380 V / 50 Hz unit straight to 440–480 V / 60 Hz risks over-voltage insulation failure, burnt contactor coils, and ~20% overspeed on hydraulic pumps and roll-former reducers, which causes overheating and inaccurate cut lengths. Always specify local voltage and Hz before fabrication.

### If I buy both the lift platform and ARC-RF8 roll forming line, do they need two separate power cables?
No. When [ARC-RF8](/products/arc-rf8-roll-forming-machine/) is ordered with an ARCLIFT truck or crawler platform, it plugs directly into the **platform's integrated electrical and hydraulic interface**, allowing single-point 3-phase power feed from the ground and unified **PLC + wireless remote** control.

*Note: All motor kW ratings, engine outputs, and voltage options reflect standard factory reference specifications; final electrical schematics, FLA values, and generator recommendations are confirmed in your signed quotation package.*
