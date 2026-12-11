# 04 — Joint Use & Make-Ready Coordinator Breakdown
**Role Benchmark:** Joint Use Coordinator / Pole Attachment Specialist ($48,000–$85,000/yr US)  
**Core Problem:** Aerial fiber builds stall for months because 4 different utilities have to move wires on shared poles in exact order—and nobody sees which 5 stalled tickets are blocking 12 miles of route.  
**Incumbent Benchmark:** **Katapult Pro**, Alden One, NJUNS

---

## 1. The Main Point (Plain English)

**The job:** Before a fiber crew can hang cable on shared utility poles, the power company and existing wire owners have to inspect each pole and move their lines in strict order. A Joint Use Coordinator spends all day checking **NJUNS**, **Katapult Pro**, **Alden One**, and utility email chains to figure out who is holding up which pole.

**What breaks:** A build can have 99% of its poles cleared and still sit at $0 revenue because 3 overdue handoffs buried in a 600-row ticket list are blocking miles of continuous cable—and nobody catches the missed legal deadline in time to escalate.

**What DayLabs automates:** Feed in the joint-use ticket export. Local software maps every pole's step-by-step handoff order, flags every overdue utility past federal or state deadlines, and ranks the exact handful of stalled poles holding up the most miles of buildable route—so one escalation call unblocks the whole corridor.

---

## 2. What It Looks Like (Before → After Demo)

### Before: 600 flat rows in a joint-use ticket export
```csv
ticket_id,route_id,pole_id,step_order,party,status,notified_date,sla_days,route_miles_blocked
NJ-8812,CORR-4,P-1094,1,Electric Co,Complete,2026-07-01,30,6.4
NJ-8812,CORR-4,P-1094,2,Legacy Telco,Open,2026-09-04,30,6.4
NJ-8812,CORR-4,P-1094,3,Cable MSO,Waiting,None,30,6.4
NJ-8845,CORR-4,P-1102,1,Electric Co,Open,2026-09-25,30,6.4
NJ-8901,CORR-9,P-2210,1,Electric Co,Complete,2026-09-01,30,0.8
```

### After: What DayLabs outputs for the coordinator's Monday morning standup (`2026-10-23`)
| Priority | Ticket / Pole | Bottleneck Owner | Gate | Days Overdue | Route Impact | Recommended Action |
|---|---|---|---|---|---|---|
| **#1** | `NJ-8812` / `P-1094` | Legacy Telco (Step 2 of 3) | **STOP** | **+19 days past 30d FCC SLA** | **Blocks 6.4 mi (`CORR-4`)** | Issue FCC 47 CFR § 1.1411 self-help / OTMR escalation notice today. |
| **#2** | `NJ-8845` / `P-1102` | Electric Co (Step 1 of 2) | **WARN** | **Day 28 of 30d SLA** | **Blocks 6.4 mi (`CORR-4`)** | Send 48-hr pre-expiry ping; blocks same corridor as `P-1094`. |
| **#3** | `NJ-8901` / `P-2210` | Clear (Ready to Attach) | **PASS** | On time | `0.8 mi` (`CORR-9`) | Release `CORR-9` to aerial construction crew immediately. |

**Result:** Instead of chasing 200 tickets in random order, the coordinator sees immediately that **just 2 poles (`P-1094` and `P-1102`) are holding up 6.4 miles of revenue-generating fiber**—and has the exact statutory deadline to escalate them.

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** Joint Use Coordinators typically earn **$48,000–$72,000/yr** (averaging ~$57,000/yr on ZipRecruiter US benchmarks), with Senior Joint Use Specialists managing multi-utility pole-attachment programs earning **$75,000–$85,000+/yr** (and Joint Use Engineers exceeding $100k).
- **What job postings explicitly ask for:** Managing pole attachment applications through FCC, NESC, and utility-owner rules; tracking multi-party make-ready handoffs in **NJUNS**, **Katapult Pro**, and **Alden One**; reviewing Pole Loading Analysis (PLA) packages (SPIDAcalc, O-Calc, PoleForeman); and chasing electric utilities and third-party attachers to clear denials.
- **Public regulatory timelines governing the bottlenecks:**
  - **FCC Pole Attachment Rules (47 CFR § 1.1411):** Explicit federal timelines for application completeness review (**10 business days**), engineering survey (**45 days** for regular orders; **60 days** for larger orders), itemized cost estimate (**14 days**), and make-ready completion (**30 days** in the communications space for regular orders or **75 days** for larger orders; **90 days** above the communications/power space or **135 days** for larger orders), plus **One-Touch Make-Ready (OTMR)** and self-help remedies when utilities or existing attachers miss deadlines.
  - **Why critical-path ranking matters:** On a 10-mile aerial fiber build, 99% of poles can be clear while **3 stalled poles** prevent continuous strand pulling and splicing—keeping the entire build's revenue stuck at $0.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Telecom Leaders: **Katapult Pro, Alden One, and NJUNS**
- **What they got right:**
  - **Katapult Pro** revolutionized field pole collection and photogrammetry—turning pole photos into calibrated height measurements, make-ready specs, and automated FCC shot-clock tracking for OSP teams.
  - **NJUNS** (National Joint Utilities Notification System) and **Alden One** act as the shared notification rail so electric utilities and attachers can pass sequential transfer tickets back and forth.
- **Where the gap still is:**
  1. **Cross-system blindness:** A contractor building across 3 utilities often juggles NJUNS for Utility A, Alden for Utility B, email/PDFs for a rural electric co-op, and Smartsheet for their own construction schedule. None of those portals rank blockers across the *contractor's* actual buildable revenue corridors.
  2. **Passive ticket queues:** NJUNS logs when Step 2 is open—it does not automatically prioritize which overdue step unlocks the most route miles or generate the formal statutory notice packet when a deadline hits.

---

## 5. How DayLabs Runs It

1. **Unified Ticket Snapshot:** Pull exports from NJUNS, Katapult, Alden, or local utility spreadsheets into one clean local dependency table keyed by `route_id -> pole_id -> step_order`.
2. **Deterministic SLA & Critical-Path Math:** Pure code calculates exact elapsed days against FCC § 1.1411 (or state PUC) rules, identifies which steps are legally eligible for escalation/self-help, and sums the exact route miles blocked by each stalled party.
3. **Bottleneck Leaderboard:** Outputs a ranked "Top 10 Blockers" list grouped by utility owner—so one phone call to a utility manager clears the exact 6 poles holding up next month's construction schedule.
4. **Auto-Drafted Escalation Packets (Human-Sent):** Pre-fills polite, date-stamped escalation emails with ticket IDs and statutory dates for the coordinator to review and send.

---

## 6. How This Exact Blueprint Translates to Other Businesses

Any business stuck waiting on **sequential third-party handoffs where one delay bleeds cash** runs the exact same dependency engine:

- **Import, Customs & Port Drayage (Logistics Coordinator):** Tracks Vessel Arrival → Customs Release → FDA/USDA Hold → Terminal Pickup so teams attack the exact container about to trigger **$150–$350/day port demurrage and chassis detention**.
- **Real Estate Title, Escrow & Commercial Leasing (Transaction Coordinator):** Maps Lender → Appraisal → Title Curative → HOA Estoppel → County Recording to surface the exact 1 stalled dependency putting a closing date at risk.
- **Commercial EV Charging & Solar Interconnection (Interconnection Manager):** Tracks utility transformer upgrades, switchgear lead times, city electrical inspections, and Permission to Operate (PTO) across multi-site rollouts.
- **Healthcare Prior Authorization & Referral Ops:** Tracks Payer → Lab → Specialist → Pharmacy handoffs so stalled patient authorizations get escalated before appointment cancellations.

---

## Sources

- [eCFR — 47 CFR § 1.1411 (Timeline for Access to Utility Poles & One-Touch Make-Ready)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-1/subpart-J/section-1.1411)
- [Cornell LII — 47 CFR § 1.1411 Full Text](https://www.law.cornell.edu/cfr/text/47/1.1411)
- [Katapult Engineering — Katapult Pro Joint Use & Pole Attachment Platform](https://www.katapultengineering.com/)
- [NJUNS — National Joint Utilities Notification System](https://web.njuns.com/)
- [Alden Systems — Alden One Joint Use Management Platform](https://www.aldensys.com/)
- [ZipRecruiter — Joint Use Coordinator Jobs & Salary Benchmarks (US)](https://www.ziprecruiter.com/Jobs/Joint-Use-Coordinator)
- [U.S. Bureau of Labor Statistics (OEWS) — Project Management Specialists (SOC 13-1082)](https://www.bls.gov/oes/current/oes131082.htm)
