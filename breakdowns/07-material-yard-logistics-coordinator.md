# 07 — Material & Yard Logistics Coordinator Breakdown
**Role Benchmark:** Telecom Material / Warehouse Logistics Coordinator ($50,000–$75,000/yr US)  
**Core Problem:** Field crews roll trucks at 6:00 AM and discover a $40 splice tray, specific fiber reel length, or cabinet bracket is out of stock—burning a $3,000 crew day and stalling the whole build schedule.  
**Incumbent Benchmark:** **SAP MM** (Materials Management), ERP + Smartsheet/Excel Yard Trackers

---

## 1. The Main Point (Plain English)

A fiber build needs dozens of small parts lined up on the exact morning a crew leaves the yard: the right cable reel (long enough to pull the full span without forcing an extra splice), the right conduit size, handholes, pedestals, splitters, and splice trays. A Material Coordinator spends all week reconciling **SAP** or ERP inventory screens against warehouse yard counts and Smartsheet construction schedules—yet crews still get blindsided by "phantom inventory" (the system says 4,400 feet of fiber is in stock, but it's actually three short leftover reels that can't pull a continuous 2,800-foot span).

**What DayLabs automates:** Three days before dispatch, an automated kitting and reel-allocation check compares next week's scheduled work orders against physical yard reels, bin counts, and incoming purchase orders—catching missing $40 parts and short-reel traps on Friday morning while there is still time to pick up a part locally or swap the schedule instead of wasting a $3,000 crew day.

---

## 2. What It Looks Like (Before → After Demo)

### Before: ERP says "In Stock," Monday schedule says "Go"
- **Scheduled Jobs (Monday):**
  - `WO-501`: Needs `2,800 ft` continuous `144F Armored Fiber` + `2 × Splice Enclosure A` + `4 × 24F Splice Trays`
  - `WO-502`: Needs `1,200 ft` continuous `144F Armored Fiber` + `1 × Splice Enclosure A` + `2 × 24F Splice Trays`
- **Warehouse Yard Inventory:**
  - `144F Armored Fiber`: **4,400 ft total on hand** *(looks fine in ERP!)* — actually split across 3 physical reels: `Reel #14 (1,600 ft)`, `Reel #19 (1,500 ft)`, `Reel #22 (1,300 ft)`.
  - `Splice Enclosure A`: `3 on hand`
  - `24F Splice Trays`: `4 on hand` (PO #8812 for 20 more due *Wednesday*)

### After: What DayLabs outputs 72 hours before dispatch (Friday morning)
| Work Order | Item | Gate | Exact Shortage / Defect | Cost Avoided | Action |
|---|---|---|---|---|---|
| `WO-501` | `144F Armored Fiber` (`2,800 ft`) | **STOP** | **Reel-length trap:** Yard has 4,400 ft total, but largest single reel is `1,600 ft`. Pulling `WO-501` would force an unapproved mid-span splice. | **~$3,200** wasted crew day + rework | Re-sequence `WO-501` to Thursday after 5,000-ft master reel arrives; release `WO-502` on `Reel #22 (1,300 ft)` instead. |
| `WO-502` | `24F Splice Trays` (`2 needed`) | **STOP** | `WO-501` + `WO-502` need `6` trays total; only `4` in yard (`2` short until PO #8812 arrives Wed). | **~$2,500** second truck roll | Local distributor counter pickup (`2 × $38 = $76`) Friday afternoon so Monday crew runs uninterrupted. |
| `WO-502` | `144F Armored Fiber` (`1,200 ft`) | **PASS** | Allocates cleanly to `Reel #22 (1,300 ft)` leaving minimal `100 ft` tail scrap. | Minimizes reel waste | Tag `Reel #22` in yard bay for Monday Crew C pickup. |

**Result:** One $76 local counter pickup and one smart schedule swap prevents **two blown crew days (~$5,700)** and eliminates unnecessary reel scrap.

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** Under U.S. BLS OEWS benchmarks, **Production, Planning, and Expediting Clerks (SOC 43-5061)** earn a national median of **~$59,650/yr** (mean **~$62,150/yr**), and **Logisticians (SOC 13-1081)** earn a median of **~$79,400/yr**—placing dedicated telecom yard and material coordinators squarely in the **$50,000–$75,000/yr** band as they bridge SAP Materials Management (MM), warehouse counts, vendor POs, and Smartsheet delivery schedules.
- **What job postings explicitly ask for:** Forecasting material requirements from upcoming construction blueprints; issuing POs and tracking deliveries from distribution centers to yards; auditing warehouse stock levels; and preventing crew-level material shortages that cause field downtime.
- **Why small parts create massive financial leverage:**
  - BLS OEWS reports **Telecommunications Line Installers and Repairers (SOC 49-9052)** earn roughly **$29–$33/hr** in base wages (~$60k–$69k/yr) *before* employer payroll burden, workers' comp, bucket/bore trucks, fuel, traffic control, and field supervision—putting a fully burdened 2–4 person fiber/civil crew at **$2,500–$5,000 per day**.
  - Discovering a missing **$40 splice tray** or an unusable short cable reel at 7:00 AM on Monday costs **50×–100× the price of the part** in wasted mobilization and delayed build milestones.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Enterprise Status Quo: **SAP MM / Oracle / NetSuite + Excel**
- **What enterprise ERPs got right:** Systems like **SAP S/4HANA Materials Management (MM-IM)** are rock-solid financial ledgers for purchasing, goods receipts, plant/storage-location valuation, and accounting reconciliation (total feet purchased, total dollars on the balance sheet).
- **Where the gap still is:**
  1. **Sum-level accounting hides physical reality:** Standard plant/storage-location balances love summing `1,600 + 1,500 + 1,300 = 4,400 ft` and displaying a green "in stock" light—even when **no single physical reel** can complete a continuous 2,800-ft pull.
  2. **Schedule vs. Stock lives in separate worlds:** Construction schedules sit in Smartsheet or Primavera P6, inventory sits in SAP or QuickBooks, and open PO ETAs sit in supplier emails. Almost nobody runs an automated 72-hour "can we physically kit Monday's trucks?" gate across all three.

---

## 5. How DayLabs Runs It

1. **Connected 3-Way Snapshot:** Connects upcoming 7-day work-order BOMs, current yard/reel inventory (with physical lot/reel lengths), and open PO delivery dates in one local view.
2. **Deterministic Kitting & Bin-Packing Engine:** Pure code allocates physical reels and bins to jobs in priority order (minimizing leftover tail scrap) and catches both hard unit shortages and length/lot-continuity traps.
3. **72-Hour Red-Flag Pick List:** Hands the yard coordinator a clean Friday morning sheet: *Ready to Kit*, *Buy Locally Today (<$200)*, and *Reschedule Job (Hard Blocker)*.
4. **Field Feedback Loop:** After a crew returns from the field, simple reel-footage updates keep yard balances accurate without requiring technicians to fight clunky ERP screens.

---

## 6. How This Exact Blueprint Translates to Other Businesses

Every physical business where **a missing cheap component stalls an expensive crew, machine, or truck** runs this exact kitting engine:

- **Custom Machine Shops & Job-Shop Manufacturing (Production Planner):** Checks scheduled work-order BOMs against raw bar-stock lengths, hardware bins, and open vendor POs before releasing a job to a $150/hr CNC machine.
- **Commercial HVAC, Plumbing & Electrical Service Fleets (Dispatcher / Parts Manager):** Matches next-day service calls and equipment model numbers against individual van truck-stock to stop costly second truck rolls.
- **Flooring, Wire, Pipe & Steel Distributors:** Solves the exact continuous-length / roll-remnant allocation problem (cutting carpets, steel coils, copper wire, or vinyl rolls with minimum scrap).
- **Food, Beverage & Chemical Batch Producers:** Runs a pre-batch ingredient and expiration-date check across lot-tracked raw materials before sanitizing and starting a production line.

---

## Sources

- [SAP Help Portal — SAP S/4HANA (Materials Management & Inventory Management MM-IM)](https://help.sap.com/s4hana)
- [U.S. Bureau of Labor Statistics (BLS) — OEWS Production, Planning, and Expediting Clerks (SOC 43-5061)](https://www.bls.gov/oes/current/oes435061.htm)
- [U.S. Bureau of Labor Statistics (BLS) — OEWS Telecommunications Line Installers and Repairers (SOC 49-9052)](https://www.bls.gov/oes/current/oes499052.htm)
- [U.S. Bureau of Labor Statistics (BLS) — OEWS National Wage Tables (incl. Logisticians SOC 13-1081)](https://www.bls.gov/oes/current/oes_nat.htm)
