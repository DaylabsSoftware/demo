# 05 — Subcontractor Compliance & Onboarding Coordinator Breakdown
**Role Benchmark:** Subcontractor Compliance / Vendor Administrator ($50,000–$75,000/yr US)  
**Core Problem:** General contractors dispatch crews or release AP checks to subcontractors whose license, surety bond, or insurance quietly expired—exposing the prime contractor to stop-work orders and severe legal liability.  
**Incumbent Benchmark:** **TrustLayer**, **myCOI** (now illumend)

---

## 1. The Main Point (Plain English)

General contractors hire dozens of smaller crews to dig trenches, pull fiber, and patch streets. Before a subcontractor steps onto a job site—or gets a Friday check—someone has to confirm their state license is active, their trade class fits the work, their surety bond hasn't been cancelled, and their General Liability, Auto, and Workers' Comp insurance haven't expired. Most mid-size contractors still track those dates by hand in Excel or Smartsheet, so a quiet lapse slips through until someone gets hurt on site, a city inspector halts the job, or a workers' comp claim lands on the prime contractor.

**What DayLabs automates:** Before crews roll out or Friday checks get cut, an automated pre-flight check matches your vendor roster and payout batch against public state license records and extracted insurance dates—holding any lapsed vendor with the exact missing item cited so your team resolves it before money or crews leave the yard.

---

## 2. What It Looks Like (Before → After Demo)

### Before: Weekly AP payout batch + vendor tracker
```csv
vendor_id,company,trade_work,payout_usd,coi_gl_expiry,wc_expiry,license_no
SUB-14,Valley Bore LLC,underground_civil,48200,2027-03-01,2026-09-15,CA-998120
SUB-22,Sierra Fiber Inc,aerial_splice,31500,2026-11-30,2026-11-30,CA-884210
SUB-31,Delta Traffic Co,traffic_control,12400,2026-10-01,2027-02-01,CA-771005
```
*(Cross-checked against public state license master export: `CA-884210` shows `STATUS: SUSPENDED - BOND EXPIRED 2026-10-02`.)*

### After: What DayLabs outputs before the Friday ACH check run
| Vendor | Pending Payout | Gate | Exact Compliance Defect | Liability / Rule Citation | Action |
|---|---|---|---|---|---|
| `Valley Bore LLC` | `$48,200` | **STOP** | Workers' Comp policy expired `2026-09-15` (27 days ago). | CA Labor Code § 2750.5 (Statutory Employer Risk) | Hold ACH; block field dispatch until renewed ACORD COI received. |
| `Sierra Fiber Inc` | `$31,500` | **STOP** | State license `CA-884210` suspended on `2026-10-02` (surety bond lapsed)—even though COI dates look valid! | CA B&P Code § 7031 / Public State License Master | Hold ACH; internal spreadsheet missed mid-term state suspension. |
| `Delta Traffic Co` | `$12,400` | **WARN** | General Liability COI expired 11 days ago (`2026-10-01`). | MSA Insurance Endorsement Clause | Hold payout; send automated 1-click renewal notice to broker. |

**Result:** Catches **$92,100 in non-compliant payouts**—including a **mid-term state license suspension** that a static COI expiration spreadsheet would never have seen.

---

## 3. The Actual Data Backing It Up

- **What companies pay for this seat:** Subcontractor Coordinators and Vendor Compliance Admins typically earn **$50,000–$75,000/yr** (broader U.S. Compliance Officers tracked under BLS SOC 13-1041 span higher bands in regulated industries), spending their week chasing brokers for updated ACORD 25 PDFs, re-keying policy dates into Smartsheet/Excel, and double-checking weekly AP pay runs.
- **What job postings explicitly ask for:** Onboarding and vetting telecom subcontractors; maintaining MSA, safety certification, and insurance compliance trackers in Smartsheet/Excel; and confirming active credentials before releasing vendor payments in SAP or ERP.
- **Why this risk is existential (public statutes & registries):**
  - Under **California Business & Professions Code § 7031**, a contractor must be duly licensed *at all times* during performance—an unlicensed contractor is barred from suing to collect payment (§ 7031(a)) and can be forced to disgorge 100% of compensation already paid (§ 7031(b)).
  - Under **California Labor Code § 2750.5**, holding a valid contractor's license is a mandatory condition for independent contractor status in licensed trades; hiring an unlicensed or lapsed subcontractor can make the **prime contractor legally liable as the statutory employer** for workers' comp injuries, payroll taxes, and wage claims.
  - Public licensing boards—such as California's **CSLB Public Data Portal** (which publishes free bulk License Master, Personnel, and Workers' Comp datasets), California's **DIR Public Works Contractor Registration** (annual June 30 renewal cycle), and **FMCSA SAFER** for motor carriers—publish free official status records, yet many contractors only verify a sub once a year at onboarding and miss mid-term bond cancellations or suspensions.

---

## 4. How Big Companies Are Already Doing Pieces of This (And Where the Gap Is)

### The Insurance Compliance Leaders: **TrustLayer** and **myCOI** (now illumend)
- **What they got right:** Platforms like **TrustLayer** and **myCOI** (transitioning to **illumend**) built automated document workflows specifically for COI and vendor compliance—reading ACORD forms and W-9s automatically, extracting policy limits and expiration dates, catching coverage gaps, and nudging brokers before policies expire.
- **Where the gap still is:**
  1. **A COI PDF ≠ Live Public License/Bond Status:** A subcontractor can hand you an ACORD 25 PDF with next year's expiration date and still lose their surety bond or state contractor license two weeks later. Catching that requires cross-joining **official public registry snapshots** against your live vendor list.
  2. **Disconnected from the actual payout button:** Many mid-size contractors still pay subs out of QuickBooks, Sage, or SAP without a hard pre-flight gate running automatically against the exact Friday ACH batch CSV.

---

## 5. How DayLabs Runs It

1. **Automated Document Extraction at the Edge:** When a broker emails a new ACORD 25 COI or bond PDF, OCR/AI parses carrier, policy number, limits, additional-insured wording, and expiration dates into structured fields—keeping the source line visible for quick human review.
2. **Public Registry Cross-Join:** Deterministic code matches every vendor's license or authority number against official public state/federal license snapshots to catch mid-term suspensions or bond cancellations.
3. **Hard Pre-Dispatch & Pre-AP Gate:** Before weekly AP checks or Monday crew dispatch go out, the compliance gate runs automatically against the payout batch, giving every vendor an instant `STOP / WARN / PASS` verdict with the exact rule or policy defect cited.
4. **30 / 14 / 7-Day Auto-Chasers:** Drafts ready-to-send renewal reminders to the vendor and their insurance broker *before* a policy lapses, preventing last-minute Friday payout fights.

---

## 6. How This Exact Blueprint Translates to Other Businesses

This exact **Credential + Public Registry + Payout/Dispatch Gate** applies directly across high-liability industries:

- **Freight Brokers & 3PLs (Carrier Compliance):** Cross-checks every carrier's USDOT/MC number against public **FMCSA SAFER** operating authority, safety ratings, and insurance filings before tendering a load—stopping unauthorized dispatch and double-brokering exposure.
- **Healthcare & Travel Nursing Staffing (Credentialing Specialist):** Tracks clinician state licenses, DEA registrations, malpractice insurance, BLS/ACLS certs, and background checks—blocking shift scheduling automatically before an expired credential hits a hospital floor.
- **Commercial Property Management & Multi-Unit Franchises:** Enforces vendor COI, W-9, and additional-insured endorsements across 50+ buildings and hundreds of HVAC, janitorial, and landscaping vendors before cutting checks.
- **Public Works & Prevailing-Wage Contractors:** Cross-checks state public-works contractor registration (such as CA DIR registration before the June 30 renewal cutoff) and certified payroll filings before approving sub pay-apps.

---

## Sources

- [California Business & Professions Code § 7031 (Unlicensed Contractor Bar & Disgorgement)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=7031)
- [California Labor Code § 2750.5 (Licensed Trade Independent Contractor Presumption)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=2750.5)
- [California Contractors State License Board (CSLB) — Public Data Portal](https://www.cslb.ca.gov/onlineservices/dataportal/)
- [California DIR — Public Works Contractor Registration](https://www.dir.ca.gov/public-works/contractors.html)
- [FMCSA — SAFER System (Company Snapshot & Operating Authority)](https://safer.fmcsa.dot.gov/)
- [TrustLayer — Automated Insurance & Vendor Compliance Platform](https://trustlayer.io/)
- [myCOI (illumend) — Certificate of Insurance Compliance Tracking](https://www.mycoitracking.com/)
- [U.S. Bureau of Labor Statistics (BLS) — OEWS Compliance Officers (SOC 13-1041)](https://www.bls.gov/oes/current/oes131041.htm)
