# 02 — Fiber Closeout Coordinator Breakdown
**Role Benchmark:** Fiber Closeout Coordinator / Construction Closeout Specialist ($50,000–$94,000/yr US)  
**Core Problem:** Field crews finish the build, submit a messy folder of photos, redlines, and test files—and the carrier rejects the closeout package, freezing final payment for 30–90 days.  
**Incumbent Benchmark:** Accruent Siterra, Procore (plus Norfield for 811 locate ticket closeouts)

---

## 1. The Main Point (Plain English)

**The job:** In fiber construction, finishing the build does not get you paid—getting the **Closeout Package (COP)** approved gets you paid. A closeout coordinator spends hours opening field zip folders to check that every splice photo is present and GPS-tagged at the right site, every fiber test passes spec, and the redline drawing is signed before uploading to the carrier portal.

**What breaks:** Miss one restoration photo or one out-of-spec splice reading and the carrier kicks back the whole package weeks later—freezing final payment and forcing a truck roll back to the job site.

**What DayLabs automates:** Before a coordinator opens a single folder or uploads to a portal, local software scans the entire closeout directory in seconds, checks every required photo, GPS tag, sign-off, and fiber test reading, flags exact defects while the crew is still nearby, and seals the passing packet with a verifiable digital fingerprint.

---

## 2. What It Looks Like (Before → After Demo)

### Before: What the field crew drops at 5:30 PM on Friday
```text
Closeout_Job_4418/
├── as_built_redline.pdf          (missing PE/field sign-off date)
├── photos/
│   ├── HH-01_open.jpg            (GPS metadata stripped; taken 400m from site)
│   ├── HH-01_closed.jpg          (valid)
│   ├── SPLICE_TRAY_01.jpg        (valid)
│   └── [MISSING: HH-02_restoration.jpg]
└── tests/
    ├── FIBER_01_1550nm.sor       (0.18 dB splice loss — PASS)
    └── FIBER_02_1550nm.sor       (0.41 dB splice loss — EXCEEDS 0.30 dB SPEC)
```

### After: What DayLabs outputs before carrier upload
| Check Item | Gate | Exact Finding | Spec Reference | Fix Required |
|---|---|---|---|---|
| `HH-02_restoration.jpg` | **STOP** | Required surface-restoration photo missing for Handhole `HH-02`. | Carrier COP Checklist §4.2 | Request photo from field lead before leaving site. |
| `FIBER_02_1550nm.sor` | **STOP** | Measured splice loss `0.41 dB` exceeds maximum `0.30 dB` threshold. | ANSI/TIA-568 / Telcordia SR-4731 `.sor` Spec | Re-burn splice on Fiber 02 and re-run OTDR trace. |
| `HH-01_open.jpg` | **WARN** | Photo EXIF GPS coordinates missing or outside 50m geofence tolerance. | Field Photo Proof Spec | Confirm photo matches `HH-01` or re-shoot with location enabled. |
| `as_built_redline.pdf` | **WARN** | Sign-off date field blank on title block. | As-Built Submittal Standard | Add crew foreman signature/date before portal upload. |
| **Packet Hash** | **HELD** | Manifest seal withheld until 2 `STOP` defects are cleared. | Tamper-Evident Custody Log | Re-run audit after fixes → generates signed closeout sheet. |

**Result:** The defects get caught **while the crew is still in the same town**, not 3 weeks later when the carrier rejects the invoice and forces a costly re-mobilization.

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** Telecom Closeout Coordinators and field QA admins typically earn **$50,000–$75,000/yr**, while dedicated Telecommunications Closeout Specialists and PMO closeout leads managing dark-fiber acceptance packages earn **$59,000–$94,000+/yr** (averaging ~$79,000/yr on ZipRecruiter US benchmarks).
- **What job postings explicitly ask for:** Collecting, auditing, and compiling redline drawings, as-builts, splicing logs, OTDR test results, pole attachment data, and photo logs; uploading closeout packages into **Siterra**, **Procore**, or carrier portals (and closing out 811 locate tickets in systems like **Norfield**); reconciling material usage and closeout billing discrepancies to unlock final project acceptance.
- **Real technical standards that govern fiber closeout acceptance:**
  - **ANSI/TIA-568 (TIA-568.3) Splice Loss Budget:** Sets **0.3 dB** as the maximum allowable attenuation per fiber splice (fusion or mechanical), with carrier specs often tightening fusion splice targets to 0.10–0.15 dB.
  - **Telcordia SR-4731 (`.sor` OTDR File Format):** The universal binary standard used by field OTDRs (EXFO, Viavi) to store trace data, event tables, wavelengths, and splice-loss readings—meaning a deterministic script can parse `.sor` loss values directly instead of relying on screenshots.
- **Why rejected closeouts hurt so badly (cash-flow math):**
  - Final construction invoices and retainage (typically **5%–10% of total project value**) cannot be released until the Closeout Package passes QA.
  - Sending a two-person splice/civil truck back to a site 30 miles away just to take one missing restoration photo or re-test one fiber strand easily burns **$1,500–$3,500** in lost crew time and delays a $50k–$250k receivable by another 30-day billing cycle.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Telecom & Construction Status Quo: **Siterra, Procore, and Norfield**
- **What they got right:** Platforms like **Accruent Siterra** and **Procore** give asset owners and prime contractors a structured central repository to track milestones, store closeout checklists, and archive as-built history (while **Norfield** handles 811 locate and damage-prevention ticket closeouts).
- **Where the gap still is:**
  1. **They are portals, not pre-flight inspectors:** They accept uploads and let a human reviewer reject them days or weeks later—they rarely catch a missing photo, a stripped GPS coordinate, or an out-of-spec `.sor` test file *on the subcontractor's machine before upload*.
  2. **Cross-file mismatches slip through:** A portal might see that "a PDF was uploaded" and mark the row green, while the splice loss inside the OTDR file fails spec or the photo is from the wrong street corner.
  3. **No chain-of-custody proof:** When a dispute hits 6 months later ("did the crew really restore that sidewalk?"), teams dig through text messages instead of pulling a single SHA-256 hashed proof sheet tying photos, coordinates, timestamps, and test files together.

---

## 5. How DayLabs Runs It

1. **Client Spec as a Config Checklist:** Each carrier or GC's closeout rules (required filenames/categories, GPS radius tolerance, max splice dB loss, required sign-off pages) are stored as a plain, auditable checklist config.
2. **Deterministic Folder & Metadata Inspection:** Local software reads every file in the closeout folder—checking presence, naming, image EXIF GPS/timestamps, PDF page/signature presence, and structured `.sor`/test thresholds.
3. **Optional Edge Vision/OCR Check:** Only when needed, a targeted vision or OCR pass reads handwritten redline notes or flags blurry/unusable photos—never overriding hard deterministic pass/fail thresholds.
4. **Tamper-Evident Proof Sheet:** Once all `STOP` defects are fixed, the tool outputs a clean, single-page HTML/PDF closeout cover sheet plus a SHA-256 hash manifest ready to drop straight into Siterra, Procore, or the carrier's portal.

---

## 6. How This Exact Blueprint Translates to Other Businesses

Every high-ticket industry where **final payment waits on a proof binder** runs this exact same loop:

- **Commercial General Contractors (Project Engineer / Closeout Admin):** Audits subcontractor O&M manuals, warranties, lien waivers, and inspection sign-offs before submitting the final closeout binder to unlock **10% contract retainage**.
- **Roofing & Insurance Restoration Contractors (Supplement Coordinator):** Verifies before/during/after roof photos, measurements, shingle-match reports, and code citations before sending a claim supplement to the insurance adjuster—cutting rejection loops.
- **Aerospace, Medical & Precision Machine Shops (QA / Document Control):** Audits First Article Inspection (FAI) packets, Material Test Reports (MTRs), and heat-lot traceability certs against purchase-order requirements before a shipment leaves the dock.
- **Freight Factoring & Logistics (Billing / POD Clerk):** Checks that every Bill of Lading (BOL), signed Proof of Delivery (POD), lumper receipt, and rate confirmation is complete and legible before submitting to a factoring company or shipper so payment clears in 24 hours instead of stalling.

---

## Sources

- [The Fiber Optic Association (FOA) — Estimating Fiber Optic Link Loss & Splice Loss Standards (0.3 dB max)](https://www.thefoa.org/tech/loss-est.htm)
- [FOA / NECA 301 — Standard for Installing and Testing Fiber Optic Cables](https://www.thefoa.org/tech/ref/1pstandards/NECA301-16_P.pdf)
- [Viavi Solutions — Viewing OTDR `.sor` (Telcordia SR-4731) Files on PC](https://www.viavisolutions.com/en-us/support/knowledge-base/solution/viewing-otdr-files-pc)
- [Accruent Siterra — Telecom Site & Project Closeout Management](https://www.accruent.com/products/siterra)
- [Procore — Construction Project Closeout Guide](https://www.procore.com/library/construction-closeout)
- [Norfield Development Partners — Utility Damage Prevention & 811 Ticket Closeout](https://norfielddp.com/)
- [ZipRecruiter — Telecommunications Closeout Specialist Jobs & Pay Benchmarks (US)](https://www.ziprecruiter.com/Jobs/Telecommunications-Closeout-Specialist)
- [U.S. Bureau of Labor Statistics (OEWS) — Project Management Specialists (SOC 13-1082)](https://www.bls.gov/oes/current/oes131082.htm)
