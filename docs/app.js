/* DayLabs Software (Personal Lab of Daynin): A3 Brief & Influences Controller
 * Strictly DOM-safe: createElement, textContent, setAttribute, replaceChildren.
 * Zero unsafe HTML string sinks, zero external dependencies, zero network calls.
 */

(function () {
  "use strict";

  const REPO_BASE = "https://github.com/DaylabsSoftware/demo";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ------------------------------------------------------------------------
   * SECTION 06: CROSS-INDUSTRY FAILURE PATTERNS (LINKED TO SEPARATE /demos/)
   * ---------------------------------------------------------------------- */
  const ESSENCES = [
    {
      id: "copy-paste",
      label: "Copy-Paste & Process Proxy",
      title: "Pattern 1: Hiring humans as copy-paste bridges and defending broken steps",
      telecom:
        "Supervisor fills out a purchase requisition form and hands it to another person to re-type into an ERP. A throwaway Playwright proof-of-concept gets met with \"who is going to maintain it?\" instead of adding a direct import.",
      other:
        "Finance/AP re-keying PDF invoices across acquired ERPs; 3PL and freight clerks re-typing BOLs and dock appointments across carrier portals.",
      mechanism:
        "Validate intake fields once at the source and route cleanly for approval, eliminating manual re-entry across systems.",
      demoHref: "demos/#billing",
      demoLabel: "Open 03 Billing Demo",
      cites: ["S1", "S5", "S4"]
    },
    {
      id: "lead-time",
      label: "Long-Lead Blindness",
      title: "Pattern 2: Upstream spec changes nobody downstream finds out about in time",
      telecom:
        "RF changes a site location on hardware with an 8-12 week lead time, leaving Construction scrambling weeks later when crews or parts are already lined up.",
      other:
        "Commercial GC: architect revises a panel spec and electrical arrives with the wrong gear. Job Shop: drawing revision sits in email while the floor runs a whole batch wrong.",
      mechanism:
        "Cross-check scheduled jobs against physical yard reels, open POs, and spec revisions 72 hours early so shortages get caught on Friday, not Monday morning.",
      demoHref: "demos/#yard",
      demoLabel: "Open 07 Yard Kitting Demo",
      cites: ["S9", "S12"]
    },
    {
      id: "local-metric",
      label: "Local Scorecard / $0 Revenue",
      title: "Pattern 3: Department hits its own numbers while the company earns $0",
      telecom:
        "Permitting hits its permit quota building \"islands of dark fiber\" with no live node tie-in, producing zero monthly recurring revenue (MRR), which is what actually pays the bills.",
      other:
        "Freight/3PL: dispatch hits load count while racking up 2-hr yard detention and port demurrage. Construction: crew finishes fast, but missing closeout certs freeze 10% retainage for 90 days.",
      mechanism:
        "Rank every open handoff by blocked corridor miles, stuck retainage, or daily fees so teams clear the 2 bottlenecks holding up real revenue first.",
      demoHref: "demos/#joint-use",
      demoLabel: "Open 04 Joint Use Demo",
      cites: ["S6", "S2", "S7"]
    },
    {
      id: "hero-silo",
      label: "Best Know-How Trapped + Siloed IT",
      title: "Pattern 4: Best judgment trapped in a few heads while IT builds from a silo",
      telecom:
        "Top project managers drive routes solo to carry results; senior engineers burn hours comparing PDFs; internal software teams build around 3 acquisition ERPs without ever walking the workflow.",
      other:
        "Estimating/Civil/Solar: one veteran knows every city's trap while newer estimators bid blind. Enterprise IT: internal software mirrors the broken org chart.",
      mechanism:
        "Codify what veteran operators check by instinct into plain-English pre-flight gates with exact rule citations so newer hires catch the same hazards on day one.",
      demoHref: "demos/#estimating",
      demoLabel: "Open 06 Pre-Bid Demo",
      cites: ["S13", "S15", "S14", "S8"]
    }
  ];

  /* ------------------------------------------------------------------------
   * OPTIONAL INFLUENCES & MENTAL MODELS (COLLAPSED BY DEFAULT AT BOTTOM)
   * ---------------------------------------------------------------------- */
  const SOURCES = {
    S1: {
      id: "S1",
      short: "Bezos 2016",
      author: "Jeff Bezos, 2016 Letter to Shareholders (Apr 2017)",
      quote:
        "\"Good process serves you so you can serve customers. But if you're not watchful, the process can become the thing. This can happen very easily in large organizations. The process becomes the proxy for the result you want. You stop looking at outcomes and just make sure you're doing the process right.\""
    },
    S2: {
      id: "S2",
      short: "Deming 1986",
      author: "W. Edwards Deming, Out of the Crisis (MIT Press, 1986)",
      quote:
        "\"I should estimate that in my experience most troubles and most possibilities for improvement add up to the proportions something like this: 94% belongs to the system (responsibility of management), 6% special.\" (p. 315). Point 9: \"Break down barriers between departments.\" (p. 24)"
    },
    S3: {
      id: "S3",
      short: "Ohno 1988",
      author: "Taiichi Ohno, Toyota Production System (Productivity Press, 1988)",
      quote:
        "Defined the seven classic wastes (muda): overproduction, waiting, transportation/handoffs, over-processing, inventory/queues, unnecessary motion, and defects/rework."
    },
    S4: {
      id: "S4",
      short: "Liker 2004",
      author: "Jeffrey K. Liker, The Toyota Way (McGraw-Hill, 2004, Ch. 3)",
      quote:
        "8th Waste: \"Unused employee creativity. Losing time, ideas, skills, improvements, and learning opportunities by not engaging or listening to your employees.\""
    },
    S5: {
      id: "S5",
      short: "David 1990",
      author: "Paul A. David, \"The Dynamo and the Computer,\" American Economic Review (1990)",
      quote:
        "Early factories replaced their central steam engine with an electric motor while keeping the exact same old line-shafts and floor layout. Productivity barely moved for decades until workflows were redesigned around how the new tool actually worked."
    },
    S6: {
      id: "S6",
      short: "Goldratt 1984",
      author: "Eliyahu M. Goldratt, The Goal (1984) & The Haystack Syndrome (1990)",
      quote:
        "\"A system of local optimums is not an optimum system at all; it is a very inefficient system.\""
    },
    S7: {
      id: "S7",
      short: "Deming Pt 8",
      author: "W. Edwards Deming, Out of the Crisis (1986, Point 8 & pp. 58-59)",
      quote:
        "Point 8: \"Drive out fear, so that everyone may work effectively for the company.\" Elaboration (pp. 58-59): \"A common denominator of fear in any form, anywhere, is loss from impaired performance and padded figures.\""
    },
    S8: {
      id: "S8",
      short: "Conway 1968",
      author: "Melvin E. Conway, \"How Do Committees Invent?\" Datamation (Apr 1968)",
      quote:
        "\"Organizations which design systems (in the broad sense used here) are constrained to produce designs which are copies of the communication structures of these organizations.\""
    },
    S9: {
      id: "S9",
      short: "Shingo 1986",
      author: "Shigeo Shingo, Zero Quality Control: Source Inspection and the Poka-Yoke System (1986, p. 82)",
      quote:
        "\"Defects arise because errors are made; the two have a cause-and-effect relationship. ... Yet errors will not turn into defects if feedback and action take place at the error stage.\""
    },
    S10: {
      id: "S10",
      short: "Bezos Mechanisms",
      author: "Jeff Bezos, Amazon Operational Maxim",
      quote:
        "\"Good intentions never work, you need good mechanisms to make anything happen.\""
    },
    S11: {
      id: "S11",
      short: "Hofstadter 2013",
      author: "Douglas Hofstadter & Emmanuel Sander, Surfaces and Essences (Basic Books, 2013)",
      quote:
        "\"Analogy-making: the meat and potatoes, the heart and soul, the fuel and fire, the gist and the crux, the lifeblood and the wellsprings of thought.\""
    },
    S12: {
      id: "S12",
      short: "Shewhart 1931",
      author: "Walter A. Shewhart, Economic Control of Quality of Manufactured Product (Bell Labs, 1931)",
      quote:
        "Established scientific process control at Bell Telephone Laboratories: catching assignable variation actively before defects multiply, rather than inspecting failures after the fact."
    },
    S13: {
      id: "S13",
      short: "Bell System Practices",
      author: "Bell System Practices (BSPs), AT&T / Bell Labs / Western Electric (1920s-1984)",
      quote:
        "Field-tested nine-digit standard practices authored by Bell Labs so any trained technician nationwide could step in and execute to the exact same engineering standard."
    },
    S14: {
      id: "S14",
      short: "Genchi Genbutsu",
      author: "Jeffrey K. Liker, The Toyota Way (2004, Principle 12)",
      quote:
        "\"Go and see for yourself to thoroughly understand the situation (genchi genbutsu).\""
    },
    S15: {
      id: "S15",
      short: "TWI 1940-45",
      author: "Training Within Industry (TWI), U.S. War Manpower Commission (1940-45) -> Toyota (1951-52)",
      quote:
        "Co-led by Western Electric's Walter Dietz; trained 1.75M+ supervisors in Job Instruction and Job Methods to raise entry-level floor performance, then adopted by Toyota in 1951-52 as a bedrock of TPS."
    },
    S16: {
      id: "S16",
      short: "Munger / Jacobi",
      author: "Charlie Munger, Poor Charlie's Almanack (Talk Four, quoting Carl Jacobi)",
      quote:
        "\"It's not enough to think about problems forward. You must also think in reverse... Many problems cannot be solved forward. And that's why the great mathematician Carl Jacobi so often said, 'Invert, always invert.'\""
    }
  };

  const state = {
    sourcesVisible: false,
    sourceId: "S1",
    essenceId: "copy-paste"
  };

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

  function hydrateRepoLinks() {
    const links = document.querySelectorAll("a[data-repo-href]");
    for (let i = 0; i < links.length; i += 1) {
      const rel = links[i].getAttribute("data-repo-href");
      if (rel) {
        links[i].setAttribute("href", resolveRepoHref(rel));
      }
    }
  }

  function selectSource(id, openAndScroll) {
    if (!SOURCES[id]) return;
    state.sourceId = id;
    renderSources();
    const btns = document.querySelectorAll(".cite-btn[data-source]");
    for (let i = 0; i < btns.length; i += 1) {
      const active = btns[i].getAttribute("data-source") === id;
      btns[i].classList.toggle("is-selected", active);
    }
    if (openAndScroll) {
      const drawer = document.getElementById("influences-drawer");
      if (drawer) {
        drawer.open = true;
        const hint = drawer.querySelector(".influences-toggle-hint");
        if (hint) {
          hint.textContent = "Collapse";
        }
        if (typeof drawer.scrollIntoView === "function") {
          drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    }
  }

  function makeCiteButton(id) {
    const src = SOURCES[id];
    const btn = el("button", "cite-btn", src ? src.short : id);
    btn.setAttribute("type", "button");
    btn.setAttribute("data-source", id);
    btn.setAttribute("title", src ? src.author : id);
    if (state.sourceId === id) btn.classList.add("is-selected");
    btn.addEventListener("click", function () {
      selectSource(id, true);
    });
    return btn;
  }

  function wireStaticCitations() {
    const buttons = document.querySelectorAll(".cite-btn[data-source]");
    for (let i = 0; i < buttons.length; i += 1) {
      const id = buttons[i].getAttribute("data-source");
      if (SOURCES[id]) {
        buttons[i].setAttribute("title", SOURCES[id].author);
        buttons[i].addEventListener("click", function () {
          selectSource(id, true);
        });
      }
    }
  }

  function setSourcesVisible(visible) {
    state.sourcesVisible = Boolean(visible);
    document.documentElement.setAttribute("data-sources", state.sourcesVisible ? "on" : "off");
    const toggleBtn = document.getElementById("sources-toggle-btn");
    if (toggleBtn) {
      toggleBtn.textContent = state.sourcesVisible ? "Sources: On" : "Sources: Off";
      toggleBtn.classList.toggle("is-active", state.sourcesVisible);
      toggleBtn.setAttribute("aria-pressed", state.sourcesVisible ? "true" : "false");
    }
    const buttons = document.querySelectorAll(".cite-btn[data-source]");
    for (let i = 0; i < buttons.length; i += 1) {
      buttons[i].hidden = !state.sourcesVisible;
    }
    renderEssences();
  }

  function renderEssences() {
    const bar = document.getElementById("essence-bar");
    const stage = document.getElementById("essence-stage");
    if (!bar || !stage) return;

    const pills = ESSENCES.map(function (item) {
      const active = item.id === state.essenceId;
      const btn = el("button", "tab-pill" + (active ? " is-active" : ""), item.label);
      btn.setAttribute("type", "button");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.addEventListener("click", function () {
        state.essenceId = item.id;
        renderEssences();
      });
      return btn;
    });
    bar.replaceChildren.apply(bar, pills);

    const active = ESSENCES.find(function (e) { return e.id === state.essenceId; }) || ESSENCES[0];
    const card = el("div", "essence-card");
    card.appendChild(el("h4", "essence-title", active.title));

    const grid = el("div", "essence-grid");

    const c1 = el("div", "essence-cell");
    c1.appendChild(el("div", "essence-cell-k", "In Telecom (Section 02)"));
    c1.appendChild(document.createTextNode(active.telecom));

    const c2 = el("div", "essence-cell");
    c2.appendChild(el("div", "essence-cell-k", "Other Industries"));
    c2.appendChild(document.createTextNode(active.other));

    const c3 = el("div", "essence-cell");
    c3.appendChild(el("div", "essence-cell-k", "What Internal Tooling Catches"));
    c3.appendChild(document.createTextNode(active.mechanism));
    const jumpWrap = el("div", "essence-cites");
    const tryLink = el("a", "mini-btn", active.demoLabel + " \u2192");
    tryLink.setAttribute("href", active.demoHref);
    jumpWrap.appendChild(tryLink);
    if (state.sourcesVisible && Array.isArray(active.cites)) {
      for (let j = 0; j < active.cites.length; j += 1) {
        jumpWrap.appendChild(makeCiteButton(active.cites[j]));
      }
    }
    c3.appendChild(jumpWrap);

    grid.appendChild(c1);
    grid.appendChild(c2);
    grid.appendChild(c3);
    card.appendChild(grid);
    stage.replaceChildren(card);
  }

  function renderSources() {
    const activeWrap = document.getElementById("source-active");
    const gridWrap = document.getElementById("sources-grid");
    if (!activeWrap || !gridWrap) return;

    const src = SOURCES[state.sourceId] || SOURCES.S1;
    const head = el("div", "sources-active-head");
    head.appendChild(el("span", "sources-active-title", "[" + src.id + "] " + src.author));
    head.appendChild(el("span", "brick-side-tag", "READING NOTE"));

    const q = el("p", "sources-active-quote", src.quote);
    activeWrap.replaceChildren(head, q);

    const cards = Object.keys(SOURCES).map(function (key) {
      const s = SOURCES[key];
      const card = el("button", "source-card" + (key === state.sourceId ? " is-selected" : ""));
      card.setAttribute("type", "button");
      card.appendChild(el("span", "source-id", "[" + s.id + "] · " + s.short));
      card.appendChild(el("span", "source-name", s.author));
      card.addEventListener("click", function () {
        state.sourceId = key;
        renderSources();
      });
      return card;
    });
    gridWrap.replaceChildren.apply(gridWrap, cards);
  }

  function initControls() {
    const scaleBtns = document.querySelectorAll(".scale-btn[data-scale]");
    for (let i = 0; i < scaleBtns.length; i += 1) {
      scaleBtns[i].addEventListener("click", function () {
        const val = this.getAttribute("data-scale") || "100";
        document.documentElement.setAttribute("data-scale", val);
        for (let j = 0; j < scaleBtns.length; j += 1) {
          const active = scaleBtns[j].getAttribute("data-scale") === val;
          scaleBtns[j].classList.toggle("is-active", active);
          scaleBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
        }
      });
    }

    const themeBtn = document.getElementById("theme-toggle-btn");
    function applyTheme(mode) {
      const dark = mode === "dark";
      document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      if (themeBtn) {
        themeBtn.textContent = dark ? "Light" : "Dark";
        themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
        themeBtn.setAttribute("title", dark ? "Switch to light paper mode" : "Switch to dark mode");
      }
    }

    let initialTheme = "light";
    try {
      const saved = window.localStorage.getItem("daylabs_a3_theme");
      if (saved === "dark" || saved === "light") {
        initialTheme = saved;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initialTheme = "dark";
      }
    } catch (_err) {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initialTheme = "dark";
      }
    }
    applyTheme(initialTheme);

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem("daylabs_a3_theme", next);
        } catch (_err) {
          // Ignore storage restrictions in sandboxed/private views.
        }
      });
    }

    const printBtn = document.getElementById("print-a3-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    const sideBar = document.getElementById("mobile-side-bar");
    const gridEl = document.querySelector(".a3-grid");
    if (sideBar && gridEl) {
      const sideBtns = sideBar.querySelectorAll(".a3-jump-btn[data-side]");
      for (let k = 0; k < sideBtns.length; k += 1) {
        sideBtns[k].addEventListener("click", function () {
          const side = this.getAttribute("data-side") || "all";
          gridEl.setAttribute("data-mobile-side", side);
          for (let m = 0; m < sideBtns.length; m += 1) {
            const active = sideBtns[m].getAttribute("data-side") === side;
            sideBtns[m].classList.toggle("is-active", active);
            sideBtns[m].setAttribute("aria-pressed", active ? "true" : "false");
          }
        });
      }
    }

    const drawer = document.getElementById("influences-drawer");
    if (drawer) {
      const hint = drawer.querySelector(".influences-toggle-hint");
      drawer.addEventListener("toggle", function () {
        if (hint) {
          hint.textContent = drawer.open ? "Collapse" : "Optional · Expand";
        }
      });
    }

    const sourcesToggleBtn = document.getElementById("sources-toggle-btn");
    if (sourcesToggleBtn) {
      sourcesToggleBtn.addEventListener("click", function () {
        setSourcesVisible(!state.sourcesVisible);
      });
    }
  }

  initControls();
  hydrateRepoLinks();
  wireStaticCitations();
  renderSources();
  setSourcesVisible(false);
})();
