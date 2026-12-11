/* DayLabs Software: Operational Role Breakdowns Showcase
 * Strictly DOM-safe: builds all nodes via createElement, textContent,
 * setAttribute, and replaceChildren. Zero external dependencies.
 */

(function () {
  "use strict";

  const GATE_META = {
    STOP: { cls: "gate-stop", plain: "FIX BEFORE SENDING" },
    WARN: { cls: "gate-warn", plain: "ACT TODAY" },
    PASS: { cls: "gate-pass", plain: "GOOD TO GO" },
    HELD: { cls: "gate-held", plain: "HOLD UNTIL FIXED" }
  };

  const VALID_SCALES = ["100", "112.5", "125"];
  const REPO_BASE = "https://github.com/DaylabsSoftware/demo";

  const HASH_MAP = {
    permitting: { id: "01", mode: "telecom" },
    "3pl": { id: "01", mode: "mirror" },
    closeout: { id: "02", mode: "telecom" },
    "gc-closeout": { id: "02", mode: "mirror" },
    billing: { id: "03", mode: "telecom" },
    freight: { id: "03", mode: "mirror" },
    "joint-use": { id: "04", mode: "telecom" },
    demurrage: { id: "04", mode: "mirror" },
    compliance: { id: "05", mode: "telecom" },
    "carrier-gate": { id: "05", mode: "mirror" },
    estimating: { id: "06", mode: "telecom" },
    roofing: { id: "06", mode: "mirror" },
    yard: { id: "07", mode: "telecom" },
    jobshop: { id: "07", mode: "mirror" }
  };

  const ROLE_HASHES = {
    "01": { telecom: "permitting", mirror: "3pl" },
    "02": { telecom: "closeout", mirror: "gc-closeout" },
    "03": { telecom: "billing", mirror: "freight" },
    "04": { telecom: "joint-use", mirror: "demurrage" },
    "05": { telecom: "compliance", mirror: "carrier-gate" },
    "06": { telecom: "estimating", mirror: "roofing" },
    "07": { telecom: "yard", mirror: "jobshop" }
  };

  function hashForState(roleId, mode) {
    const entry = ROLE_HASHES[roleId] || ROLE_HASHES["01"];
    return mode === "mirror" ? entry.mirror : entry.telecom;
  }

  function updateUrlHash(roleId, mode) {
    const slug = hashForState(roleId, mode);
    try {
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", "#" + slug);
      } else {
        window.location.hash = slug;
      }
    } catch (_err) {
      // Ignore history restrictions on file:// or sandboxed origins.
    }
  }

  function isLocalPreview(loc) {
    const current = loc || window.location;
    const proto = current.protocol || "";
    const host = (current.hostname || "").toLowerCase();
    const pathname = current.pathname || "";
    return (
      proto === "file:" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "[::1]" ||
      /^\d+\.\d+\.\d+\.\d+$/.test(host) ||
      pathname.indexOf("/docs/") !== -1
    );
  }

  function resolveRepoHref(relPath, loc) {
    if (isLocalPreview(loc)) {
      return relPath;
    }
    const clean = String(relPath || "").replace(/^(?:\.\.\/)+/, "");
    if (!clean || clean === "README.md") {
      return REPO_BASE;
    }
    return REPO_BASE + "/blob/main/" + clean;
  }

  function hydrateStaticRepoLinks() {
    const links = document.querySelectorAll("a[data-repo-href]");
    for (let i = 0; i < links.length; i += 1) {
      const rel = links[i].getAttribute("data-repo-href");
      if (rel) {
        links[i].setAttribute("href", resolveRepoHref(rel));
      }
    }
  }

  const BREAKDOWNS = [
    {
      id: "01",
      slug: "01-permitting-coordinator",
      shortTitle: "Permitting Coordinator",
      fullTitle: "Permitting Coordinator",
      salaryShort: "$50k–$81k/yr",
      salaryBand: "$50,000–$81,000/yr US",
      markdownHref: "../../breakdowns/01-permitting-coordinator.md",
      hiringTitle: "Permitting Coordinator ($50k–$81k/yr)",
      hiringRoleNote: "Tracks city permits, paperwork checklists, and review deadlines.",
      dailyHeadache:
        "Copying dates and city comments by hand between municipal portals, email chains, and disconnected trackers, where one missing drawing or expired bond sends a job back to the end of a 60-day line while a $3,000/day crew waits.",
      dayOneChange:
        "Replace scattered manual trackers with one private permitting workflow built around your exact city rules: missing drawings, expired bonds, and overdue statutory clocks get flagged automatically at intake before anything goes to the city.",
      incumbents: ["3E (Chemical Compliance)", "Accruent Siterra", "Legacy Trackers"],
      incumbentRight:
        "3E (~5,000 enterprise customers across 160+ countries; Verisk carve-out valued at up to $950M) proved that turning messy regulations into structured checklists is a huge business, backed by MCP integrations and ISO/IEC 42001 certification. Accruent Siterra gives large teams shared tracking portals.",
      incumbentGap:
        "Enterprise systems like 3E sit behind Fortune 500 ERP contracts, local permitting spans thousands of different cities and highway agencies, and generic trackers do not stop someone from uploading an incomplete packet.",
      otherIndustries: [
        "3PL & Cold-Storage Yards (2-hr Detention)",
        "Commercial HVAC & Solar Permits",
        "Manufacturing & Lab Safety (EHS)",
        "Commercial Real Estate Approvals"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Permit Intake & Clock System: Before You Submit to the City",
          subtitle: "Validates every permit package directly against local municipal checklists and legal review clocks.",
          todaySteps: [
            { time: "8:00 AM", text: "Open 4 city portals, 30 email threads, and a 400-row manual tracker." },
            { time: "11:00 AM", text: "Eyeball fields by hand hoping every bond date, drawing, and review day looks right." },
            { time: "3 weeks later", text: "1 missed traffic plan or expired bond bounces the permit while a $3,000/day crew waits." }
          ],
          tomorrowSteps: [
            { time: "8:00 AM", text: "Open the private permitting workspace where all active sites sync automatically." },
            { time: "8:00:01 AM", text: "Every missing drawing, expired bond, and Day-60 legal deadline pops to the top." },
            { time: "8:05 AM", text: "Review 2 pre-drafted hold/escalation notices and click Approve, then spend the day clearing real field blockers." }
          ],
          inputLabel: "BEFORE: Raw permit records scattered across portals and trackers",
          inputTag: "4 sites · as of 2026-10-12",
          inputData:
            "site_id,city,work_type,submitted_date,mot_plan,pe_stamp,bond_expiry,status\n" +
            "FIB-104,City A,underground_bore,2026-10-01,missing,yes,2027-01-15,Ready to Submit\n" +
            "FIB-105,City B,small_cell_existing_pole,2026-08-10,yes,yes,2026-12-31,In City Review\n" +
            "FIB-106,City C,aerial_overlash,2026-10-12,yes,yes,2026-09-30,Ready to Submit\n" +
            "FIB-107,City A,underground_bore,2026-09-20,yes,yes,2027-03-01,In City Review",
          timingText: "Checked 4 sites in 4ms · Runs locally",
          savingsText: "30–60 day permit reset avoided · 1 overdue city review caught",
          resultSummary:
            "Instead of skimming 400 rows by hand hoping to spot a mistake, your coordinator fixes 2 missing items before uploading and escalates 1 overdue city review on the exact day the legal clock expires.",
          itemHeader: "Site",
          rows: [
            {
              item: "FIB-104",
              gate: "STOP",
              wrong: "Underground bore in public street has no Traffic Control (MOT) plan attached.",
              whyCost: "City rejects incomplete filing and resets the 30–60 day review clock.",
              citation: "Local Street Encroachment Checklist",
              action: "Hold upload; attach the traffic-control drawing first."
            },
            {
              item: "FIB-106",
              gate: "STOP",
              wrong: "Contractor surety bond expired 2026-09-30 (12 days before filing).",
              whyCost: "Automatic rejection and crew delay waiting on renewed paperwork.",
              citation: "Municipal Right-of-Way Bond Rule",
              action: "Block filing; request renewed bond certificate from Compliance."
            },
            {
              item: "FIB-105",
              gate: "WARN",
              wrong: "Small-cell review on an existing pole passed Day 60 on 2026-10-09.",
              whyCost: "Every extra week in city limbo stalls revenue and crew scheduling.",
              citation: "FCC 47 CFR § 1.6003 (60-day shot-clock)",
              action: "Send formal overdue-deadline notice to the city planner today."
            },
            {
              item: "FIB-107",
              gate: "PASS",
              wrong: "All required attachments present; Day 22 of the 60-day review window.",
              whyCost: "On schedule; no delay risk.",
              citation: "Standard Review Tracking",
              action: "No action needed."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Escalation & Filing Hold Notice",
            to: "City B Planning Desk · Internal Compliance Lead",
            subject: "Action Required: FIB-105 Day-60 FCC § 1.6003 Notice + Hold FIB-104 & FIB-106",
            bullets: [
              "ESCALATE (FIB-105): Submitted 2026-08-10; passed 60-day FCC 47 CFR § 1.6003 shot-clock on 2026-10-09. Requesting immediate issuance or written status.",
              "HOLD UPLOAD (FIB-104): Missing Traffic Control / MOT drawing. Routed back to CAD so City A doesn't reset the 30-day review clock.",
              "HOLD UPLOAD (FIB-106): Surety bond expired 2026-09-30. Requested renewed bond PDF from Compliance before filing."
            ],
            buttonLabel: "Approve & Send Notice (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for a 3PL Warehouse",
          heading: "Guard Shack Check: Before Carrier Detention Fees Hit",
          subtitle: "Same intake system applied to dock dwell time, trailer seals, and cold-storage temperatures.",
          todaySteps: [
            { time: "6:15 AM", text: "Guard shack logs arrivals on a clipboard and re-types trailer times into a tracker later." },
            { time: "8:30 AM", text: "Nobody notices Dock 2 is 12 minutes away from carrier detention or Dock 7 arrived warm." },
            { time: "End of month", text: "Surprise detention bills ($50–$63/hr avg) and a rejected cold-chain load hit profit." }
          ],
          tomorrowSteps: [
            { time: "6:15 AM", text: "Guard check-in sheet feeds the local dock checker automatically." },
            { time: "6:15:01 AM", text: "Seal mismatches, warm reefers (>40°F), and 108-min dwell warnings light up immediately." },
            { time: "6:18 AM", text: "Supervisor approves 1-click dock priority & QA hold, preventing surprise detention fees." }
          ],
          inputLabel: "BEFORE: What lands at the dock office today (Inbound truck log)",
          inputTag: "4 inbound loads",
          inputData:
            "load_id,dock,carrier,arrived_at,bol_seal,reefer_temp_f,dwell_mins,status\n" +
            "LD-401,Dock 4,Midwest Cold,06:10,mismatch,34.2,135,Waiting Unload\n" +
            "LD-402,Dock 7,Sunbelt Freight,07:05,verified,44.8,95,At Gate\n" +
            "LD-403,Dock 2,Valley Express,07:20,verified,35.0,108,Unloading\n" +
            "LD-404,Dock 9,Sierra Linehaul,08:15,verified,34.6,45,Queued",
          timingText: "Checked 4 trailers in 3ms · Runs locally",
          savingsText: "$50–$63/hr avg detention fees (ATRI 2024) & spoiled-load claim prevented",
          resultSummary:
            "The exact same checklist and deadline timer stops spoiled cold-chain loads at the gate and warns dock leads 12 minutes before carrier detention billing starts.",
          itemHeader: "Load",
          rows: [
            {
              item: "LD-401",
              gate: "STOP",
              wrong: "Trailer seal does not match the Bill of Lading, and dwell hit 135 minutes.",
              whyCost: "Cargo claim exposure plus $50–$63/hr average detention charges.",
              citation: "ATRI 2024 Detention Study + Seal Verification Rule",
              action: "Hold dock release; take exception photo and alert yard supervisor."
            },
            {
              item: "LD-402",
              gate: "STOP",
              wrong: "Refrigerated trailer arrived at 44.8°F (above the 40°F food-safety ceiling).",
              whyCost: "Accepting warm freight leaves the warehouse holding a spoiled-load loss.",
              citation: "FSMA Cold-Chain Temperature Standard",
              action: "Hold unloading until QA performs a temperature sign-off."
            },
            {
              item: "LD-403",
              gate: "WARN",
              wrong: "108 minutes at the dock, only 12 minutes left before free time expires.",
              whyCost: "Crossing 2 hours triggers billed carrier detention fees.",
              citation: "2-Hour Carrier Free-Time Window",
              action: "Move a forklift crew to Dock 2 immediately."
            },
            {
              item: "LD-404",
              gate: "PASS",
              wrong: "Seal verified, 34.6°F in range, 45 minutes elapsed.",
              whyCost: "Clean intake; no fee risk.",
              citation: "Standard Yard Intake",
              action: "Unload on normal schedule."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Dock Priority & QA Hold Dispatch",
            to: "Yard Supervisor · Cold-Chain QA Lead · Dock 2 Forklift Lead",
            subject: "Immediate Dock Actions: Hold LD-401 (Seal) & LD-402 (44.8°F) + Expedite Dock 2",
            bullets: [
              "HOLD DOCK 4 (LD-401): BOL seal mismatch logged at 135 min dwell; capture exception photo before opening doors.",
              "QA HOLD DOCK 7 (LD-402): Reefer temp 44.8°F exceeds 40°F FSMA threshold; do not sign clean BOL until QA checks pulp temp.",
              "EXPEDITE DOCK 2 (LD-403): 12 minutes left before 2-hour detention cutoff ($50–$63/hr ATRI 2024 avg); prioritize unload now."
            ],
            buttonLabel: "Approve & Alert Dock Floor (Demo)"
          }
        }
      }
    },
    {
      id: "02",
      slug: "02-fiber-closeout-coordinator",
      shortTitle: "Fiber Closeout",
      fullTitle: "Fiber Closeout Coordinator",
      salaryShort: "$50k–$94k/yr",
      salaryBand: "$50,000–$94,000/yr US",
      markdownHref: "../../breakdowns/02-fiber-closeout-coordinator.md",
      hiringTitle: "Fiber Closeout Coordinator ($50k–$94k/yr)",
      hiringRoleNote: "Checks field photos, fiber test files, and signed drawings before final billing.",
      dailyHeadache:
        "Opening dozens of Friday zip folders by hand to catch missing photos or bad fiber test readings, because one missed item gets your entire invoice rejected weeks later.",
      dayOneChange:
        "Crew photos, GPS tags, and fiber test files flow straight into an automated closeout system while the truck is still in town, flagging defects before demobilization.",
      incumbents: ["Accruent Siterra", "Procore", "Norfield (811 Closeouts)"],
      incumbentRight:
        "Accruent Siterra and Procore give owners and prime contractors one central place to upload closeout folders and store project history, while Norfield handles 811 dig-ticket closeouts.",
      incumbentGap:
        "Portals gladly accept broken folders and let a human reject them three weeks later, they do not check photo GPS tags or open fiber test files on your computer before you click upload.",
      otherIndustries: [
        "Commercial General Contractors (10% Retainage)",
        "Roofing & Insurance Claim Supplements",
        "Aerospace & Medical Quality Packets",
        "Freight Factoring & Delivery Paperwork"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Closeout Folder Check: Before Uploading to the Carrier Portal",
          subtitle: "Scans every photo, GPS tag, signed drawing, and fiber test file before your invoice gets held up.",
          todaySteps: [
            { time: "Friday 5:30 PM", text: "Field crew uploads a messy zip folder of 40 photos, PDFs, and raw fiber test files." },
            { time: "Monday morning", text: "Coordinator spends 2 hours clicking through folders and uploads to Siterra hoping nothing is missing." },
            { time: "3 weeks later", text: "Carrier rejects the closeout over 1 bad splice (0.41 dB), freezing $120k and forcing a $3,000 truck roll." }
          ],
          tomorrowSteps: [
            { time: "Friday 5:30 PM", text: "Crew uploads field photos and OTDR traces straight into the closeout system before packing up." },
            { time: "Friday 5:30:01 PM", text: "Missing HH-02 photo, off-site GPS tag, and 0.41 dB splice fail get flagged instantly." },
            { time: "Friday 5:35 PM", text: "Click Approve to send the 2-item fix list while the truck is still on site so the packet passes on first upload." }
          ],
          inputLabel: "BEFORE: What the field crew drops at 5:30 PM on Friday",
          inputTag: "Folder · Closeout_Job_4418/",
          inputData:
            "Closeout_Job_4418/\n" +
            "├── as_built_redline.pdf          (missing foreman sign-off date)\n" +
            "├── photos/\n" +
            "│   ├── HH-01_open.jpg            (GPS stripped; taken 400m from site)\n" +
            "│   ├── HH-01_closed.jpg          (valid)\n" +
            "│   ├── SPLICE_TRAY_01.jpg        (valid)\n" +
            "│   └── [MISSING: HH-02_restoration.jpg]\n" +
            "└── tests/\n" +
            "    ├── FIBER_01_1550nm.sor       (0.18 dB splice loss: PASS)\n" +
            "    └── FIBER_02_1550nm.sor       (0.41 dB splice loss: EXCEEDS 0.30 dB SPEC)",
          timingText: "Checked 6 files & test readings in 9ms · Runs locally",
          savingsText: "$1,500–$3,500 return truck roll avoided · 30–90d payment freeze prevented",
          resultSummary:
            "Problems get caught while the crew is still in the same town, not 3 weeks later when the carrier rejects your closeout package and freezes a $50k–$250k final payment.",
          itemHeader: "File",
          rows: [
            {
              item: "HH-02_restoration.jpg",
              gate: "STOP",
              wrong: "Required street/surface restoration photo for Handhole HH-02 is missing.",
              whyCost: "Carrier rejects the whole packet and holds final payment.",
              citation: "Carrier Closeout Checklist §4.2",
              action: "Text the field lead to snap the restoration photo before leaving."
            },
            {
              item: "FIBER_02_1550nm.sor",
              gate: "STOP",
              wrong: "Fiber splice loss measured 0.41 dB, which is worse than the 0.30 dB limit.",
              whyCost: "Fails QA inspection and forces a $1,500–$3,500 return splice truck.",
              citation: "ANSI/TIA-568 / Telcordia SR-4731 .sor Spec",
              action: "Have the crew re-burn Fiber 02 and save a passing test trace."
            },
            {
              item: "HH-01_open.jpg",
              gate: "WARN",
              wrong: "Photo has no GPS tag or was taken 400m away from the job site.",
              whyCost: "Carrier reviewers flag off-site photos during spot audits.",
              citation: "Field Photo Proof Standard (50m geofence)",
              action: "Confirm photo is Handhole HH-01 or re-shoot with GPS turned on."
            },
            {
              item: "as_built_redline.pdf",
              gate: "WARN",
              wrong: "Sign-off date is blank on the redline drawing title block.",
              whyCost: "Common reason for easy-to-avoid paperwork kickbacks.",
              citation: "As-Built Submittal Standard",
              action: "Add foreman signature and date before uploading."
            },
            {
              item: "Final Proof Sheet",
              gate: "HELD",
              wrong: "Packet held back until the 2 STOP defects above are cleared.",
              whyCost: "Prevents submitting a broken binder that stalls 5%–10% retainage.",
              citation: "Tamper-Evident Closeout Record (SHA-256)",
              action: "Re-run check after fixes to stamp and upload cleanly."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Field Crew Punch-List (Before Truck Leaves Town)",
            to: "Field Splice Lead: Job 4418",
            subject: "Job 4418 Closeout: 2 Quick Fixes Needed Before Leaving Site",
            bullets: [
              "RE-SPLICE FIBER 02: FIBER_02_1550nm.sor measured 0.41 dB (spec ceiling is 0.30 dB per ANSI/TIA-568 / SR-4731). Re-burn and save passing trace.",
              "ADD PHOTO: Missing HH-02_restoration.jpg surface-restoration shot required by Carrier Checklist §4.2.",
              "SIGN & RE-TAG: Date as_built_redline.pdf title block and enable phone GPS for HH-01_open.jpg."
            ],
            buttonLabel: "Approve & Text Crew Lead (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for a General Contractor",
          heading: "Subcontractor Closeout Binder: Unlocking 10% Retainage Faster",
          subtitle: "Checks lien waivers, warranties, O&M manuals, and test reports before sending the owner binder.",
          todaySteps: [
            { time: "Project End", text: "Subcontractors email 15 scattered PDFs for warranties, lien waivers, and test reports." },
            { time: "Week 2", text: "Project Engineer compiles the binder by hand and submits to the building owner." },
            { time: "Week 6", text: "Owner kicks back the binder over a missing lien waiver and RTU airflow defect, holding $140k retainage." }
          ],
          tomorrowSteps: [
            { time: "Day 1", text: "Subcontractor submits closeout docs directly into the pre-handoff compliance gate." },
            { time: "Day 1 + 1 sec", text: "Missing unconditional lien waiver and RTU-3 airflow (-14%) fail immediately." },
            { time: "Day 1 + 5 min", text: "Approve pre-drafted deficiency notice to mechanical sub and collect 10% retainage 45 days sooner." }
          ],
          inputLabel: "BEFORE: Subcontractor closeout folder before owner handoff",
          inputTag: "Folder · GC_Closeout_Bldg_12/",
          inputData:
            "GC_Closeout_Bldg_12/\n" +
            "├── HVAC_OandM_Manual.pdf         (valid, 48 pages)\n" +
            "├── Mechanical_Warranty.pdf       (start date blank)\n" +
            "├── [MISSING: Unconditional_Lien_Waiver.pdf]\n" +
            "├── Commissioning_Report.pdf      (RTU-3 airflow 14% below design CFM)\n" +
            "└── City_Final_Signoff.jpg        (valid inspector stamp)",
          timingText: "Checked 5 closeout documents in 7ms · Runs locally",
          savingsText: "10% contract retainage ($140k) unblocked 45 days sooner",
          resultSummary:
            "Every construction or trade business waiting on final payment catches missing lien waivers and failing test sheets before the building owner rejects the closeout binder.",
          itemHeader: "Document",
          rows: [
            {
              item: "Unconditional_Lien_Waiver.pdf",
              gate: "STOP",
              wrong: "Final signed lien waiver from the mechanical subcontractor is missing.",
              whyCost: "Building owner freezes 10% contract retainage until every waiver is in.",
              citation: "Owner Retainage Release Checklist",
              action: "Hold sub's final check until signed waiver is returned."
            },
            {
              item: "Commissioning_Report.pdf",
              gate: "STOP",
              wrong: "Rooftop Unit 3 airflow is 14% below spec (limit is ±10%).",
              whyCost: "Fails owner walkthrough and delays final sign-off.",
              citation: "HVAC Balancing Spec §23.05",
              action: "Send balancing tech to adjust RTU-3 before walkthrough."
            },
            {
              item: "Mechanical_Warranty.pdf",
              gate: "WARN",
              wrong: "Warranty start date was left blank on the manufacturer form.",
              whyCost: "Triggers avoidable back-and-forth with the owner's property manager.",
              citation: "GC Closeout Standard",
              action: "Fill in Substantial Completion date before submitting."
            },
            {
              item: "HVAC_OandM_Manual.pdf",
              gate: "PASS",
              wrong: "Complete 48-page operations manual is present and readable.",
              whyCost: "Ready to submit.",
              citation: "Closeout Deliverable List",
              action: "Include in final owner binder."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Subcontractor Closeout Deficiency Notice",
            to: "Mechanical Subcontractor PM: Building 12",
            subject: "Building 12 Closeout Hold: 2 Items Required to Release Final Retainage",
            bullets: [
              "MISSING WAIVER: Please return signed Unconditional Final Lien Waiver to unlock retainage release.",
              "RTU-3 BALANCING: Commissioning report shows airflow 14% below design CFM (spec requires within ±10%). Re-balance before owner walkthrough.",
              "WARRANTY DATE: Add Substantial Completion date to Mechanical_Warranty.pdf."
            ],
            buttonLabel: "Approve & Send Notice (Demo)"
          }
        }
      }
    },
    {
      id: "03",
      slug: "03-unit-billing-reconciliation",
      shortTitle: "Billing & Invoices",
      fullTitle: "Billing & Unit-Reconciliation Specialist",
      salaryShort: "$48k–$80k/yr",
      salaryBand: "$48,000–$80,000/yr US",
      markdownHref: "../../breakdowns/03-unit-billing-reconciliation.md",
      hiringTitle: "Billing Specialist ($48k–$80k/yr)",
      hiringRoleNote: "Matches crew production sheets against contract rates and sub invoices.",
      dailyHeadache:
        "Spending every Thursday night manually cross-checking field logs, rate cards, and subcontractor bills across disconnected systems, still missing duplicate footage, unapproved rate upgrades, or unbilled work.",
      dayOneChange:
        "Field logs, contract rate cards, and subcontractor bills run inside one connected reconciliation system: every overcharge, duplicate line, and missed billable item pops out in 1 second before a check gets cut.",
      incumbents: ["Loop ($95M Series C)", "Cass Information Systems"],
      incumbentRight:
        "Loop raised a $95M Series C proving automated invoice checking against contracts is massive, and Cass Information Systems pairs document reading with exact math checks before money moves.",
      incumbentGap:
        "Giant freight audit platforms are built for Fortune 500 shippers with $50M+ budgets, leaving mid-size telecom, civil, and service contractors reconciling unit invoices by hand.",
      otherIndustries: [
        "Freight Bill Audit & Pay",
        "Staffing & Field Crew Timecards",
        "Medical Clinic Billing Audits",
        "Construction Progress Pay Apps"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Weekly Invoice Check: Field Log vs. Rate Card vs. Sub Bill",
          subtitle: "Catches duplicate charges, unapproved adders, and forgotten client revenue before money moves.",
          todaySteps: [
            { time: "Thursday 2:00 PM", text: "Pull field logs, contract rate sheets, and 15 subcontractor invoices across mismatched systems." },
            { time: "Thursday 7:30 PM", text: "Manually VLOOKUP unit codes under pressure to hit Friday check run." },
            { time: "Next month", text: "Duplicate footage ($22,940) or an unapproved rock rate ($29,140) silently eats the job's profit." }
          ],
          tomorrowSteps: [
            { time: "Thursday 2:00 PM", text: "Open the billing workspace where field logs, rate cards, and sub pay apps sync automatically." },
            { time: "Thursday 2:00:01 PM", text: "$52,080 in overbills blocked AND $1,300 of missed client billing recovered automatically." },
            { time: "Thursday 2:10 PM", text: "Approve the pre-drafted dispute memo, add the missed handholes, and export clean rows to accounting." }
          ],
          inputLabel: "BEFORE: Three disconnected records (field log, contract rates, sub bill)",
          inputTag: "Work Order WO-902",
          inputData:
            "Field Production Log:\n" +
            "  WO-902 | Crew B | UG-BORE-2IN | 1,240 ft\n" +
            "  WO-902 | Crew B | HH-24X36    | 2 ea\n\n" +
            "Contract Rate Card:\n" +
            "  UG-BORE-2IN  = $18.50/ft\n" +
            "  UG-BORE-ROCK = $42.00/ft  (requires signed rock bore ticket)\n" +
            "  HH-24X36     = $650.00/ea\n\n" +
            "Subcontractor Invoice:\n" +
            "  Line 1: WO-902 | UG-BORE-ROCK | 1,240 ft | $52,080.00\n" +
            "  Line 2: WO-902 | UG-BORE-2IN  | 1,240 ft | $22,940.00\n" +
            "  (Missing from client draft: HH-24X36 x 2 = $1,300.00)",
          timingText: "Checked all lines in 12ms · Runs locally",
          savingsText: "$52,080 overbilling blocked · $1,300 missed revenue recovered",
          resultSummary:
            "Your billing specialist stops re-checking the 92% of clean invoice lines and focuses only on the flagged dollars, exporting a clean file straight to accounting.",
          itemHeader: "Work Order",
          rows: [
            {
              item: "WO-902 · Rock Rate",
              gate: "STOP",
              wrong: "Sub billed $42.00/ft rock rate when the crew logged standard $18.50/ft dirt bore.",
              whyCost: "+$29,140 unapproved overcharge on one work order.",
              citation: "Contract Rate Card (No signed rock ticket attached)",
              action: "Reject the rock upgrade and hold subcontractor payment."
            },
            {
              item: "WO-902 · Double Bill",
              gate: "STOP",
              wrong: "Same 1,240 ft bore billed twice (2,480 ft invoiced vs. 1,240 ft built).",
              whyCost: "+$22,940 duplicate payment straight out of profit.",
              citation: "Field Production Log Match",
              action: "Delete the duplicate line before approving Accounts Payable."
            },
            {
              item: "WO-902 · Missed Bill",
              gate: "WARN",
              wrong: "Crew installed 2 handholes that were left off your draft invoice to the client.",
              whyCost: "$1,300 of completed work left on the table.",
              citation: "Field Log × Draft Client Invoice Check",
              action: "Add 2 × HH-24X36 ($1,300) to this week's client invoice."
            },
            {
              item: "Batch Summary",
              gate: "HELD",
              wrong: "Only 1 of 3 lines is clean, subcontractor pay app held for correction.",
              whyCost: "$52,080 saved + $1,300 recovered in one check.",
              citation: "Pre-AP Approval Hold",
              action: "Send itemized variance note to sub; export clean lines to ERP."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Invoice Dispute & Client Billing Update",
            to: "Subcontractor Billing Desk · Internal Accounts Receivable",
            subject: "WO-902 Pay App Held ($52,080 Variance) + Add $1,300 Handholes to Client Invoice",
            bullets: [
              "HOLD SUB PAY APP: Line 1 billed UG-BORE-ROCK ($42/ft) without a signed rock ticket (+$29,140); Line 2 duplicated the same 1,240 ft bore (+$22,940).",
              "REVISED APPROVED PAYOUT: $22,940.00 (1,240 ft × $18.50/ft standard bore) once corrected invoice is submitted.",
              "RECOVER REVENUE: Added 2 × HH-24X36 ($1,300.00) from Crew B field log onto this week's prime client invoice."
            ],
            buttonLabel: "Approve Dispute & Export Clean Batch (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for Freight Billing",
          heading: "Carrier Freight Invoice Check: Before Accounts Payable Pays",
          subtitle: "Matches carrier freight bills against your agreed lane rates, fuel table, and signed delivery slips.",
          todaySteps: [
            { time: "Tuesday AM", text: "AP receives 80 carrier freight invoices in PDF and CSV formats." },
            { time: "Tuesday PM", text: "Clerk spot-checks a few big bills and approves the rest to avoid late-pay holds." },
            { time: "Quarter close", text: "3%–5% of freight spend leaked to duplicate PROs, wrong fuel indexes, and fake accessorials." }
          ],
          tomorrowSteps: [
            { time: "Tuesday 9:00 AM", text: "Incoming carrier bills run automatically against contracted rates and the paid-PRO ledger." },
            { time: "Tuesday 9:00:01 AM", text: "Duplicate PRO-99401 ($2,150), 24% fuel overcharge, and unproven liftgate flagged." },
            { time: "Tuesday 9:05 AM", text: "Approve short-pay notice saving $2,788.80 on a single shipment before AP cuts checks." }
          ],
          inputLabel: "BEFORE: Carrier invoice vs. your contracted shipping rates",
          inputTag: "Shipment PRO-99401",
          inputData:
            "Contract Shipping Rate (Dallas → Phoenix):\n" +
            "  Base Rate = $2,150.00 | Fuel Table = 18.0% ($387.00) | Liftgate = $95.00 (if signed on BOL)\n\n" +
            "Carrier Invoice #INV-77412 (PRO-99401):\n" +
            "  Line 1: Base Freight DAL → PHX  | $2,420.00  (above contract)\n" +
            "  Line 2: Fuel Surcharge (24%)    | $580.80    (wrong fuel index)\n" +
            "  Line 3: Liftgate Fee            | $175.00    (not checked on delivery slip)\n" +
            "  Line 4: PRO-99401 Re-bill       | $2,150.00  (duplicate already paid 10/02)",
          timingText: "Checked 4 freight lines in 6ms · Runs locally",
          savingsText: "$2,788.80 in freight overcharges blocked before check run",
          resultSummary:
            "The exact same rate-sheet check catches duplicate freight bills, inflated fuel surcharges, and unproven extra fees before Accounts Payable cuts a check.",
          itemHeader: "Invoice Line",
          rows: [
            {
              item: "PRO-99401 · Re-bill",
              gate: "STOP",
              wrong: "Same PRO-99401 freight bill was already paid on Check #4419.",
              whyCost: "+$2,150.00 duplicate payout.",
              citation: "Accounts Payable Paid-History Check",
              action: "Reject duplicate invoice automatically."
            },
            {
              item: "Lines 1–2 · Rate/Fuel",
              gate: "STOP",
              wrong: "Carrier billed $3,000.80 instead of contracted $2,537.00 (base + 18% fuel).",
              whyCost: "+$463.80 rate & fuel surcharge overbill.",
              citation: "Contracted Lane Rate Schedule",
              action: "Short-pay to contracted rate with itemized explanation."
            },
            {
              item: "Line 3 · Liftgate Fee",
              gate: "WARN",
              wrong: "$175.00 liftgate fee billed with no liftgate box checked on the signed BOL.",
              whyCost: "+$175.00 unverified extra charge.",
              citation: "Extra-Charge Proof Rule",
              action: "Ask carrier for signed delivery proof or strip the fee."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Carrier Short-Pay & Duplicate Rejection Notice",
            to: "Carrier Accounts Receivable · Internal AP",
            subject: "Short-Pay Notice on INV-77412 / Duplicate PRO-99401 Rejected ($2,788.80)",
            bullets: [
              "REJECTED DUPLICATE: PRO-99401 ($2,150.00) was already paid via Check #4419 on 2026-10-02.",
              "TARIFF ADJUSTMENT: Short-paying base + fuel to contracted $2,537.00 (saving $463.80 vs. billed rate/24% fuel).",
              "ACCESSORIAL HOLD: $175.00 liftgate charge held pending signed BOL showing liftgate delivery."
            ],
            buttonLabel: "Approve Short-Pay & Update AP (Demo)"
          }
        }
      }
    },
    {
      id: "04",
      slug: "04-joint-use-make-ready-coordinator",
      shortTitle: "Joint Use / Poles",
      fullTitle: "Joint Use & Make-Ready Coordinator",
      salaryShort: "$48k–$85k/yr",
      salaryBand: "$48,000–$85,000/yr US",
      markdownHref: "../../breakdowns/04-joint-use-make-ready-coordinator.md",
      hiringTitle: "Joint Use Coordinator ($48k–$85k/yr)",
      hiringRoleNote: "Chases power and cable utilities to move wires on shared utility poles.",
      dailyHeadache:
        "Sorting through 600 pole tickets across NJUNS, Alden One, and emails, while 2 overdue utility handoffs quietly block 6 miles of cable you cannot hang or bill.",
      dayOneChange:
        "All utility handoff tickets feed into one live bottleneck system that automatically ranks the exact 2 overdue poles holding up the most miles and flags every missed federal deadline ready to escalate today.",
      incumbents: ["Katapult Pro", "Alden One", "NJUNS"],
      incumbentRight:
        "Katapult Pro sped up field pole photography and measurements, while NJUNS and Alden One pass transfer tickets from one utility company to the next.",
      incumbentGap:
        "Builders juggle 3+ utility portals plus co-op emails, and none of those portals rank which stalled pole is holding up your biggest revenue route or draft the escalation email for you.",
      otherIndustries: [
        "Port & Customs Container Releases",
        "Real Estate Title & Escrow Closings",
        "EV Charging & Solar Utility Hooks",
        "Healthcare Prior Authorizations"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Monday Standup Priority List: Which Poles Are Blocking Your Build?",
          subtitle: "Finds the exact stalled utility handoffs holding up the most miles of ready-to-build fiber.",
          todaySteps: [
            { time: "Monday 8:00 AM", text: "Pull 600 pole tickets from NJUNS, Alden One, and co-op emails into one giant manual list." },
            { time: "Monday 1:00 PM", text: "Call utilities down the list in random order with no clue which poles block the most revenue." },
            { time: "Month 4", text: "99% of poles are done, yet 2 overdue poles stall 6.4 miles of fiber at $0 billed." }
          ],
          tomorrowSteps: [
            { time: "Monday 8:00 AM", text: "Open the live make-ready bottleneck view before standup." },
            { time: "Monday 8:00:01 AM", text: "Exact top 2 poles blocking 6.4 miles light up + Corridor 9 (0.8 mi) clears for crews." },
            { time: "Monday 8:05 AM", text: "Approve the pre-drafted FCC § 1.1411 escalation email so one call unblocks next month's build." }
          ],
          inputLabel: "BEFORE: 600 flat rows in a joint-use ticket export",
          inputTag: "5 steps · as of 2026-10-23",
          inputData:
            "ticket_id,route_id,pole_id,step_order,party,status,notified_date,sla_days,route_miles_blocked\n" +
            "NJ-8812,CORR-4,P-1094,1,Electric Co,Complete,2026-07-01,30,6.4\n" +
            "NJ-8812,CORR-4,P-1094,2,Legacy Telco,Open,2026-09-04,30,6.4\n" +
            "NJ-8812,CORR-4,P-1094,3,Cable MSO,Waiting,None,30,6.4\n" +
            "NJ-8845,CORR-4,P-1102,1,Electric Co,Open,2026-09-25,30,6.4\n" +
            "NJ-8901,CORR-9,P-2210,1,Electric Co,Complete,2026-09-01,30,0.8",
          timingText: "Ranked 5 pole handoffs in 5ms · Runs locally",
          savingsText: "6.4 blocked miles isolated to 2 poles · 0.8 miles released today",
          resultSummary:
            "Instead of making 40 random follow-up calls, your coordinator makes 2 targeted calls to clear the exact 2 poles holding up 6.4 miles of construction.",
          itemHeader: "Priority / Pole",
          rows: [
            {
              item: "#1 · NJ-8812 / P-1094",
              gate: "STOP",
              wrong: "Legacy Telco (Step 2 of 3) is 19 days past its 30-day federal deadline.",
              whyCost: "Blocks 6.4 miles of Corridor 4 from hanging cable and billing.",
              citation: "FCC 47 CFR § 1.1411 (30-day comm-space SLA)",
              action: "Send formal FCC self-help / One-Touch Make-Ready escalation notice today."
            },
            {
              item: "#2 · NJ-8845 / P-1102",
              gate: "WARN",
              wrong: "Electric Co (Step 1 of 2) is at Day 28 of its 30-day window.",
              whyCost: "Blocks the same 6.4-mile corridor, if missed, it stalls you next.",
              citation: "FCC 47 CFR § 1.1411 (48-hr pre-expiry alert)",
              action: "Send a 48-hour reminder today so both poles clear together."
            },
            {
              item: "#3 · NJ-8901 / P-2210",
              gate: "PASS",
              wrong: "All pole steps finished on time, ready for your fiber crew.",
              whyCost: "Unlocks 0.8 miles (Corridor 9) for immediate work.",
              citation: "Construction Release Check",
              action: "Release Corridor 9 to your aerial crew right now."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted FCC § 1.1411 Escalation & Crew Release Packet",
            to: "Legacy Telco Joint-Use Lead · Aerial Construction Dispatch",
            subject: "Day-49 FCC § 1.1411 Notice: Pole P-1094 (NJ-8812) Blocking 6.4 Miles + Release CORR-9",
            bullets: [
              "ESCALATE POLE P-1094: Notified 2026-09-04, now +19 days past the 30-day FCC 47 CFR § 1.1411 communications-space window. Requesting completion date or OTMR self-help sign-off.",
              "48-HR REMINDER (P-1102): Electric Co at Day 28 of 30 on same 6.4-mile corridor; pre-expiry ping queued.",
              "DISPATCH CREW (CORR-9): Pole P-2210 cleared; 0.8 miles released to aerial construction immediately."
            ],
            buttonLabel: "Approve Escalation & Release Crew (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for Port Imports",
          heading: "Container Release Priority List: Stop Daily Port Storage Fees",
          subtitle: "Tracks Customs, USDA, and trucking handoffs so you attack the container bleeding cash today.",
          todaySteps: [
            { time: "8:00 AM", text: "Check 4 shipping-line portals, broker emails, and terminal websites one container at a time." },
            { time: "11:30 AM", text: "Miss that a $420k container passed Last Free Day two days ago while stuck with the broker." },
            { time: "Friday", text: "Pay $1,100+ in avoidable terminal demurrage before the truck can even enter the gate." }
          ],
          tomorrowSteps: [
            { time: "8:00 AM", text: "Open the live morning container countdown view." },
            { time: "8:00:01 AM", text: "MSCU-44109 ($275/day active fee) and CMAU-88210 (24 hrs left) sort straight to #1 and #2." },
            { time: "8:05 AM", text: "Approve broker escalation & release cleared HLXU-11904 pickup PIN to trucking." }
          ],
          inputLabel: "BEFORE: Disconnected container statuses across broker, USDA & trucking",
          inputTag: "4 container steps",
          inputData:
            "container_id,vessel,step_order,party,status,free_time_ends,daily_demurrage_usd,cargo_value_usd\n" +
            "MSCU-44109,MV Pacific,2,Customs Broker,Open,2026-10-11,275,420000\n" +
            "MSCU-44109,MV Pacific,3,Drayage Carrier,Waiting,2026-10-11,275,420000\n" +
            "CMAU-88210,MV Pacific,1,USDA Inspection,Open,2026-10-14,225,185000\n" +
            "HLXU-11904,MV Orion,3,Terminal Pickup,Ready,2026-10-17,180,95000",
          timingText: "Ranked 4 container steps in 4ms · Runs locally",
          savingsText: "$275/day port storage escalated · $420k stranded cargo prioritized",
          resultSummary:
            "The exact same step-by-step countdown list tells your team which container is costing $275/day right now and which cleared container can be picked up today.",
          itemHeader: "Priority / Box",
          rows: [
            {
              item: "#1 · MSCU-44109",
              gate: "STOP",
              wrong: "Customs Broker (Step 2) is 2 days past Last Free Day at the terminal.",
              whyCost: "Charging $275/day in storage fees on $420,000 of stranded goods.",
              citation: "Port Terminal Demurrage Tariff ($150–$350/day)",
              action: "Escalate broker entry filing immediately and book a pickup slot."
            },
            {
              item: "#2 · CMAU-88210",
              gate: "WARN",
              wrong: "USDA inspection hold hits Last Free Day in 24 hours.",
              whyCost: "Starts accruing $225/day tomorrow if not cleared.",
              citation: "24-Hour Free-Time Cutoff Alert",
              action: "Ping inspection desk before the 4:00 PM terminal cutoff."
            },
            {
              item: "#3 · HLXU-11904",
              gate: "PASS",
              wrong: "Customs and terminal cleared with 3 free days left.",
              whyCost: "$0 fees; ready for pickup.",
              citation: "Drayage Dispatch Check",
              action: "Send pickup PIN to trucking company today."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Broker Escalation & Trucking Dispatch",
            to: "Customs Broker Desk · Port Drayage Dispatch",
            subject: "URGENT: Release MSCU-44109 ($275/day Active) + Dispatch Pickup for HLXU-11904",
            bullets: [
              "ESCALATE MSCU-44109: 2 days past Last Free Day ($275/day accruing on $420k cargo); clear entry immediately.",
              "24-HR CUTOFF (CMAU-88210): Request USDA exam clearance before 4:00 PM terminal gate cutoff to avoid $225/day fees.",
              "DISPATCH HLXU-11904: Cleared with 3 free days left; release terminal pickup PIN to driver today."
            ],
            buttonLabel: "Approve & Send Port Actions (Demo)"
          }
        }
      }
    },
    {
      id: "05",
      slug: "05-subcontractor-compliance-admin",
      shortTitle: "Sub Compliance",
      fullTitle: "Subcontractor Compliance Admin",
      salaryShort: "$50k–$75k/yr",
      salaryBand: "$50,000–$75,000/yr US",
      markdownHref: "../../breakdowns/05-subcontractor-compliance-admin.md",
      hiringTitle: "Subcontractor Compliance Admin ($50k–$75k/yr)",
      hiringRoleNote: "Verifies sub licenses, bonds, and insurance before crews work or get paid.",
      dailyHeadache:
        "Re-typing insurance expiration dates from PDFs by hand, while a sub quietly loses their state license or lets Workers' Comp lapse right before Friday payroll.",
      dayOneChange:
        "A built-in compliance gate checks insurance dates AND live state license status automatically before dispatch or Friday payroll, holding risky payouts before money leaves the bank.",
      incumbents: ["TrustLayer", "myCOI (now illumend)"],
      incumbentRight:
        "TrustLayer and myCOI read insurance certificate PDFs automatically, pull out coverage limits and expiration dates, and email reminders before policies expire.",
      incumbentGap:
        "A valid-looking insurance PDF does not tell you a subcontractor lost their bond or state license two weeks later, and insurance portals do not block your Friday Accounts Payable batch.",
      otherIndustries: [
        "Freight Broker Carrier Vetting (FMCSA)",
        "Healthcare & Nurse Credentialing",
        "Property Management Vendor COIs",
        "Public Works Prevailing-Wage Checks"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Friday Check-Run Gate: Insurance + Live State License Check",
          subtitle: "Catches expired Workers' Comp and hidden mid-term state license suspensions before you pay.",
          todaySteps: [
            { time: "Friday 10:00 AM", text: "Accounts Payable queues the weekly subcontractor ACH payout batch." },
            { time: "Friday 11:30 AM", text: "Admin checks last year's COI dates by hand and never sees a mid-term state bond suspension." },
            { time: "Next month", text: "Sub injury or city audit reveals suspended license CA-884210, landing legal liability on you." }
          ],
          tomorrowSteps: [
            { time: "Friday 10:00 AM", text: "The Friday ACH batch runs through the built-in compliance gate before funds release." },
            { time: "Friday 10:00:01 AM", text: "$92,100 in lapsed payouts blocked, including suspended license CA-884210." },
            { time: "Friday 10:05 AM", text: "Click Approve to hold the 3 checks and fire automatic renewal notices to their insurance brokers." }
          ],
          inputLabel: "BEFORE: Weekly payout batch + public state license list",
          inputTag: "3 subcontractors · $92,100 batch",
          inputData:
            "vendor_id,company,trade_work,payout_usd,coi_gl_expiry,wc_expiry,license_no\n" +
            "SUB-14,Valley Bore LLC,underground_civil,48200,2027-03-01,2026-09-15,CA-998120\n" +
            "SUB-22,Sierra Fiber Inc,aerial_splice,31500,2026-11-30,2026-11-30,CA-884210\n" +
            "SUB-31,Delta Traffic Co,traffic_control,12400,2026-10-01,2027-02-01,CA-771005\n\n" +
            "# Public State Contractor Board Snapshot:\n" +
            "# CA-884210 -> STATUS: SUSPENDED - BOND EXPIRED 2026-10-02",
          timingText: "Checked 3 vendors against state license list in 6ms · Runs locally",
          savingsText: "$92,100 non-compliant payouts held · 1 hidden license suspension caught",
          resultSummary:
            "Blocks $92,100 in risky payouts, including a mid-term state license suspension that a static internal COI log completely missed.",
          itemHeader: "Subcontractor",
          rows: [
            {
              item: "Valley Bore LLC ($48,200)",
              gate: "STOP",
              wrong: "Workers' Comp insurance expired 2026-09-15 (27 days ago).",
              whyCost: "If a crew member gets hurt, your company can be held legally liable as the employer.",
              citation: "CA Labor Code § 2750.5 (Statutory Employer Risk)",
              action: "Hold ACH payout and stop job-site dispatch until renewed COI arrives."
            },
            {
              item: "Sierra Fiber Inc ($31,500)",
              gate: "STOP",
              wrong: "State license CA-884210 was suspended 2026-10-02 (bond lapsed), even though COI dates look valid.",
              whyCost: "Paying or dispatching a suspended contractor invites stop-work orders and penalties.",
              citation: "CA B&P Code § 7031 / Public State License Master",
              action: "Hold ACH payout, static internal COI logs missed this mid-term suspension."
            },
            {
              item: "Delta Traffic Co ($12,400)",
              gate: "WARN",
              wrong: "General Liability insurance certificate expired 11 days ago (2026-10-01).",
              whyCost: "Leaves street traffic-control work uncovered under your master contract.",
              citation: "Master Subcontract Insurance Clause",
              action: "Hold payout and send a 1-click renewal reminder to their broker."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Friday ACH Hold & Broker Renewal Packet",
            to: "Accounts Payable · Subcontractor Insurance Brokers",
            subject: "Friday ACH Hold ($92,100): Expired Workers' Comp & Suspended License CA-884210",
            bullets: [
              "HOLD $48,200 (Valley Bore LLC): Workers' Comp expired 2026-09-15 (CA Labor Code § 2750.5 risk); dispatch paused until renewed ACORD COI received.",
              "HOLD $31,500 (Sierra Fiber Inc): Public state board shows CA-884210 SUSPENDED 2026-10-02 (surety bond lapsed) despite valid COI dates.",
              "HOLD $12,400 (Delta Traffic Co): General Liability expired 2026-10-01; 1-click renewal reminder drafted for insurance broker."
            ],
            buttonLabel: "Approve Holds & Email Brokers (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for a Freight Broker",
          heading: "Pre-Dispatch Carrier Check: Insurance + Live FMCSA Authority",
          subtitle: "Catches revoked federal trucking authority and low cargo coverage before you tender a load.",
          todaySteps: [
            { time: "7:30 AM", text: "Broker rushes to cover 3 morning loads using carriers already set up in the TMS." },
            { time: "8:00 AM", text: "Sends rate confirmation to Redline Haulers, unaware FMCSA revoked their authority 8 days ago." },
            { time: "48 hours later", text: "Cargo claim or double-brokering loss hits, and the broker's contingency insurance denies it." }
          ],
          tomorrowSteps: [
            { time: "7:30 AM", text: "Morning load queue checks COI limits AND live FMCSA federal authority automatically." },
            { time: "7:30:01 AM", text: "Revoked authority (MC-884012) and under-insured cargo ($100k vs $185k) get blocked immediately." },
            { time: "7:32 AM", text: "Approve dispatch block & release FRT-212 cleanly to vetted Summit Logistics." }
          ],
          inputLabel: "BEFORE: Morning load queue + public FMCSA federal carrier snapshot",
          inputTag: "3 carriers · $387k cargo",
          inputData:
            "load_id,carrier_name,mc_number,cargo_value_usd,coi_cargo_limit,coi_expiry\n" +
            "FRT-210,Apex Transport,MC-991420,185000,100000,2027-01-15\n" +
            "FRT-211,Redline Haulers,MC-884012,92000,250000,2026-12-30\n" +
            "FRT-212,Summit Logistics,MC-773190,110000,250000,2027-04-01\n\n" +
            "# Public FMCSA SAFER / L&I Snapshot:\n" +
            "# MC-884012 -> AUTHORITY: INVOLUNTARY REVOCATION 2026-10-04 (Insurance Cancelled)",
          timingText: "Checked 3 carriers against FMCSA records in 5ms · Runs locally",
          savingsText: "$277,000 cargo exposure blocked before truck dispatch",
          resultSummary:
            "The exact same insurance + public government list check stops uninsured freight claims and double-brokering fraud before a truck picks up the load.",
          itemHeader: "Carrier / Load",
          rows: [
            {
              item: "Redline Haulers · FRT-211",
              gate: "STOP",
              wrong: "Federal FMCSA trucking authority was revoked 2026-10-04 even though their PDF looks current.",
              whyCost: "Putting a $92,000 load on an unauthorized carrier creates catastrophic liability.",
              citation: "Public FMCSA SAFER / L&I Authority Check",
              action: "Block load tender immediately and re-assign to an active carrier."
            },
            {
              item: "Apex Transport · FRT-210",
              gate: "STOP",
              wrong: "$100,000 cargo policy is $85,000 short of the $185,000 freight value.",
              whyCost: "A damaged load leaves an $85,000 uncovered gap.",
              citation: "Broker Cargo Coverage Floor",
              action: "Hold rate confirmation until a temporary coverage rider is issued."
            },
            {
              item: "Summit Logistics · FRT-212",
              gate: "PASS",
              wrong: "Active FMCSA authority and $250,000 cargo coverage clears the $110,000 load.",
              whyCost: "Fully covered; safe to dispatch.",
              citation: "Carrier Pre-Dispatch Check",
              action: "Send rate confirmation."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Carrier Block & Safe Dispatch Approval",
            to: "Freight Brokerage Dispatch Desk",
            subject: "DO NOT TENDER FRT-211 (Revoked FMCSA) & FRT-210 (Low Cargo) · Release FRT-212",
            bullets: [
              "BLOCK FRT-211 (Redline Haulers): FMCSA MC-884012 involuntarily revoked 2026-10-04; re-assign $92,000 load immediately.",
              "HOLD FRT-210 (Apex Transport): $100k cargo policy is $85k short of load value; require temporary cargo rider.",
              "RELEASE FRT-212 (Summit Logistics): Active FMCSA authority + $250k cargo COI verified; send rate confirmation."
            ],
            buttonLabel: "Approve Blocks & Release FRT-212 (Demo)"
          }
        }
      }
    },
    {
      id: "06",
      slug: "06-osp-estimator-gis-analyst",
      shortTitle: "Estimator / Bids",
      fullTitle: "OSP Estimator & GIS Route Analyst",
      salaryShort: "$75k–$115k/yr",
      salaryBand: "$75,000–$115,000/yr US",
      markdownHref: "../../breakdowns/06-osp-estimator-gis-analyst.md",
      hiringTitle: "Fiber Estimator / GIS Analyst ($75k–$115k/yr)",
      hiringRoleNote: "Traces proposed routes on maps and builds material & labor bids.",
      dailyHeadache:
        "Spending two days clicking through 5 map tabs under a 48-hour bid deadline, where missing one railroad or state highway crossing blows up a fixed-price bid by $40k–$150k.",
      dayOneChange:
        "Load a proposed route into a dedicated estimating workspace: every railroad, state highway, and material quantity rolls onto page 1 in seconds so your estimator starts 85% done.",
      incumbents: ["Togal.AI", "Beam AI"],
      incumbentRight:
        "Togal.AI (~$299/user/mo) and Beam AI proved software can count rooms, walls, pipes, and symbols on construction blueprints in a fraction of manual time.",
      incumbentGap:
        "Counting lines on a PDF does not tell you which Class I railroad or state highway district owns Mile 1.8, and estimators signing million-dollar bids need transparent unit math, not black-box guesses.",
      otherIndustries: [
        "Commercial Roofing, Paving & Fencing",
        "Water, Sewer & Pipeline Contractors",
        "Commercial Solar & Battery Projects",
        "Multi-Site Retail & Warehouse Selection"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Before-You-Bid Hazard Brief: Catching Hidden Crossings on Page 1",
          subtitle: "Checks proposed routes directly against public railroad and highway maps and rolls up a structured material BOM.",
          todaySteps: [
            { time: "Day 1, 9:00 AM", text: "RFP arrives with a 48-hour bid deadline and a 4.2-mile map file." },
            { time: "Day 2, 3:00 PM", text: "Estimator finishes 10 hours of manual map tracing and BOM counting, missing Mile 1.8 railroad." },
            { time: "After award", text: "Unpriced Class I railroad bore blows $45k–$85k out of bid margin and adds 6 months." }
          ],
          tomorrowSteps: [
            { time: "Day 1, 9:00 AM", text: "Load the GeoJSON/KMZ route directly into the private estimating workspace." },
            { time: "Day 1, 9:00:05 AM", text: "Railroad crossing (Mile 1.8), State DOT corridor (Mile 3.1), and full BOM print on page 1." },
            { time: "Day 1, 9:30 AM", text: "Estimator spends time engineering a cheaper reroute and locks the bid package." }
          ],
          inputLabel: "BEFORE: Proposed 4.2-mile fiber route due in 48 hours",
          inputTag: "Map File · 22,176 ft route",
          inputData:
            "Route Input: Proposed_Ring_West.geojson (22,176 ft total)\n" +
            "  - 14,500 ft aerial along county road\n" +
            "  -  7,676 ft underground along commercial arterial",
          timingText: "Checked 22,176 ft against public FRA/DOT maps in <5s · Runs locally",
          savingsText: "$63,500–$103,500 hidden crossing risk caught · 120–180d delay flagged",
          resultSummary:
            "Instead of starting from scratch on every bid, your estimator starts at 85% done with every expensive crossing hazard flagged on page 1, free to price smart reroutes.",
          itemHeader: "Route Check",
          rows: [
            {
              item: "Crossing #1 (Mile 1.8)",
              gate: "STOP",
              wrong: "Route crosses an active Class I railroad right-of-way.",
              whyCost: "+$45,000–$85,000 (bore, railroad flagger, and a 120–180 day permit).",
              citation: "Public FRA / DOT Highway-Rail Crossing Map",
              action: "Add railroad crossing budget + timeline buffer, or price a reroute."
            },
            {
              item: "Crossing #2 (Mile 3.1)",
              gate: "WARN",
              wrong: "Route enters a State Highway encroachment corridor.",
              whyCost: "+$18,500 (state traffic control, deeper bore spec, 60–90 day permit).",
              citation: "State DOT Highway Corridor Layer",
              action: "Include State DOT permit fee and night-work traffic control."
            },
            {
              item: "Aerial (14,500 ft)",
              gate: "PASS",
              wrong: "Auto-counted ~97 poles (150 ft spacing) and 15,950 ft cable (+10% slack).",
              whyCost: "Ready-to-price material list (97 hardware kits).",
              citation: "Company Standard Unit Formula",
              action: "Spot-check counts and lock into bid sheet."
            },
            {
              item: "Underground (7,676 ft)",
              gate: "PASS",
              wrong: "Auto-counted 2× 2\" conduit, 16 handholes (500 ft max pull), 4 splice boxes.",
              whyCost: "Ready-to-price trench & bore labor rollup.",
              citation: "Company Standard Unit Formula",
              action: "Publish directly to bid package."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Page-1 Bid Hazard Brief & Structured BOM",
            to: "Lead OSP Estimator · Bid Review Committee",
            subject: "Pre-Bid Alert: $63.5k–$103.5k Railroad & State DOT Crossings on Ring West",
            bullets: [
              "FLAGGED RAILROAD (Mile 1.8): Public FRA crossing adds $45k–$85k + 120–180d permit; added line item + flagged alternate reroute.",
              "FLAGGED STATE DOT (Mile 3.1): Encroachment corridor adds $18,500 night MOT + deeper bore spec.",
              "BOM AUTO-ROLLED: 15,950 ft 144F cable, 97 aerial kits, 16 handholes, and 4 splice enclosures generated directly in the bid workspace."
            ],
            buttonLabel: "Approve Hazard Brief & Lock Bid BOM (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for Water & Civil Bids",
          heading: "Pipeline Bid Check: Creek Crossings & State Road Restoration",
          subtitle: "Checks proposed trench routes against public floodway and highway maps before you lock in a price.",
          todaySteps: [
            { time: "Bid Week", text: "Civil estimator prices 10,032 ft of waterline off standard open-cut trench rates." },
            { time: "Submission Day", text: "Rushes final bid without cross-checking FEMA floodway and State DOT backfill specs." },
            { time: "During Dig", text: "Surprise creek directional drill ($54k) and flowable-fill patch ($18k) wipe out job profit." }
          ],
          tomorrowSteps: [
            { time: "Bid Day 1", text: "Load the proposed waterline alignment into the private bid workspace." },
            { time: "Bid Day 1 + 2 sec", text: "FEMA Zone AE creek crossing and State DOT truck route surface on page 1." },
            { time: "Bid Day 1 + 15 min", text: "Approve risk-adjusted bid package with $72k of hidden adders properly priced." }
          ],
          inputLabel: "BEFORE: Proposed 1.9-mile municipal waterline bid package",
          inputTag: "Map File · 10,032 ft trench",
          inputData:
            "Bid Package: Municipal_Water_Main_East.geojson (10,032 ft trench)\n" +
            "  - 6,400 ft 12\" ductile-iron pipe along county collector\n" +
            "  - 3,632 ft 12\" ductile-iron pipe crossing creek + state truck route",
          timingText: "Checked 10,032 ft against public FEMA/DOT maps in 2.1s · Runs locally",
          savingsText: "$72,000 unpriced stream bore & road backfill caught pre-bid",
          resultSummary:
            "Any contractor bidding physical work from maps catches hidden environmental and highway cost traps before signing a fixed-price contract.",
          itemHeader: "Route Check",
          rows: [
            {
              item: "Station 42+10 Creek",
              gate: "STOP",
              wrong: "Waterline crosses a mapped FEMA floodway and protected creek buffer.",
              whyCost: "+$54,000 (directional drill + environmental permit + 90-day review).",
              citation: "Public FEMA Floodway Layer",
              action: "Price trenchless creek bore and add permit allowance to bid."
            },
            {
              item: "Station 78+50 Highway",
              gate: "WARN",
              wrong: "Crosses a State Highway truck route requiring flowable-fill trench patch.",
              whyCost: "+$18,000 (flowable fill + night lane-closure traffic control).",
              citation: "State DOT Restoration Standard",
              action: "Swap gravel backfill rate to State DOT flowable-fill unit code."
            },
            {
              item: "Mainline (10,032 ft)",
              gate: "PASS",
              wrong: "Auto-counted 558 sticks of 12\" pipe (+5% waste), 11 valves, 6 hydrants.",
              whyCost: "Transparent material & trench labor rollup ready.",
              citation: "Company Standard Unit Formula",
              action: "Publish directly to bid workspace."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Civil Bid Risk Brief & Material Workbook",
            to: "Chief Civil Estimator",
            subject: "Pre-Bid Alert: $72,000 Creek Bore & DOT Flowable-Fill Adders on Water Main East",
            bullets: [
              "CREEK CROSSING (Sta 42+10): FEMA Zone AE floodway; added $54,000 directional drill + environmental permit line item.",
              "STATE ROAD (Sta 78+50): Swapped gravel backfill to State DOT flowable fill + night MOT (+$18,000).",
              "PIPE BOM READY: 558 sticks 12\" DIP (+5% waste), 11 valves, and 6 hydrants loaded into the bid package."
            ],
            buttonLabel: "Approve Bid Brief & Lock Pipe BOM (Demo)"
          }
        }
      }
    },
    {
      id: "07",
      slug: "07-material-yard-logistics-coordinator",
      shortTitle: "Material Yard",
      fullTitle: "Material & Yard Logistics Coordinator",
      salaryShort: "$50k–$75k/yr",
      salaryBand: "$50,000–$75,000/yr US",
      markdownHref: "../../breakdowns/07-material-yard-logistics-coordinator.md",
      hiringTitle: "Material & Yard Coordinator ($50k–$75k/yr)",
      hiringRoleNote: "Checks warehouse parts and cable reels against next week's crew schedule.",
      dailyHeadache:
        "Your ERP says 'In Stock', so crews roll out at 6:00 AM and discover a missing $40 part or three short leftover cable reels, wasting a $3,000 crew day.",
      dayOneChange:
        "Next week's scheduled jobs, live yard counts, and open POs run in one connected kitting system: short reels and missing $40 parts get flagged automatically 72 hours early while you can still fix them.",
      incumbents: ["SAP MM", "Disconnected ERP + Manual Yard Logs"],
      incumbentRight:
        "SAP MM, Oracle, and NetSuite are solid accounting ledgers for tracking total feet purchased, receiving shipments, and valuing total warehouse stock.",
      incumbentGap:
        "Accounting software adds 1,600 + 1,500 + 1,300 = 4,400 ft and shows green, even when no single physical reel can pull a continuous 2,800-ft job, and open PO dates sit buried in emails.",
      otherIndustries: [
        "Custom Machine Shops & CNC Kitting",
        "HVAC, Plumbing & Electrical Van Stock",
        "Flooring, Wire & Steel Roll Cutting",
        "Food & Chemical Batch Ingredient Checks"
      ],
      demos: {
        telecom: {
          toggleLabel: "Telecom Example",
          heading: "Friday Morning Yard Check: 72 Hours Before Monday Crews Roll",
          subtitle: "Catches short leftover cable reels and missing $40 parts while you still have time to buy locally or swap jobs.",
          todaySteps: [
            { time: "Friday 3:00 PM", text: "SAP shows 4,400 ft of 144F fiber 'In Stock', so Monday's schedule gets the green light." },
            { time: "Monday 6:30 AM", text: "Crew backs up to the yard and finds three short leftover reels + 2 missing $38 splice trays." },
            { time: "Monday 9:00 AM", text: "Two field crews stall out, burning ~$5,700 in wasted truck rolls and labor." }
          ],
          tomorrowSteps: [
            { time: "Friday 8:00 AM", text: "Open the connected yard kitting view where Monday's BOMs, reel lengths, and POs stay live." },
            { time: "Friday 8:00:01 AM", text: "Short-reel trap (1,600 ft max vs. 2,800 ft needed) and 2-tray shortage flag 72 hours early." },
            { time: "Friday 8:05 AM", text: "Approve $76 local counter pickup + Thursday job swap so Monday crews roll uninterrupted." }
          ],
          inputLabel: "BEFORE: ERP says 'In Stock,' Monday schedule says 'Go'",
          inputTag: "Monday Schedule + Yard Reels + Open POs",
          inputData:
            "Scheduled Jobs (Monday):\n" +
            "  WO-501: 2,800 ft continuous 144F Armored Fiber + 2x Splice Enclosure A + 4x 24F Splice Trays\n" +
            "  WO-502: 1,200 ft continuous 144F Armored Fiber + 1x Splice Enclosure A + 2x 24F Splice Trays\n\n" +
            "Warehouse Yard Inventory:\n" +
            "  144F Armored Fiber: 4,400 ft total (shows 'In Stock' in ERP!)\n" +
            "    -> Reel #14 (1,600 ft), Reel #19 (1,500 ft), Reel #22 (1,300 ft)\n" +
            "  Splice Enclosure A: 3 on hand\n" +
            "  24F Splice Trays:   4 on hand (Vendor PO #8812 for 20 due Wednesday)",
          timingText: "Checked 2 work orders against physical yard reels in 3ms · Runs locally",
          savingsText: "~$5,700 in blown crew days avoided with one $76 local pickup + schedule swap",
          resultSummary:
            "One $76 counter pickup on Friday afternoon and one smart schedule swap prevents two wasted crew days (~$5,700) and cuts leftover reel scrap.",
          itemHeader: "Work Order / Part",
          rows: [
            {
              item: "WO-501 · 144F Fiber",
              gate: "STOP",
              wrong: "Yard has 4,400 ft total, but the longest single reel is only 1,600 ft, cannot pull 2,800 ft continuously.",
              whyCost: "~$3,200 blown crew day or an unapproved mid-span splice.",
              citation: "Physical Single-Reel Length Check",
              action: "Move WO-501 to Thursday (5,000-ft master reel arrives); run WO-502 Monday instead."
            },
            {
              item: "WO-502 · Splice Trays",
              gate: "STOP",
              wrong: "Monday's jobs need 6 trays, only 4 are on the shelf, and PO #8812 doesn't arrive until Wednesday.",
              whyCost: "~$2,500 wasted second truck roll over two $38 parts.",
              citation: "Schedule Demand vs. Shelf + PO Arrival Check",
              action: "Pick up 2 trays at the local distributor Friday afternoon ($76)."
            },
            {
              item: "WO-502 · 144F Fiber",
              gate: "PASS",
              wrong: "1,200 ft job fits cleanly on Reel #22 (1,300 ft) with only 100 ft leftover.",
              whyCost: "Minimizes wasted cable tail scrap.",
              citation: "Best-Fit Reel Allocation",
              action: "Tag Reel #22 in yard bay for Monday Crew C."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Friday Yard Pick List, Counter Buy & Crew Swap",
            to: "Warehouse Yard Lead · Crew Dispatch",
            subject: "Friday Yard Action: $76 Local Tray Pickup + Swap WO-501 to Thursday (Saves ~$5,700)",
            bullets: [
              "RESCHEDULE WO-501 → THURSDAY: Largest yard reel is 1,600 ft vs. 2,800 ft continuous pull; wait for 5,000-ft master reel.",
              "LOCAL PICKUP TODAY ($76): Buy 2 × 24F Splice Trays at local counter so Monday runs without waiting on Wed PO #8812.",
              "STAGE MONDAY CREW C (WO-502): Tag Reel #22 (1,300 ft) in bay, leaving only 100 ft tail scrap."
            ],
            buttonLabel: "Approve Yard Plan & Counter Pickup (Demo)"
          }
        },
        mirror: {
          toggleLabel: "Same Tool for a Machine Shop",
          heading: "Friday Shop-Floor Check: Before You Load a $150/hr CNC Machine",
          subtitle: "Catches short leftover metal bar drops and missing bolts 72 hours before Monday shift setup.",
          todaySteps: [
            { time: "Friday PM", text: "ERP shows 124\" of 6061-T6 aluminum bar in stock, so Monday's CNC job gets released." },
            { time: "Monday 7:00 AM", text: "Machinist loads the bar feeder and discovers three short 40\" drops + 6 missing titanium bolts." },
            { time: "Monday 10:00 AM", text: "$150/hr 5-axis CNC sits idle while buyer pays rush shipping, losing $1,800." }
          ],
          tomorrowSteps: [
            { time: "Friday 8:00 AM", text: "Open the connected shop kitting system linking Monday's CNC jobs, physical bar drops, and open POs." },
            { time: "Friday 8:00:01 AM", text: "Short bar-drop trap (44\" max vs. 72\" needed) and 6-bolt shortage flag immediately." },
            { time: "Friday 8:05 AM", text: "Approve $42 local bolt run + run JOB-311 first on Bar #C for zero idle spindle hours." }
          ],
          inputLabel: "BEFORE: Monday CNC schedule vs. physical bar-stock drops & hardware bins",
          inputTag: "2 CNC Jobs + Shop Stock",
          inputData:
            "Scheduled CNC Jobs (Monday: $150/hr 5-Axis Mill):\n" +
            "  JOB-310: 6061-T6 2\" Bar (72\" continuous) + 12x M8 Titanium Bolts + 2x Carbide Endmills\n" +
            "  JOB-311: 6061-T6 2\" Bar (30\" continuous) +  8x M8 Titanium Bolts\n\n" +
            "Shop Floor Inventory:\n" +
            "  6061-T6 2\" Bar: 124\" total (shows 'In Stock' in ERP!)\n" +
            "    -> Bar #A (44\"), Bar #B (42\"), Bar #C (38\")\n" +
            "  M8 Titanium Bolts: 14 in bin (Vendor PO #409 due Tuesday PM)",
          timingText: "Checked 2 CNC jobs against physical bar lengths in 3ms · Runs locally",
          savingsText: "$1,800 idle CNC shift avoided · $42 local bolt pickup flagged Friday",
          resultSummary:
            "The exact same physical-length and bin check stops a $42 bolt shortage or short bar drop from sitting a $150/hr CNC machine idle on Monday morning.",
          itemHeader: "Job / Material",
          rows: [
            {
              item: "JOB-310 · 6061-T6 Bar",
              gate: "STOP",
              wrong: "ERP shows 124\" in stock, but the longest bar drop is 44\", too short for a continuous 72\" run.",
              whyCost: "$1,200 lost 8-hour CNC machine shift and teardown.",
              citation: "Physical Bar-Length Continuity Check",
              action: "Run JOB-311 Monday morning; schedule JOB-310 after 12-ft stock arrives."
            },
            {
              item: "JOB-311 · M8 Bolts",
              gate: "STOP",
              wrong: "Both jobs need 20 bolts total, only 14 are in the bin, and the PO lands Tuesday afternoon.",
              whyCost: "$600 delayed assembly and overnight rush shipping.",
              citation: "Bin Stock vs. Incoming PO Check",
              action: "Grab 10 bolts at the local fastener counter Friday ($42)."
            },
            {
              item: "JOB-311 · 6061-T6 Bar",
              gate: "PASS",
              wrong: "30\" run fits cleanly on Bar #C (38\"), leaving a small 8\" remnant.",
              whyCost: "Uses up leftover stock with minimal scrap.",
              citation: "Best-Fit Drop Allocation",
              action: "Stage Bar #C on CNC Cell 2 kit cart."
            }
          ],
          draftOutput: {
            kind: "Pre-Drafted Shop-Floor Kit Order & CNC Sequence Swap",
            to: "Shop Floor Supervisor · Purchasing",
            subject: "Friday Kit Alert: $42 Bolt Pickup + Swap JOB-311 Ahead of JOB-310 ($1,800 Saved)",
            bullets: [
              "SWAP SCHEDULE: Run JOB-311 Monday morning on Bar #C (38\"); move JOB-310 behind incoming 12-ft 6061-T6 bar stock.",
              "FASTENER COUNTER ($42): Pick up 10 × M8 Titanium Bolts Friday afternoon so you don't wait on Tuesday PM PO #409.",
              "STAGE CART: Tag Bar #C + 8 bolts for CNC Cell 2 zero-delay Monday startup."
            ],
            buttonLabel: "Approve Shop Kit & Swap (Demo)"
          }
        }
      }
    }
  ];

  const state = {
    activeId: "01",
    domainMode: "telecom",
    hasRun: true,
    runCount: 1,
    approvedKeys: {}
  };

  const roleListEl = document.getElementById("role-list");
  const roleStageEl = document.getElementById("role-stage");
  const scaleButtons = document.querySelectorAll(".scale-btn");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === "string") {
      node.textContent = text;
    }
    return node;
  }

  function getActiveBreakdown() {
    for (let i = 0; i < BREAKDOWNS.length; i += 1) {
      if (BREAKDOWNS[i].id === state.activeId) {
        return BREAKDOWNS[i];
      }
    }
    return BREAKDOWNS[0];
  }

  function currentDraftKey() {
    return state.activeId + ":" + state.domainMode;
  }

  function gateMeta(gate) {
    const key = String(gate || "").toUpperCase();
    return GATE_META[key] || GATE_META.HELD;
  }

  function countGates(rows) {
    const counts = { STOP: 0, WARN: 0, PASS: 0, HELD: 0 };
    for (let i = 0; i < rows.length; i += 1) {
      const key = String(rows[i].gate || "").toUpperCase();
      if (Object.prototype.hasOwnProperty.call(counts, key)) {
        counts[key] += 1;
      }
    }
    return counts;
  }

  function applyScale(scaleValue) {
    const valid = VALID_SCALES.indexOf(String(scaleValue)) !== -1 ? String(scaleValue) : "100";
    document.documentElement.setAttribute("data-scale", valid);

    for (let i = 0; i < scaleButtons.length; i += 1) {
      const btn = scaleButtons[i];
      const isMatch = btn.getAttribute("data-scale") === valid;
      btn.setAttribute("aria-pressed", String(isMatch));
      if (isMatch) {
        btn.classList.add("is-active");
      } else {
        btn.classList.remove("is-active");
      }
    }

    try {
      window.localStorage.setItem("daylabs-text-scale", valid);
    } catch (_err) {
      // Ignore storage restrictions in private browsing.
    }
  }

  function initScaleControl() {
    let initialScale = "100";
    try {
      const stored = window.localStorage.getItem("daylabs-text-scale");
      if (stored && VALID_SCALES.indexOf(stored) !== -1) {
        initialScale = stored;
      }
    } catch (_err) {
      initialScale = "100";
    }
    applyScale(initialScale);

    for (let i = 0; i < scaleButtons.length; i += 1) {
      scaleButtons[i].addEventListener("click", function () {
        applyScale(this.getAttribute("data-scale"));
      });
    }
  }

  function selectRole(roleId, updateHash) {
    state.activeId = roleId;
    state.domainMode = "telecom";
    state.hasRun = true;
    state.runCount += 1;

    if (updateHash) {
      updateUrlHash(state.activeId, state.domainMode);
    }

    renderRoleNav();
    renderStage();
  }

  function renderRoleNav() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < BREAKDOWNS.length; i += 1) {
      const item = BREAKDOWNS[i];
      const isActive = item.id === state.activeId;

      const btn = el("button", isActive ? "role-btn is-active" : "role-btn");
      btn.setAttribute("type", "button");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isActive));
      btn.setAttribute("data-role-id", item.id);

      const num = el("span", "role-btn-num", item.id);
      const body = el("span", "role-btn-body");
      body.appendChild(el("span", "role-btn-title", item.shortTitle));
      body.appendChild(el("span", "role-btn-meta", item.salaryShort));

      btn.appendChild(num);
      btn.appendChild(body);

      btn.addEventListener("click", function () {
        selectRole(item.id, true);
      });

      fragment.appendChild(btn);
    }

    roleListEl.replaceChildren(fragment);
  }

  const BRIEF_TIEINS = {
    "01": {
      label: "From the A3 Brief:",
      text: "Catches missing drawings and statutory clocks before filing, and works across the city counter too so review staff are not buried flagging routine issues by hand."
    },
    "02": {
      label: "From the A3 Brief:",
      text: "Catches defects at the source while crews are still on site, turning top-operator closeout checks into repeatable standard work instead of 3-week carrier rejections."
    },
    "03": {
      label: "From the A3 Brief:",
      text: "Replaces human copy-paste reconciliation across mismatched legacy ERPs with instant contract verification before checks or invoices go out."
    },
    "04": {
      label: "From the A3 Brief:",
      text: "Stops local department scorecards from overriding global revenue by ranking the exact stalled handoffs blocking live connected sites and MRR."
    },
    "05": {
      label: "From the A3 Brief:",
      text: "Mistake-proofs compliance at the source, catching expired insurance, bonds, and suspended state licenses before crews roll or Friday ACH batches run."
    },
    "06": {
      label: "From the A3 Brief:",
      text: "Codifies what your best engineers and project managers know into repeatable standard checks so every estimator spots moratoriums and agency traps on day one."
    },
    "07": {
      label: "From the A3 Brief:",
      text: "Prevents 8 to 12 week long-lead spec drift and Friday short-reel shortages from turning into Monday field scrambles and wasted crew days."
    }
  };

  function buildHiringRealityCard(item) {
    const card = el("section", "specimen");
    card.setAttribute("aria-label", "Operational handoff summary");

    const top = el("div", "specimen-top");
    const left = el("div");
    left.appendChild(el("div", "spec-kicker", "HANDOFF " + item.id + " · OPERATIONAL REALITY"));
    left.appendChild(el("h2", "stage-title", item.fullTitle));

    const actions = el("div", "stage-actions");
    actions.appendChild(el("span", "salary-badge", item.salaryBand));
    const mdLink = el("a", "md-link-btn", "Full Breakdown (.md) →");
    mdLink.setAttribute("href", resolveRepoHref(item.markdownHref));
    actions.appendChild(mdLink);

    top.appendChild(left);
    top.appendChild(actions);
    card.appendChild(top);

    const grid = el("div", "reality-grid");

    const box1 = el("div", "reality-box");
    box1.appendChild(el("span", "reality-label", "The operational handoff"));
    box1.appendChild(el("p", "reality-headline", item.hiringTitle));
    box1.appendChild(el("p", "reality-text", item.hiringRoleNote));

    const box2 = el("div", "reality-box");
    box2.appendChild(el("span", "reality-label", "Where silos break today"));
    box2.appendChild(el("p", "reality-text", item.dailyHeadache));

    const box3 = el("div", "reality-box reality-box-day1");
    box3.appendChild(el("span", "reality-label", "What changes with floor tooling"));
    box3.appendChild(el("p", "reality-text", item.dayOneChange));

    grid.appendChild(box1);
    grid.appendChild(box2);
    grid.appendChild(box3);
    card.appendChild(grid);

    const tie = BRIEF_TIEINS[item.id];
    if (tie) {
      const tieBar = el("div", "brief-tiein");
      const tieP = el("p", "brief-tiein-text");
      tieP.appendChild(el("strong", "", tie.label + " "));
      tieP.appendChild(document.createTextNode(tie.text));
      const tieLink = el("a", "brief-tiein-link", "Read Operational Brief →");
      tieLink.setAttribute("href", "../");
      tieBar.appendChild(tieP);
      tieBar.appendChild(tieLink);
      card.appendChild(tieBar);
    }

    return card;
  }

  function buildWorkdayCard(demo) {
    const card = el("section", "specimen");
    card.setAttribute("aria-label", "Today versus Tomorrow workday comparison");

    card.appendChild(el("div", "spec-kicker", "WORKDAY COMPARISON"));
    card.appendChild(el("h3", "demo-heading", "Manual workflow vs. automated checks"));

    const grid = el("div", "workday-grid");

    // Today column
    const todayCol = el("div", "workday-col");
    const todayHead = el("div", "workday-header");
    todayHead.appendChild(el("h4", "workday-title", "BEFORE: Manual Handoff"));
    todayHead.appendChild(el("span", "workday-tag", "Copy-paste & surprise delays"));
    todayCol.appendChild(todayHead);

    const todayList = el("ol", "timeline-list");
    for (let i = 0; i < demo.todaySteps.length; i += 1) {
      const step = demo.todaySteps[i];
      const li = el("li", "timeline-item");
      li.appendChild(el("span", "timeline-time", step.time));
      li.appendChild(el("p", "timeline-desc", step.text));
      todayList.appendChild(li);
    }
    todayCol.appendChild(todayList);

    // Tomorrow column
    const futureCol = el("div", "workday-col workday-col-future");
    const futureHead = el("div", "workday-header");
    futureHead.appendChild(el("h4", "workday-title", "AFTER: Automated Check"));
    futureHead.appendChild(el("span", "workday-tag", "Instant flags + 1-click sign-off"));
    futureCol.appendChild(futureHead);

    const futureList = el("ol", "timeline-list");
    for (let j = 0; j < demo.tomorrowSteps.length; j += 1) {
      const step = demo.tomorrowSteps[j];
      const li = el("li", "timeline-item");
      li.appendChild(el("span", "timeline-time", step.time));
      li.appendChild(el("p", "timeline-desc", step.text));
      futureList.appendChild(li);
    }
    futureCol.appendChild(futureList);

    grid.appendChild(todayCol);
    grid.appendChild(futureCol);
    card.appendChild(grid);

    return card;
  }

  function buildGateBadge(gate) {
    const meta = gateMeta(gate);
    const pill = el("span", "gate-pill " + meta.cls);
    pill.appendChild(el("span", "gate-code", String(gate).toUpperCase()));
    pill.appendChild(el("span", "gate-plain", meta.plain));
    return pill;
  }

  function buildReadyToSendCard(demo) {
    const draft = demo.draftOutput;
    const key = currentDraftKey();
    const isApproved = Boolean(state.approvedKeys[key]);

    const card = el("div", "future-action-card");

    const bar = el("div", "future-action-bar");
    bar.appendChild(el("span", "future-action-kicker", "HUMAN SIGN-OFF · READY-TO-SEND DRAFT"));
    bar.appendChild(el("span", "future-action-badge", draft.kind));
    card.appendChild(bar);

    const body = el("div", "future-action-body");

    const meta = el("div", "draft-meta");
    const toRow = el("div", "draft-meta-row");
    toRow.appendChild(el("span", "draft-meta-key", "TO:"));
    toRow.appendChild(el("span", "draft-meta-val", draft.to));

    const subjRow = el("div", "draft-meta-row");
    subjRow.appendChild(el("span", "draft-meta-key", "SUBJECT:"));
    subjRow.appendChild(el("span", "draft-meta-val", draft.subject));

    meta.appendChild(toRow);
    meta.appendChild(subjRow);
    body.appendChild(meta);

    const list = el("ul", "draft-bullets");
    for (let i = 0; i < draft.bullets.length; i += 1) {
      list.appendChild(el("li", "", draft.bullets[i]));
    }
    body.appendChild(list);

    const controls = el("div", "future-action-controls");
    const approveBtn = el(
      "button",
      isApproved ? "btn-approve is-approved" : "btn-approve",
      isApproved ? "✓ Approved · Logged to Audit Trail (Demo)" : draft.buttonLabel
    );
    approveBtn.setAttribute("type", "button");
    approveBtn.setAttribute("id", "approve-draft-btn");
    approveBtn.setAttribute("aria-pressed", String(isApproved));
    approveBtn.addEventListener("click", function () {
      state.approvedKeys[key] = !state.approvedKeys[key];
      renderStage();
    });

    const note = el(
      "span",
      isApproved ? "approve-note is-approved" : "approve-note",
      isApproved
        ? "Approved in demo: exact rule citations & timestamp saved. Click again to reset."
        : "Human stays in charge: nothing sends until you click Approve."
    );

    controls.appendChild(approveBtn);
    controls.appendChild(note);
    body.appendChild(controls);

    card.appendChild(body);
    return card;
  }

  function buildAfterOutput(demo) {
    if (!state.hasRun) {
      const idle = el("div", "after-idle");
      idle.textContent =
        "Click \"Run Automated System Check\" above to run the check and preview the flagged defects + ready-to-send approval card.";
      return idle;
    }

    const wrap = el("div", "after-results");

    const banner = el("div", "after-banner");
    const counts = countGates(demo.rows);
    const gateRow = el("div", "gate-counts");

    const order = ["STOP", "WARN", "PASS", "HELD"];
    for (let i = 0; i < order.length; i += 1) {
      const g = order[i];
      if (counts[g] > 0) {
        const meta = gateMeta(g);
        const pill = el("span", "gate-pill gate-pill-inline " + meta.cls);
        pill.textContent = counts[g] + " " + g + " · " + meta.plain;
        gateRow.appendChild(pill);
      }
    }

    banner.appendChild(gateRow);
    banner.appendChild(el("div", "savings-callout", demo.savingsText));
    wrap.appendChild(banner);

    const tableWrap = el("div", "audit-table-wrap");
    const boxBar = el("div", "box-bar");
    boxBar.appendChild(el("span", "box-bar-title", "AFTER: What gets caught automatically in 1 second"));
    boxBar.appendChild(el("span", "box-bar-tag", demo.rows.length + " items reviewed"));
    tableWrap.appendChild(boxBar);

    const table = el("table", "audit-table");
    const headers = [demo.itemHeader, "Status", "What's Wrong", "Why It Costs Money", "What To Do Next"];

    const thead = el("thead");
    const headRow = el("tr");
    for (let c = 0; c < headers.length; c += 1) {
      headRow.appendChild(el("th", "", headers[c]));
    }
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = el("tbody");
    for (let r = 0; r < demo.rows.length; r += 1) {
      const rowData = demo.rows[r];
      const tr = el("tr", rowData.gate === "STOP" ? "row-stop" : "");

      const tdItem = el("td", "cell-item", rowData.item);
      tdItem.setAttribute("data-label", headers[0]);

      const tdGate = el("td");
      tdGate.setAttribute("data-label", headers[1]);
      tdGate.appendChild(buildGateBadge(rowData.gate));

      const tdWrong = el("td", "cell-wrong", rowData.wrong);
      tdWrong.setAttribute("data-label", headers[2]);

      const tdWhy = el("td");
      tdWhy.setAttribute("data-label", headers[3]);
      tdWhy.appendChild(el("div", "why-cost", rowData.whyCost));
      tdWhy.appendChild(el("div", "rule-citation", "Rule: " + rowData.citation));

      const tdAction = el("td", "", rowData.action);
      tdAction.setAttribute("data-label", headers[4]);

      tr.appendChild(tdItem);
      tr.appendChild(tdGate);
      tr.appendChild(tdWrong);
      tr.appendChild(tdWhy);
      tr.appendChild(tdAction);
      tbody.appendChild(tr);
    }

    table.appendChild(tbody);
    tableWrap.appendChild(table);
    wrap.appendChild(tableWrap);

    const resultBar = el("p", "result-bar");
    resultBar.appendChild(el("strong", "", "Bottom line: "));
    resultBar.appendChild(document.createTextNode(demo.resultSummary));
    wrap.appendChild(resultBar);

    // Ready-to-Send Future Output Card
    wrap.appendChild(buildReadyToSendCard(demo));

    return wrap;
  }

  function buildDemoSection(item, demo) {
    const section = el("section", "specimen");
    section.setAttribute("aria-label", "Live Before and After Demo");

    const header = el("div", "demo-header");
    const titleBox = el("div");
    titleBox.appendChild(el("div", "spec-kicker", "LIVE EXAMPLE · BEFORE & AFTER"));
    titleBox.appendChild(el("h3", "demo-heading", demo.heading));
    titleBox.appendChild(el("p", "demo-sub", demo.subtitle));

    const toggleBar = el("div", "domain-bar");
    toggleBar.setAttribute("role", "group");
    toggleBar.setAttribute("aria-label", "Switch industry example");

    const telecomBtn = el(
      "button",
      state.domainMode === "telecom" ? "domain-btn is-active" : "domain-btn",
      item.demos.telecom.toggleLabel
    );
    telecomBtn.setAttribute("type", "button");
    telecomBtn.setAttribute("aria-pressed", String(state.domainMode === "telecom"));
    telecomBtn.addEventListener("click", function () {
      if (state.domainMode !== "telecom") {
        state.domainMode = "telecom";
        state.hasRun = true;
        updateUrlHash(state.activeId, state.domainMode);
        renderStage();
      }
    });

    const mirrorBtn = el(
      "button",
      state.domainMode === "mirror" ? "domain-btn is-active" : "domain-btn",
      item.demos.mirror.toggleLabel
    );
    mirrorBtn.setAttribute("type", "button");
    mirrorBtn.setAttribute("aria-pressed", String(state.domainMode === "mirror"));
    mirrorBtn.addEventListener("click", function () {
      if (state.domainMode !== "mirror") {
        state.domainMode = "mirror";
        state.hasRun = true;
        updateUrlHash(state.activeId, state.domainMode);
        renderStage();
      }
    });

    toggleBar.appendChild(telecomBtn);
    toggleBar.appendChild(mirrorBtn);
    header.appendChild(titleBox);
    header.appendChild(toggleBar);
    section.appendChild(header);

    const beforeBox = el("div", "before-box");
    const beforeBar = el("div", "box-bar");
    beforeBar.appendChild(el("span", "box-bar-title", demo.inputLabel));
    beforeBar.appendChild(el("span", "box-bar-tag", demo.inputTag));

    const pre = el("pre", "code-block");
    pre.appendChild(el("code", "", demo.inputData));

    beforeBox.appendChild(beforeBar);
    beforeBox.appendChild(pre);
    section.appendChild(beforeBox);

    const controls = el("div", "demo-controls");
    const btnGroup = el("div", "control-buttons");

    const runBtn = el(
      "button",
      "btn-ink",
      state.hasRun ? "Run System Check Again" : "Run Automated System Check"
    );
    runBtn.setAttribute("type", "button");
    runBtn.setAttribute("id", "run-demo-btn");
    runBtn.addEventListener("click", function () {
      state.hasRun = true;
      state.runCount += 1;
      renderStage();
    });

    const resetBtn = el("button", "btn-outline", "Clear & Reset");
    resetBtn.setAttribute("type", "button");
    resetBtn.setAttribute("id", "reset-demo-btn");
    if (!state.hasRun) {
      resetBtn.setAttribute("disabled", "disabled");
    }
    resetBtn.addEventListener("click", function () {
      state.hasRun = false;
      state.approvedKeys[currentDraftKey()] = false;
      renderStage();
    });

    btnGroup.appendChild(runBtn);
    btnGroup.appendChild(resetBtn);

    const status = el(
      "span",
      state.hasRun ? "run-status is-done" : "run-status",
      state.hasRun ? demo.timingText : "Cleared. Click Run Automated System Check"
    );

    controls.appendChild(btnGroup);
    controls.appendChild(status);
    section.appendChild(controls);

    section.appendChild(buildAfterOutput(demo));

    return section;
  }

  function buildBottomGrid(item) {
    const grid = el("div", "bottom-grid");

    const incCard = el("article", "editorial-card");
    incCard.appendChild(el("div", "spec-kicker", "WHO ALREADY DOES PIECES OF THIS"));
    incCard.appendChild(el("h3", "card-title", "How big companies handle this, and where the gap is"));

    const incChips = el("div", "chip-row");
    for (let i = 0; i < item.incumbents.length; i += 1) {
      incChips.appendChild(el("span", "chip", item.incumbents[i]));
    }
    incCard.appendChild(incChips);

    const rightBlock = el("div", "sub-block");
    rightBlock.appendChild(el("span", "sub-label", "What big companies already use"));
    rightBlock.appendChild(el("p", "sub-copy", item.incumbentRight));

    const gapBlock = el("div", "sub-block");
    gapBlock.appendChild(el("span", "sub-label", "Why mid-size teams still get stuck"));
    gapBlock.appendChild(el("p", "sub-copy", item.incumbentGap));

    incCard.appendChild(rightBlock);
    incCard.appendChild(gapBlock);

    const indCard = el("article", "editorial-card");
    indCard.appendChild(el("div", "spec-kicker", "SAME TOOL · OTHER INDUSTRIES"));
    indCard.appendChild(el("h3", "card-title", "Other businesses solving the exact same bottleneck"));

    const indChips = el("div", "chip-row");
    for (let j = 0; j < item.otherIndustries.length; j += 1) {
      indChips.appendChild(el("span", "chip", item.otherIndustries[j]));
    }
    indCard.appendChild(indChips);

    indCard.appendChild(
      el(
        "p",
        "sub-copy",
        "Every number, salary benchmark, and public law cited above is backed by clickable primary sources in the full written breakdown."
      )
    );

    const foot = el("div", "card-foot");
    foot.appendChild(el("span", "", item.slug + ".md"));
    const link = el("a", "md-link-btn", "Read Full Breakdown & Sources →");
    link.setAttribute("href", resolveRepoHref(item.markdownHref));
    foot.appendChild(link);
    indCard.appendChild(foot);

    grid.appendChild(incCard);
    grid.appendChild(indCard);
    return grid;
  }

  function renderStage() {
    const item = getActiveBreakdown();
    const demo = item.demos[state.domainMode] || item.demos.telecom;
    const fragment = document.createDocumentFragment();
    fragment.appendChild(buildHiringRealityCard(item));
    fragment.appendChild(buildWorkdayCard(demo));
    fragment.appendChild(buildDemoSection(item, demo));
    fragment.appendChild(buildBottomGrid(item));
    roleStageEl.replaceChildren(fragment);
  }

  function applyFromHash() {
    const hash = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    if (!hash) {
      return false;
    }
    if (Object.prototype.hasOwnProperty.call(HASH_MAP, hash)) {
      const target = HASH_MAP[hash];
      state.activeId = target.id;
      state.domainMode = target.mode;
      state.hasRun = true;
      return true;
    }
    for (let i = 0; i < BREAKDOWNS.length; i += 1) {
      if (BREAKDOWNS[i].slug === hash || BREAKDOWNS[i].id === hash) {
        state.activeId = BREAKDOWNS[i].id;
        state.domainMode = "telecom";
        state.hasRun = true;
        return true;
      }
    }
    return false;
  }

  window.__daylabsResolveRepoHref = resolveRepoHref;

  function initThemeToggle() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    function applyTheme(mode) {
      const dark = mode === "dark";
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      if (themeBtn) {
        themeBtn.textContent = dark ? "Light" : "Dark";
        themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      }
    }
    let initial = "light";
    try {
      const saved = window.localStorage.getItem("daylabs_a3_theme");
      if (saved === "dark" || saved === "light") {
        initial = saved;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initial = "dark";
      }
    } catch (_err) {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initial = "dark";
      }
    }
    applyTheme(initial);
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem("daylabs_a3_theme", next);
        } catch (_err) {
          // Ignore storage restrictions.
        }
      });
    }
  }

  hydrateStaticRepoLinks();
  initScaleControl();
  initThemeToggle();
  applyFromHash();
  renderRoleNav();
  renderStage();

  window.addEventListener("hashchange", function () {
    if (applyFromHash()) {
      renderRoleNav();
      renderStage();
    }
  });
})();
