# 01 — Permitting Coordinator Breakdown
**Role Benchmark:** Telecom Permitting Coordinator / Specialist ($50,000–$81,000/yr US)  
**Core Problem:** Teams track hundreds of permits in spreadsheets, submit incomplete packages, and miss statutory review deadlines—stalling field crews for weeks.  
**Incumbent Benchmark:** **3E** (Chemical Regulatory Intelligence MCP), Smartsheet, Siterra

---

## 1. The Main Point (Plain English)

**The job:** A telecom permitting coordinator copies permit dates, city comments, and checklist items back and forth between municipal portals, email chains, and a master Excel or Smartsheet tracker.

**What breaks:** One missing traffic-control drawing, one expired contractor bond, or one missed city response window bounces a permit to the back of a 60-day line—leaving a $3,000/day field crew sitting idle.

**What DayLabs automates:** Before anything gets uploaded to a city portal, a local pre-flight workflow checks every active site directly against local city checklists and legal review deadlines, giving the coordinator a plain `STOP / WARN / PASS` fix list and eliminating preventable rejections and missed escalations while keeping the coordinator in charge.

---

## 2. What It Looks Like (Before → After Demo)

### Before: What sits on the coordinator's desk (messy tracker export)
```csv
site_id,city,work_type,submitted_date,mot_plan,pe_stamp,bond_expiry,status
FIB-104,City A,underground_bore,2026-10-01,missing,yes,2027-01-15,Ready to Submit
FIB-105,City B,small_cell_existing_pole,2026-08-10,yes,yes,2026-12-31,In City Review
FIB-106,City C,aerial_overlash,2026-10-12,yes,yes,2026-09-30,Ready to Submit
FIB-107,City A,underground_bore,2026-09-20,yes,yes,2027-03-01,In City Review
```

### After: What DayLabs outputs in milliseconds (as of `2026-10-12`, runs locally)
| Site ID | Gate | Exact Reason Flagged | Rule / Statutory Reference | Next Action |
|---|---|---|---|---|
| `FIB-104` | **STOP** | Underground bore in public ROW submitted without Traffic Control / MOT plan. | Local Encroachment Submittal Checklist | Hold filing; attach MOT sheet before upload to avoid 30-day rejection reset. |
| `FIB-106` | **STOP** | Contractor surety bond expired `2026-09-30` (12 days before filing). | Municipal ROW Bond Requirement | Block filing; route to Compliance for renewed bond certificate. |
| `FIB-105` | **WARN** | Existing-structure small-cell review passed Day 60 (`2026-10-09`). | FCC 47 CFR § 1.6003 (60-day shot-clock) | Trigger formal statutory notice / escalation to city planner today. |
| `FIB-107` | **PASS** | Complete package; within active review window (Day 22 of 60). | Standard Review Tracking | No action needed. |

**Result:** Instead of skimming 400 rows in Smartsheet hoping to spot a problem, the coordinator opens 3 high-risk exceptions, fixes the 2 missing items *before* filing, and escalates the 1 overdue city review on the exact day the legal clock expires.

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** Across US telecom and broadband builders (Crown Castle, MasTec, Dycom, Zayo, and regional BEAD contractors), Permitting Coordinators and Permit Specialists typically earn **$50,000–$81,000/yr** (~$24–$39/hr on ZipRecruiter US benchmarks), with senior multi-state permitting leads and project management specialists reaching **$90,000+/yr** (for comparison, BLS OEWS reports a median annual wage of **$98,580+** for Project Management Specialists nationally).
- **What job postings explicitly ask for:** Preparing and tracking zoning, encroachment, and ROW permits; monitoring municipal review timelines; clearing city comments and RFIs; coordinating Traffic Control Plans (MOT); and maintaining Smartsheet/Siterra status dashboards.
- **Real public statutory clocks that actually govern the work:**
  - **FCC Small-Cell Shot-Clocks (47 CFR § 1.6003):** 60 days for collocation of a small wireless facility on an existing structure; 90 days for a small wireless facility on a new structure (and 90/150 days for non-small wireless facilities); plus a 10-day initial incompleteness notice window that pauses or resets the clock if a required sheet is missing.
  - **FCC Section 6409(a) Eligible Facilities Requests (47 CFR § 1.6100):** 60-day review period with a "deemed granted" remedy when modifications to existing wireless towers or base stations do not substantially change physical dimensions.
  - **State-level broadband clocks (California AB 537 / Gov. Code § 65964.1):** Aligns California's "deemed approved" wireless siting framework with FCC shot-clocks and tolling rules, giving local agencies 30 days to seek judicial review after a deemed-approved notice while preserving local traffic-control and public right-of-way safety reviews.
- **Public municipal cycle-time reality:** Public municipal permit logs routinely show multi-week to multi-month variance between jurisdictions—meaning one avoidable "incomplete submittal" bounce easily adds 4–8 weeks of idle field schedule.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Chemical Industry Blueprint: **3E**
If you want proof that structured regulatory intelligence + deterministic compliance is a massive real business, look at **3E** (a Carlsbad, CA chemical regulatory intelligence leader serving ~5,000 enterprise customers across 160+ countries, acquired from Verisk by New Mountain Capital in a 2022 carve-out valued at up to **$950M**—$630M cash at close plus earnout and deferred payments):

- **What 3E got right:** They did not ask a generic chatbot to "guess chemical laws." They spent decades turning messy global regulations (TSCA, REACH, PFAS, Safety Data Sheets) into structured, expert-curated rule tables. They now expose that curated regulatory intelligence through an AI platform and **Model Context Protocol (MCP)** integrations backed by **ISO/IEC 42001** AI management certification so enterprise teams in Copilot, ChatGPT, or Claude can query real compliance facts with provenance.
- **Where the gap still is:**
  1. **Enterprise price wall:** Solutions like 3E are built for Fortune 500 manufacturers on enterprise ERP contracts—small and mid-sized operators are completely priced out.
  2. **Fragmented local rules:** Global chemical lists have one national regulator per country. Physical-world permitting has **thousands of cities, counties, utilities, and DOT districts**, each with its own PDF checklist and email habits.
  3. **Probabilistic vs. Fail-Closed:** Feeding regulatory text into a general LLM still risks subtle misinterpretation unless a **deterministic rule check** enforces hard `STOP / WARN / PASS` gates before submission.

### The Telecom Status Quo: **Smartsheet & Siterra**
In telecom today, most teams track permits in **Smartsheet** or **Accruent Siterra**. Those tools are great for storing rows and sharing status columns, but they are passive grids—they don't know City A's MOT checklist, they don't enforce statutory pause/resume math out of the box, and per-seat licensing costs climb quickly when field crews, subs, and clients all need visibility.

---

## 5. How DayLabs Runs It

1. **Direct Sync:** Connects to the team's existing permit tracker and project records on your own hardware without forcing a rip-and-replace software migration.
2. **Swappable Rule Packs:** Each city, utility, or regulatory regime lives in a small, human-readable rule pack (statutory days, required attachments, bond/insurance cutoffs, and exact code citations) separate from the core engine.
3. **Deterministic Pre-Flight Gate:** Pure code runs every site through the rule pack in milliseconds: calculates exact elapsed business/calendar days, checks required fields, and flags `STOP` (do not submit), `WARN` (escalate deadline), or `PASS`.
4. **Human Exception Queue + Sync Back:** The coordinator only touches the red/yellow rows, resolves the missing document or sends the escalation notice, and writes clean updates back into the master tracker. Optional AI sits at the edge, turning unstructured city rejection emails into structured checklist updates for a human to approve.

---

## 6. How This Exact Blueprint Translates to Other Businesses

Swap the rule pack and CSV columns—the exact same pre-flight clock and checklist engine automates:

- **3PL & Cold-Storage Yards (Guard Shack / Dispatch Clerk):** Tracks the 2-hour free-time carrier detention clock (ATRI's 2024 detention study documented average billed detention fees of **$50–$63/hr**, detention on **39.3%** of stops—**56.2%** for reefers—**$15.1B/yr** in total industry losses, and fewer than half of detention bills collected), checks BOL/seal numbers, and flags reefer temperature violations before a load gets rejected at the dock.
- **Commercial HVAC & Solar Contractors (Bid / Permit Coordinator):** Maps job ZIP codes to active regional zero-NOx phaseout dates, refrigerant cutoffs, and instant-permit eligibility before quoting equipment.
- **Manufacturing & Labs (EHS Safety Coordinator):** Runs the exact "mid-market 3E" check locally—cross-checking warehouse chemical inventory CSVs against EPA EPCRA Tier II reporting thresholds and incompatible chemical storage rules without a six-figure enterprise platform.
- **Commercial Real Estate Developers (Entitlement Manager):** Tracks zoning, environmental, and building-department comment cycles across multiple cities with hard statutory review alerts.

---

## Sources

- [eCFR — 47 CFR § 1.6003 (Reasonable Periods of Time to Act on Siting Applications)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-1/subpart-U/section-1.6003)
- [eCFR — 47 CFR § 1.6100 (Wireless Facility Modifications / Section 6409(a))](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-1/subpart-U/section-1.6100)
- [California Assembly Committee on Communications and Conveyance — AB 537 (Quirk) Bill Analysis (Gov. Code § 65964.1)](https://acom.assembly.ca.gov/sites/acom.assembly.ca.gov/files/AB%20537%20%28Quirk%29.pdf)
- [Verisk Newsroom — Sale of 3E Business to New Mountain Capital (up to $950M, ~5,000 customers)](https://www.verisk.com/company/newsroom/verisk-announces-sale-of-3e-business-to-new-mountain-capital/)
- [3E — AI Platform & Regulatory Intelligence MCP](https://www.3eco.com/article/3e-ai-platform-product-compliance/)
- [3E — ISO/IEC 42001 Trusted AI Certification](https://www.3eco.com/article/3e-strengthens-trusted-ai-with-iso-42001-certification/)
- [ATRI — Costs and Consequences of Truck Driver Detention (September 2024)](https://truckingresearch.org/2024/09/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention/)
- [Accruent Siterra — Telecom Site & Project Lifecycle Management](https://www.accruent.com/products/siterra)
- [ZipRecruiter — Permit Coordinator Salary Benchmarks (US)](https://www.ziprecruiter.com/Salaries/Permit-Coordinator-Salary)
- [U.S. Bureau of Labor Statistics (OEWS) — Project Management Specialists (SOC 13-1082)](https://www.bls.gov/oes/current/oes131082.htm)
