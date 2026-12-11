# 03 — Billing & Unit-Reconciliation Specialist Breakdown
**Role Benchmark:** Telecom Billing Specialist / Project Controls Analyst ($48,000–$80,000/yr US)  
**Core Problem:** Crews report daily production in messy sheets, subcontractors send invoices using mismatched unit codes, and billing teams miss unbilled work or overpay subs before SAP/ERP posting.  
**Incumbent Benchmark:** **Loop** ($95M Series C freight audit), **Cass Information Systems**

---

## 1. The Main Point (Plain English)

**The job:** Telecom construction pays by **unit codes**—dollars per foot of bore, per handhole set, per splice burned. Every week, a billing specialist sits in Excel matching three messy files by hand: what the crew actually built, what the contract rate card pays, and what the subcontractor invoiced.

**What breaks:** Duplicate footage slips through, unapproved adders get paid, completed units never get billed to the prime client, and one bad line item gets an entire invoice kicked back for 30–60 days.

**What DayLabs automates:** Field production logs, contract rate cards, and subcontractor bills run inside one connected reconciliation workflow. Plain, exact math checks every line item in milliseconds, blocking overbills and duplicates while catching missed revenue *before* a check goes out or an invoice is sent, so the billing specialist only reviews the real exceptions.

---

## 2. What It Looks Like (Before → After Demo)

### Before: Three mismatched spreadsheets sitting in Excel
- **Field Production Log:** `WO-902 | Crew B | UG-BORE-2IN | 1,240 ft` and `WO-902 | Crew B | HH-24X36 | 2 ea`
- **Contract Rate Card:** `UG-BORE-2IN = $18.50/ft`, `UG-BORE-ROCK = $42.00/ft`, `HH-24X36 = $650.00/ea`
- **Subcontractor Invoice:**
  - `WO-902 | UG-BORE-ROCK | 1,240 ft | $52,080.00` (billed rock rate with no rock bore log)
  - `WO-902 | UG-BORE-2IN | 1,240 ft | $22,940.00` (duplicate footage claim on same work order)
  - *(Missing: `HH-24X36` × 2 = $1,300 never billed to prime client!)*

### After: What DayLabs outputs in 12ms
| Work Order | Variance Type | Gate | Billed vs. Verified | Dollar Impact | Exact Evidence |
|---|---|---|---|---|---|
| `WO-902` | **Unapproved Rock Adder** | **STOP** | `$42.00/ft` billed vs. `$18.50/ft` logged | **+$29,140 overbill** | Field log shows standard `UG-BORE-2IN`; no signed rock-adder change order attached. |
| `WO-902` | **Duplicate Footage** | **STOP** | `2,480 ft` total billed vs. `1,240 ft` built | **+$22,940 duplicate** | Same `WO-902` station range claimed on two invoice lines. |
| `WO-902` | **Unbilled Revenue** | **WARN** | `0 ea` billed to client vs. `2 ea` set | **-$1,300 missed rev** | Field log confirms 2 × `HH-24X36` installed; missing from draft client invoice. |
| **Summary** | **Audit Complete** | **HELD** | 1 of 3 lines clean | **$52,080 blocked / $1,300 recovered** | Hold sub pay-app; add `HH-24X36` to client invoice batch. |

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** U.S. BLS OEWS reports a median wage of **$48,500/yr** (mean **$51,070/yr**, 90th percentile **$67,710/yr**) for Billing and Posting Clerks nationally, while technical Telecom Billing Analysts and construction Project Controls Analysts typically earn **$55,000–$80,000/yr** (with senior project controls leads exceeding $95k), working almost exclusively in Excel (`VLOOKUP`/pivot reconciliations), Smartsheet, and SAP/ERP billing modules.
- **What job postings explicitly ask for:** Validating field construction output (footage, quantities, material rate codes); reconciling field production reports and redlines against customer work orders; preventing subcontractor over-billing; and maintaining audit-ready records for disputed charges.
- **Why this is pure bottom-line margin:**
  - In unit-price contracting, net margins often sit between **8% and 15%**. A single 2%–3% leakage rate from unbilled units, unapproved adders, or duplicate sub invoices wipes out **20%–30% of net profit**.
  - On the client side, submitting an inaccurate invoice triggers a full invoice rejection, pushing cash collection out another 30–60 days.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Logistics Proof: **Loop** and **Cass Information Systems**
Freight shipping has the exact same problem as telecom unit billing (messy rate cards, fuel surcharges, detention adders, duplicate bills)—and two major companies prove both the market value and the exact right architecture:

- **Loop (AI-native freight audit, $95M Series C):** Announced a **$95M Series C in April 2026** (co-led by Valor Equity Partners and the Valor Atreides AI Fund) to scale its Logistics Data Platform, which grew out of automated freight audit and payment—digitizing messy carrier contracts, auditing invoices against contracted tariffs, coding GL entries, and routing exceptions.
- **Cass Information Systems (Enterprise freight & utility payment leader):** Explicitly distinguishes AI data extraction from financial approval—anchoring freight audit in **deterministic validation rules** ("valid isn't the same as accurate") to protect its **"three-legged stool"** of shippers, carriers, and payment partners. Cass avoids letting autonomous AI rubber-stamp financial payouts because deterministic arithmetic and strict controls are what stop duplicate and erroneous payments.
- **Where the gap still is:**
  - Giant freight platforms serve Fortune 500 shippers with $50M+ annual freight spend; mid-sized telecom contractors, civil builders, and specialty service companies are still doing 100% of unit-code reconciliation by hand in Excel every Thursday night.

---

## 5. How DayLabs Runs It

1. **Contract Rate Card as Source of Truth:** Lock each project's contracted unit codes, approved rates, retainage percentages, and required proof rules (e.g., "rock bore requires signed field ticket") in a clean versioned table.
2. **Optional Edge Parsing:** If subcontractors send PDF invoices or emailed field sheets, OCR/AI extracts the line items into structured rows—with every extracted number linked back to the source line.
3. **Deterministic 3-Way Match:** Pure code cross-checks **Field Production × Contract Rate Card × Subcontractor/Client Invoice**—flagging duplicate station ranges, rate mismatches, missing change-order numbers, and unbilled completed units.
4. **Exception-Only Human Approval:** The billing specialist never re-checks the 92% of clean lines—they only review the 8% flagged with exact dollar variances, approve or dispute with one click, and export an ERP/SAP-ready CSV.

---

## 6. How This Exact Blueprint Translates to Other Businesses

Any business that bills or pays by **contracted unit rates + field logs** runs this exact engine:

- **Freight Audit & Pay (3PLs & Mid-Size Shippers):** Matches carrier freight bills against contracted lane tariffs, fuel surcharge tables, and approved accessorials before AP pays.
- **Staffing Agencies & Oilfield / Field Services:** Reconciles daily field tickets and crew timecards against Master Service Agreement (MSA) labor classifications, overtime multipliers, and per-diem rules.
- **Healthcare & Specialty Clinics (Medical Billing Audit):** Cross-checks rendered procedure logs against payer fee schedules and coding edit rules to catch under-coded claims and stop avoidable denials before submission.
- **Civil & Utility General Contractors (Pay Apps):** Automates AIA G702/G703 schedule-of-values verification against inspector quantity logs before releasing monthly progress payments.

---

## Sources

- [Loop — Loop Raises $95M Series C to Scale Its AI Platform Across the Supply Chain (April 2026)](https://www.loop.com/article/loop-raises-95m-series-c-to-scale-its-ai-platform-across-the-supply-chain)
- [Cass Information Systems — AI in Freight Payments: Deterministic Validation & the Three-Legged Stool](https://www.cassinfo.com/executive-insights/ai-in-freight-payments)
- [U.S. Bureau of Labor Statistics (OEWS) — Billing and Posting Clerks (SOC 43-3021)](https://www.bls.gov/oes/current/oes433021.htm)
- [ZipRecruiter — Telecom Billing Analyst Pay & Role Benchmarks (US)](https://www.ziprecruiter.com/Jobs/Telecom-Billing-Analyst)
