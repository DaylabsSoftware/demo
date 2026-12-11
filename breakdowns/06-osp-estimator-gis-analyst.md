# 06 — OSP Estimator & GIS Route Analyst Breakdown
**Role Benchmark:** OSP Engineer / Fiber Estimator / GIS Specialist ($75,000–$115,000/yr US)  
**Core Problem:** Turning a proposed fiber route into an accurate bid takes days of clicking through GIS maps, spotting hidden railroad/highway crossings, and rolling up Excel Bills of Materials by hand—so one missed crossing wrecks the whole bid margin.  
**Incumbent Benchmark:** **Togal.AI**, **Beam AI** (construction/utility takeoffs)

---

## 1. The Main Point (Plain English)

Before a telecom contractor bids a $2M fiber build—or applies for a broadband grant—an estimator has to trace the proposed route on maps, separate overhead pole footage from underground digging, spot expensive obstacles (railroads, state highways, bridges, waterways, heavy pavement restoration), count handholes and splice boxes, and roll everything into an Excel Bill of Materials (BOM) and labor estimate. Doing that by hand across four or five map tabs takes days, and missing a single railroad crossing or state highway bore can blow up a fixed-price bid by $40,000–$150,000 and add months of permit delays.

**What DayLabs automates:** Load the route geometry (GeoJSON, KMZ, or CAD segments) into the estimating workspace. Software checks the route against public railroad, highway, utility, and flood maps, flags every high-cost crossing hazard on page one, and rolls up a transparent, editable Bill of Materials and bid workbook in seconds so your estimator spends time on engineering judgment and reroutes instead of repetitive map clicking.

---

## 2. What It Looks Like (Before → After Demo)

### Before: Proposed 4.2-mile fiber route submitted for bid turnaround in 48 hours
```text
Route Input: Proposed_Ring_West.geojson (22,176 ft total)
- 14,500 ft aerial along county road
-  7,676 ft underground along commercial arterial
```

### After: What DayLabs outputs in <5 seconds (before a human spends 8 hours tracing)
| Segment / Check | Gate | Auto-Detected Finding | Cost / Schedule Impact | Bid Action |
|---|---|---|---|---|
| **Crossing #1 (`Mile 1.8`)** | **STOP** | Route crosses active Class I railroad ROW (public FRA/DOT crossing layer). | **+$45,000–$85,000** (jack-and-bore + railroad flagger + 120–180d permit) | Add railroad crossing line item + schedule buffer; evaluate alternate reroute. |
| **Crossing #2 (`Mile 3.1`)** | **WARN** | Route enters State DOT highway encroachment corridor (District ROW boundary). | **+$18,500** (state traffic control + boring depth spec + 60–90d permit) | Include State DOT encroachment fee & night-work MOT adder. |
| **Aerial Footage (`14,500 ft`)** | **PASS** | Est. 97 poles (@150 ft avg spacing), 14,500 ft 144F cable + 10% slack/sag. | Auto-rolled into BOM (`15,950 ft` cable, 97 lash/hardware kits) | Ready for engineer spot-check. |
| **Underground (`7,676 ft`)** | **PASS** | 2" HDPE conduit × 2, 16 handholes (@500 ft max pull), 4 splice enclosures. | Auto-rolled into BOM + trench/bore unit labor | Export directly to Excel bid sheet. |

**Result:** The estimator doesn't start from a blank spreadsheet—they start at 85% complete with **every catastrophic crossing hazard already flagged on page 1**, freeing them to focus on engineering judgment and value-engineered reroutes.

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** Under U.S. BLS OEWS data, **Cost Estimators (SOC 13-1051)** earn a national median of **~$78,740/yr** (mean **~$85,390/yr**), with heavy/civil and senior OSP fiber designers/estimators routinely commanding **$95,000–$115,000+/yr** because the job blends CAD, GIS (QGIS/ArcGIS), and Excel bid modeling.
- **What job postings explicitly ask for:** Analyzing blueprints and GIS/QGIS route layers; mapping BEAD broadband grant boundaries; separating aerial vs. underground quantities; building Excel Bills of Materials (BOMs) and regional labor projections; and identifying railroad, state highway, and waterway crossing permits before bid submission.
- **Public geospatial data makes hazard detection deterministic:**
  - Federal and state agencies publish authoritative, free public layers—including the **FRA U.S. DOT National Highway-Rail Crossing Inventory** and rail network GIS layers, **FCC Broadband Data Collection** maps, **NTIA BEAD** program boundaries, state DOT right-of-way corridors, and **FEMA's National Flood Hazard Layer (NFHL)**.
  - Missing a single Class I railroad or state highway crossing during estimating remains one of the fastest ways to wipe out margin on a fixed-price fiber build.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Construction Takeoff Leaders: **Togal.AI** and **Beam AI**
- **What they got right:**
  - **Togal.AI** ($299/user/mo billed annually on its Growth plan) proved that computer vision can cut hours of manual PDF plan tracing for commercial builders—detecting rooms, walls, and symbols automatically and exporting quantities straight to Excel.
  - **Beam AI** pushed automated takeoffs directly into specialty and underground utility trades—extracting piping, manholes, inlets, and civil earthwork quantities from complex plan sets in a fraction of manual time.
- **Where the gap still is:**
  1. **Drawing Counts ≠ Jurisdiction & Permit Risk:** Counting symbols or footage on a PDF doesn't automatically tell you *which* jurisdiction owns that stretch of road, *which* railroad or state DOT corridor you just crossed, or *what* local encroachment fees and 120-day permit delays attach to those exact coordinates.
  2. **Black-box pricing scares bid owners:** Estimators put their reputation on million-dollar fixed bids. They won't trust an opaque AI cost guess—they need **transparent, deterministic unit formulas** tied to their own regional labor and material tables.

---

## 5. How DayLabs Runs It

1. **Spatial Input Ingest:** Accepts standard GeoJSON, KML/KMZ, or CAD/CSV segment tables—no proprietary GIS lock-in required.
2. **Deterministic Public-Layer Intersections:** Automatically checks the route against public crossing hazards (railroads, state highways, utility boundaries, municipal borders, flood/water zones) and logs exact milepost coordinates.
3. **Rule-Based BOM & Cost Rollup:** Applies the contractor's own transparent unit formulas (slack percentages, handhole spacing, conduit counts, regional labor/material tables, crossing adders) to generate an itemized BOM with transparent unit math.
4. **Engineer Review & Bid Export:** Outputs an editable Excel/CSV bid workbook plus a one-page "Before-You-Bid Hazard Brief" so the estimator verifies edge cases and signs off in minutes instead of days.

---

## 6. How This Exact Blueprint Translates to Other Businesses

Every trade that bids physical work from **footprints, routes, or parcel maps** uses this exact geometry-to-BOM engine:

- **Commercial Roofing, Paving, Fencing & Landscaping:** Pulls parcel/roof polygon geometry → calculates squares, linear feet, curbing, or waste-adjusted material BOMs + regional crew labor in seconds.
- **Pipeline, Water, Sewer & Electric Distribution Builders:** Runs the exact same public crossing-hazard intersection (railroads, state DOT, waterways, environmental zones) before pricing underground trenching and boring.
- **Commercial Solar & Battery Storage Developers:** Intersects roof/ground footprints with serving-utility territories, interconnection zones, and local code requirements to produce instant pre-bid feasibility packets.
- **Multi-Site Retail, Car Wash & Warehouse Site Selection:** Scores candidate parcels against zoning, traffic corridors, utility proximity, and public municipal permitting rules before paying for full civil engineering studies.

---

## Sources

- [Federal Railroad Administration (FRA) — Safety Data Portal & National Highway-Rail Crossing Inventory](https://safetydata.fra.dot.gov/)
- [Federal Railroad Administration (FRA) — Office of Safety & GIS Resources](https://railroads.dot.gov/)
- [FCC — Broadband Data Collection & National Broadband Map](https://www.fcc.gov/broadband-data)
- [NTIA — Broadband Equity, Access, and Deployment (BEAD) Program](https://broadbandusa.ntia.gov/funding-programs/broadband-equity-access-and-deployment-bead-program)
- [FEMA — Flood Map Service Center (National Flood Hazard Layer)](https://msc.fema.gov/)
- [Togal.AI — Automated Construction Takeoff Software](https://togal.ai/)
- [Beam AI — Utility & Underground Takeoff Platform](https://www.ibeam.ai/subcontractors/utility)
- [U.S. Bureau of Labor Statistics (BLS) — OEWS Cost Estimators (SOC 13-1051)](https://www.bls.gov/oes/current/oes131051.htm)
