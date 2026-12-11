const INDEX_BENCHMARKS = {
  cement: { max: 140 },
  steel: { max: 14000 },
  chippings: { max: 6000 },
  blocks: { max: 16 },
  boards: { max: 120 }
};

function updateTopIndexBars(regionName, rates) {
  const cols = document.querySelectorAll(".bar-plot-area .bar-col");
  if (!cols.length || !rates) return;

  const items = [
    {
      val: Number(rates.cement ?? 108),
      text: `GHS ${Number(rates.cement ?? 108).toFixed(0)}`,
      max: INDEX_BENCHMARKS.cement.max
    },
    {
      val: Number(rates.steel ?? 11450),
      text: `GHS ${Number(rates.steel ?? 11450).toLocaleString()}`,
      max: INDEX_BENCHMARKS.steel.max
    },
    {
      val: Number(rates.chippings ?? 4200),
      text: `GHS ${Number(rates.chippings ?? 4200).toLocaleString()}`,
      max: INDEX_BENCHMARKS.chippings.max
    },
    {
      val: Number(rates.blocks ?? 11.5),
      text: `GHS ${Number(rates.blocks ?? 11.5).toFixed(2)}`,
      max: INDEX_BENCHMARKS.blocks.max
    },
    {
      val: Number(rates.boards ?? 85),
      text: `GHS ${Number(rates.boards ?? 85).toFixed(0)}`,
      max: INDEX_BENCHMARKS.boards.max
    }
  ];

  cols.forEach((col, index) => {
    const item = items[index];
    if (!item) return;

    const valEl = col.querySelector(".bar-val");
    const stickEl = col.querySelector(".bar-stick");

    if (valEl) valEl.textContent = item.text;
    if (stickEl) {
      const pct = Math.max(12, Math.min(92, Math.round((item.val / item.max) * 100)));
      stickEl.style.setProperty("--h", `${pct}%`);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const savedTheme = localStorage.getItem("buildgh_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggleBtn) themeToggleBtn.textContent = "Light Mode";
  }
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem("buildgh_theme", isDark ? "dark" : "light");
      themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }
});
  // =========================================================
  // 0. MOBILE MENU & TOAST HELPER
  // =========================================================
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toastBox = document.getElementById("toastBox");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toastBox) return;
    toastBox.textContent = message;
    toastBox.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBox.classList.add("hidden");
    }, 3500);
  }

  // =========================================================
  // 1. TENDER SHOWCASE (7 SECTORS) & DOCUMENT VAULT MODAL
  // =========================================================
  const tendersData = [
    {
      id: "TND-HSG-01",
      category: "Housing",
      agencyType: "Government Agency",
      issuer: "Ministry of Works & Housing / State Housing Co.",
      title: "Construction of 160-Unit Affordable Apartment Blocks",
      location: "Tema Community 22, Greater Accra",
      budget: "GHS 28,500,000",
      deadline: "18 Jan 2027 • 14:00 GMT",
      classReq: "D1K1 / D2K2",
      scope:
        "Substructure and superstructure reinforced concrete works, sandcrete blockwork, roofing, MEP installations, paved internal access roads, and perimeter walling.",
      docs: [
        { name: "Standard Tender Document (STD_HSG_01.pdf)", size: "2.4 MB" },
        { name: "Architectural & Structural Drawings (DWG_Pack.zip)", size: "14.8 MB" },
        { name: "Priced & Unpriced BOQ Schedule (BOQ_HSG_01.xlsx)", size: "840 KB" },
        { name: "Mandatory Pre-Tender Site Visit Certificate", size: "310 KB" }
      ],
      boq: [
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 120, usedToday: 85, boqTotal: 4500, cumUsed: 1850 },
        { name: "16mm High-Tensile Rebar", unit: "tons", plannedToday: 4, usedToday: 3, boqTotal: 140, cumUsed: 62 },
        { name: "6\" Solid Sandcrete Blocks", unit: "blocks", plannedToday: 650, usedToday: 520, boqTotal: 28000, cumUsed: 11400 },
        { name: "20mm Granite Chippings", unit: "trips", plannedToday: 3, usedToday: 2, boqTotal: 110, cumUsed: 48 }
      ]
    },
    {
      id: "TND-RDS-02",
      category: "Roads",
      agencyType: "Government Agency",
      issuer: "Department of Feeder Roads / Ghana Highway Authority",
      title: "Asphaltic Concrete Upgrading of 22 km Corridor",
      location: "Mankessim – Abura Dunkwa Axis, Central Region",
      budget: "GHS 44,200,000",
      deadline: "25 Jan 2027 • 11:00 GMT",
      classReq: "A1B1 / A2B2",
      scope:
        "Earthworks, sub-base and crushed rock base stabilization, prime and tack coats, 50mm asphaltic concrete wearing course, kerbs, and thermoplastic road markings.",
      docs: [
        { name: "Highway Works Tender Dossier (STD_RDS_02.pdf)", size: "3.1 MB" },
        { name: "Alignment Profile & Cross-Sections (CAD_RDS.pdf)", size: "11.2 MB" },
        { name: "Bill of Quantities — Earthworks & Surfacing", size: "920 KB" }
      ],
      boq: [
        { name: "Crushed Granite Base Aggregate", unit: "trips", plannedToday: 18, usedToday: 15, boqTotal: 650, cumUsed: 290 },
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 90, usedToday: 70, boqTotal: 3200, cumUsed: 1400 },
        { name: "Bitumen Emulsion (MC-30 / K1-60)", unit: "drums", plannedToday: 12, usedToday: 10, boqTotal: 420, cumUsed: 195 },
        { name: "12mm High-Tensile Steel", unit: "tons", plannedToday: 2, usedToday: 2, boqTotal: 75, cumUsed: 34 }
      ]
    },
    {
      id: "TND-BRG-03",
      category: "Bridges",
      agencyType: "Government Agency",
      issuer: "Ministry of Roads & Highways (Bridges Directorate)",
      title: "3-Span Reinforced Concrete Box-Girder River Bridge",
      location: "Pra River Crossing, Western / Central Border",
      budget: "GHS 36,800,000",
      deadline: "02 Feb 2027 • 15:00 GMT",
      classReq: "A1B1 (Bridge Specialist)",
      scope:
        "Bored cast-in-situ concrete piles, pile caps, pier columns, post-tensioned box-girder deck, elastomeric bearings, expansion joints, and riprap abutment protection.",
      docs: [
        { name: "Bridge Engineering Tender Document (STD_BRG_03.pdf)", size: "4.0 MB" },
        { name: "Geotechnical Borehole & River Scour Report", size: "6.5 MB" },
        { name: "Structural Reinforcement & Bar Bending Schedule", size: "5.3 MB" }
      ],
      boq: [
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 200, usedToday: 185, boqTotal: 7800, cumUsed: 3100 },
        { name: "16mm High-Tensile Rebar", unit: "tons", plannedToday: 8, usedToday: 7, boqTotal: 310, cumUsed: 142 },
        { name: "20mm Granite Chippings", unit: "trips", plannedToday: 6, usedToday: 5, boqTotal: 240, cumUsed: 108 },
        { name: "Wawa Formwork Boards", unit: "boards", plannedToday: 80, usedToday: 65, boqTotal: 2200, cumUsed: 980 }
      ]
    },
    {
      id: "TND-DAM-04",
      category: "Dams",
      agencyType: "Government Agency",
      issuer: "Volta River Authority / Ghana Irrigation Dev. Authority",
      title: "Akosombo Spillway & Embankment Reinforcement",
      location: "Akosombo & Asutsuare Basin, Eastern Region",
      budget: "GHS 62,400,000",
      deadline: "10 Feb 2027 • 12:00 GMT",
      classReq: "Heavy Civil / Dam Class",
      scope:
        "Grouting curtain rehabilitation, concrete spillway apron resurfacing, riprap upstream slope armoring, piezometer instrumentation, and crest drainage upgrades.",
      docs: [
        { name: "Hydraulic & Dam Civil Works STD (STD_DAM_04.pdf)", size: "3.8 MB" },
        { name: "Hydrological & Spillway Drawings (DWG_DAM.pdf)", size: "18.1 MB" },
        { name: "Dam Safety & Environmental Management Plan", size: "2.9 MB" }
      ],
      boq: [
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 120, usedToday: 95, boqTotal: 6000, cumUsed: 2450 },
        { name: "16mm High-Tensile Rebar", unit: "tons", plannedToday: 5, usedToday: 4, boqTotal: 210, cumUsed: 88 },
        { name: "20mm Granite Chippings", unit: "trips", plannedToday: 5, usedToday: 4, boqTotal: 190, cumUsed: 82 },
        { name: "Wawa Formwork Boards", unit: "boards", plannedToday: 60, usedToday: 45, boqTotal: 1600, cumUsed: 710 }
      ]
    },
    {
      id: "TND-PLT-05",
      category: "Plants",
      agencyType: "Private Agency",
      issuer: "Meridian Agro-Industrial & Power Consortium Ltd.",
      title: "Heavy Equipment Foundations & Utility Bay Civil Works",
      location: "Takoradi Industrial Enclave, Western Region",
      budget: "GHS 19,750,000",
      deadline: "21 Jan 2027 • 16:00 GMT",
      classReq: "D1K1 / Industrial EPC",
      scope:
        "Vibration-isolated reinforced concrete turbine and crusher bases, bunded fuel tank slabs, structural steel anchor bolts, and heavy-duty rigid concrete plant aprons.",
      docs: [
        { name: "Private RFP & Commercial Terms (RFP_PLT_05.pdf)", size: "1.9 MB" },
        { name: "Machine Foundation Anchor Bolt Layouts", size: "7.4 MB" },
        { name: "HSE & Industrial Permit-to-Work Manual", size: "1.5 MB" }
      ],
      boq: [
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 150, usedToday: 130, boqTotal: 4200, cumUsed: 1920 },
        { name: "16mm High-Tensile Rebar", unit: "tons", plannedToday: 6, usedToday: 6, boqTotal: 175, cumUsed: 79 },
        { name: "20mm Granite Chippings", unit: "trips", plannedToday: 4, usedToday: 3, boqTotal: 130, cumUsed: 61 },
        { name: "Wawa Formwork Boards", unit: "boards", plannedToday: 50, usedToday: 40, boqTotal: 1400, cumUsed: 640 }
      ]
    },
    {
      id: "TND-DRN-06",
      category: "Drainage",
      agencyType: "Government Agency",
      issuer: "Greater Accra Resilient & Integrated Dev. Project",
      title: "Reinforced Concrete Storm U-Drains & Box Culverts",
      location: "Odaw Basin / Kaneshie – Alajo Corridor, Accra",
      budget: "GHS 24,900,000",
      deadline: "29 Jan 2027 • 10:00 GMT",
      classReq: "D2K2 / A2B2",
      scope:
        "Excavation, blinding, cast-in-situ reinforced concrete rectangular storm channels, twin-cell road crossing box culverts, silt traps, and precast cover slabs.",
      docs: [
        { name: "Storm Drainage Works STD (STD_DRN_06.pdf)", size: "2.7 MB" },
        { name: "Invert Level Profiles & Culvert Details", size: "9.1 MB" },
        { name: "Traffic Diversion & Utility Relocation Plan", size: "1.8 MB" }
      ],
      boq: [
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 140, usedToday: 110, boqTotal: 5100, cumUsed: 2200 },
        { name: "16mm High-Tensile Rebar", unit: "tons", plannedToday: 5, usedToday: 4, boqTotal: 165, cumUsed: 74 },
        { name: "20mm Granite Chippings", unit: "trips", plannedToday: 4, usedToday: 4, boqTotal: 155, cumUsed: 69 },
        { name: "Wawa Formwork Boards", unit: "boards", plannedToday: 70, usedToday: 55, boqTotal: 1900, cumUsed: 830 }
      ]
    },
    {
      id: "TND-WTR-07",
      category: "Water Pipes",
      agencyType: "Private Agency",
      issuer: "AquaGrid Utilities & Ghana Water Joint Concession",
      title: "14 km DN400 HDPE & Ductile Iron Transmission Main",
      location: "Kpong – Dodowa Booster Line, Eastern / Accra",
      budget: "GHS 21,300,000",
      deadline: "05 Feb 2027 • 15:00 GMT",
      classReq: "Civil / Water Pipeline",
      scope:
        "Trench excavation, imported granular pipe bedding, butt-fusion welding of DN400 PN16 HDPE and ductile iron pipes, air/washout valve chambers, and hydrostatic pressure testing.",
      docs: [
        { name: "Pipeline Supply & Laying Tender (STD_WTR_07.pdf)", size: "2.2 MB" },
        { name: "Route Strip Maps & Valve Chamber Drawings", size: "8.6 MB" },
        { name: "Hydrostatic Pressure Testing Protocol", size: "620 KB" }
      ],
      boq: [
        { name: "DN400 PN16 HDPE Pipe (12m lengths)", unit: "lengths", plannedToday: 25, usedToday: 22, boqTotal: 1180, cumUsed: 540 },
        { name: "42.5R Portland Cement (50kg)", unit: "bags", plannedToday: 45, usedToday: 38, boqTotal: 1500, cumUsed: 670 },
        { name: "6\" Solid Sandcrete Blocks", unit: "blocks", plannedToday: 300, usedToday: 240, boqTotal: 9500, cumUsed: 4100 },
        { name: "Granular Pipe Bedding Sand", unit: "trips", plannedToday: 5, usedToday: 4, boqTotal: 180, cumUsed: 84 }
      ]
    }
  ];

  const tenderGrid = document.getElementById("tenderGrid");
  const tenderFilters = document.getElementById("tenderFilters");
  const tenderModal = document.getElementById("tenderModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalLocation = document.getElementById("modalLocation");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalScope = document.getElementById("modalScope");
  const modalDocList = document.getElementById("modalDocList");
  const modalLoadBoqBtn = document.getElementById("modalLoadBoqBtn");

  let selectedTender = tendersData[3]; // Default: Akosombo Dam

  function renderTenders(categoryFilter = "all") {
    if (!tenderGrid) return;
    const filtered =
      categoryFilter === "all"
        ? tendersData
        : tendersData.filter((item) => item.category === categoryFilter);

    tenderGrid.innerHTML = filtered
      .map(
        (t) => `
        <article class="tender-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span class="badge-live">${t.category.toUpperCase()}</span>
            <span style="font-size:0.78rem;color:#6ee7b7;font-weight:600;">${t.agencyType}</span>
          </div>
          <h3 style="font-size:1.12rem;line-height:1.35;">${t.title}</h3>
          <p class="muted" style="font-size:0.84rem;"><strong>Ref:</strong> ${t.id} • ${t.location}</p>
          <p class="muted" style="font-size:0.86rem;"><strong>Est. Value:</strong> ${t.budget}</p>
          <p class="muted" style="font-size:0.84rem;flex-grow:1;"><strong>Deadline:</strong> ${t.deadline}</p>
          <button type="button" class="btn btn-primary full-width open-tender-btn" data-id="${t.id}">
            Inspect Tender &amp; Documents (${t.docs.length})
          </button>
        </article>
      `
      )
      .join("");

    tenderGrid.querySelectorAll(".open-tender-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = tendersData.find((item) => item.id === btn.dataset.id);
        if (found) openTenderModal(found);
      });
    });
  }

  function openTenderModal(tender) {
    selectedTender = tender;
    if (!tenderModal) return;

    modalCategory.textContent = `${tender.category.toUpperCase()} • ${tender.agencyType.toUpperCase()}`;
    modalTitle.textContent = tender.title;
    modalLocation.textContent = `${tender.issuer} — ${tender.location}`;
    modalSpecs.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0.6rem;background:rgba(15,23,42,0.75);padding:0.8rem;border-radius:10px;border:1px solid rgba(148,163,184,0.25);font-size:0.85rem;">
        <div><span class="muted">Tender Ref:</span><br><strong>${tender.id}</strong></div>
        <div><span class="muted">Estimated Budget:</span><br><strong style="color:#6ee7b7;">${tender.budget}</strong></div>
        <div><span class="muted">Contractor Class:</span><br><strong>${tender.classReq}</strong></div>
        <div><span class="muted">Closing Date:</span><br><strong style="color:#fcd34d;">${tender.deadline}</strong></div>
      </div>
    `;
    modalScope.textContent = tender.scope;

    modalDocList.innerHTML = tender.docs
      .map(
        (doc) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;padding:0.55rem 0.75rem;margin-top:0.45rem;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.22);border-radius:8px;font-size:0.85rem;">
          <span>📄 ${doc.name} <small class="muted">(${doc.size})</small></span>
          <button type="button" class="btn btn-secondary btn-sm download-doc-btn" data-doc="${doc.name}">Download</button>
        </div>
      `
      )
      .join("");

    modalDocList.querySelectorAll(".download-doc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`Downloading ${btn.dataset.doc}...`);
      });
    });

    tenderModal.classList.remove("hidden");
  }

  function closeTenderModal() {
    if (tenderModal) tenderModal.classList.add("hidden");
  }

  if (tenderFilters) {
    tenderFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        tenderFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderTenders(btn.dataset.category);
      });
    });
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeTenderModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeTenderModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTenderModal();
  });

  if (modalLoadBoqBtn) {
    modalLoadBoqBtn.addEventListener("click", () => {
      loadProjectIntoSiteTracker(selectedTender);
      closeTenderModal();
      const trackerSection = document.getElementById("site-tracker");
      if (trackerSection) trackerSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  renderTenders("all");

  // =========================================================
  // 2. 10-REGION VERIFIED DEPOT PRICE INDEX
  // =========================================================
  const regionalMultipliers = {
    "Greater Accra": { mult: 1.0, hub: "Tema / Spintex Verified Depot" },
    Ashanti: { mult: 1.04, hub: "Kumasi Kaase / Buoho Depot" },
    Western: { mult: 1.03, hub: "Takoradi Harbour Industrial Depot" },
    Central: { mult: 1.02, hub: "Cape Coast / Mankessim Depot" },
    Eastern: { mult: 1.02, hub: "Koforidua / Akosombo Depot" },
    Northern: { mult: 1.14, hub: "Tamale Industrial Area Depot" },
    Volta: { mult: 1.05, hub: "Ho / Aflao Corridor Depot" },
    Bono: { mult: 1.08, hub: "Sunyani Ring Road Depot" },
    "Upper East": { mult: 1.18, hub: "Bolgatanga Central Depot" },
    "Upper West": { mult: 1.2, hub: "Wa Regional Supply Depot" }
  };

  const baseMaterials = [
    { spec: "42.5R Portland Cement (Ghacem / Diamond)", unit: "50kg Bag", basePrice: 108.0, defaultQty: 200 },
    { spec: "16mm High-Tensile Reinforcement Steel", unit: "Ton", basePrice: 11450.0, defaultQty: 5 },
    { spec: "20mm Crushed Granite Quarry Chippings", unit: "20m³ Trip", basePrice: 4200.0, defaultQty: 3 },
    { spec: "6\" Solid Vibrated Sandcrete Blocks", unit: "Unit", basePrice: 11.5, defaultQty: 1000 },
    { spec: "Wawa Formwork Timber Boards (1\" × 12\" × 14ft)", unit: "Board", basePrice: 85.0, defaultQty: 120 },
    { spec: "Washed Concrete River Sand", unit: "20m³ Trip", basePrice: 3100.0, defaultQty: 2 }
  ];

  const regionSelect = document.getElementById("regionSelect");
  const selectedRegionLabel = document.getElementById("selectedRegionLabel");
  const depotTableBody = document.getElementById("depotTableBody");
  const budgetGrandTotal = document.getElementById("budgetGrandTotal");

  function formatGHS(amount) {
    return (
      "GHS " +
      Number(amount).toLocaleString("en-GH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  function renderDepotPrices(regionName) {
    if (!depotTableBody) return;
    const regionInfo = regionalMultipliers[regionName] || regionalMultipliers["Greater Accra"];
    if (selectedRegionLabel) selectedRegionLabel.textContent = `${regionName} Region`;

    depotTableBody.innerHTML = baseMaterials
      .map((mat, idx) => {
        const unitPrice = Number((mat.basePrice * regionInfo.mult).toFixed(2));
        const rowTotal = unitPrice * mat.defaultQty;
        return `
          <tr>
            <td><strong>${mat.spec}</strong></td>
            <td>${regionInfo.hub}</td>
            <td>${mat.unit}</td>
            <td><strong>${formatGHS(unitPrice)}</strong></td>
            <td style="width:115px;">
              <input type="number" class="budget-qty-input" data-price="${unitPrice}" data-idx="${idx}" min="0" value="${mat.defaultQty}" />
            </td>
            <td class="row-est-cost" id="rowCost-${idx}"><strong>${formatGHS(rowTotal)}</strong></td>
          </tr>
        `;
      })
      .join("");

    depotTableBody.querySelectorAll(".budget-qty-input").forEach((input) => {
      input.addEventListener("input", recalculateBudget);
    });

    recalculateBudget();
  }

  function recalculateBudget() {
    let grandTotal = 0;
    document.querySelectorAll(".budget-qty-input").forEach((input) => {
      const qty = Math.max(0, Number(input.value) || 0);
      const price = Number(input.dataset.price) || 0;
      const subtotal = qty * price;
      grandTotal += subtotal;

      const cell = document.getElementById(`rowCost-${input.dataset.idx}`);
      if (cell) cell.innerHTML = `<strong>${formatGHS(subtotal)}</strong>`;
    });

    if (budgetGrandTotal) budgetGrandTotal.textContent = formatGHS(grandTotal);
  }

  if (regionSelect) {
    regionSelect.addEventListener("change", () => {
      renderDepotPrices(regionSelect.value);
    });
    renderDepotPrices(regionSelect.value);
  }

  // =========================================================
  // 3. ESCROW & DELIVERY RECONCILIATION ENGINE
  // =========================================================
  const escrowItemsBody = document.getElementById("escrowItemsBody");
  const addEscrowItemBtn = document.getElementById("addEscrowItemBtn");
  const escrowForm = document.getElementById("escrowForm");
  const escrowVerdictBox = document.getElementById("escrowVerdictBox");
  const escrowHistoryList = document.getElementById("escrowHistoryList");

  const initialEscrowItems = [
    { name: "42.5R Cement (50kg)", price: 108, ordered: 500, delivered: 500 },
    { name: "16mm High-Tensile Steel (ton)", price: 11450, ordered: 3, delivered: 3 },
    { name: "20mm Quarry Chippings (trip)", price: 4200, ordered: 2, delivered: 2 },
    { name: "Wawa Formwork Boards", price: 85, ordered: 28, delivered: 28 }
  ];

  function addEscrowRow(item = { name: "6\" Sandcrete Blocks", price: 11.5, ordered: 100, delivered: 100 }) {
    if (!escrowItemsBody) return;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="text" class="esc-name" value="${item.name}" required /></td>
      <td style="width:105px;"><input type="number" class="esc-price" value="${item.price}" min="0" step="0.01" required /></td>
      <td style="width:90px;"><input type="number" class="esc-ord" value="${item.ordered}" min="0" required /></td>
      <td style="width:95px;"><input type="number" class="esc-del" value="${item.delivered}" min="0" required /></td>
      <td><button type="button" class="btn btn-outline btn-sm remove-esc-row" title="Remove">✕</button></td>
    `;
    tr.querySelector(".remove-esc-row").addEventListener("click", () => tr.remove());
    escrowItemsBody.appendChild(tr);
  }

  if (escrowItemsBody) {
    initialEscrowItems.forEach((item) => addEscrowRow(item));
  }

  if (addEscrowItemBtn) {
    addEscrowItemBtn.addEventListener("click", () => addEscrowRow());
  }

  if (escrowForm && escrowVerdictBox) {
    escrowForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const depotName = document.getElementById("escrowDepotInput").value.trim();
      const invoiceNo = document.getElementById("escrowInvoiceNo").value.trim();
      const orderDate = document.getElementById("escrowOrderDate").value;
      const deliveryDate = document.getElementById("escrowDeliveryDate").value;
      const invoiceAmount = Number(document.getElementById("escrowInvoiceAmount").value) || 0;

      let orderedTotalValue = 0;
      let deliveredTotalValue = 0;
      let discrepancies = [];

      escrowItemsBody.querySelectorAll("tr").forEach((row) => {
        const name = row.querySelector(".esc-name").value.trim();
        const price = Number(row.querySelector(".esc-price").value) || 0;
        const ordered = Number(row.querySelector(".esc-ord").value) || 0;
        const delivered = Number(row.querySelector(".esc-del").value) || 0;

        orderedTotalValue += price * ordered;
        deliveredTotalValue += price * delivered;

        if (delivered !== ordered) {
          const diff = delivered - ordered;
          discrepancies.push(
            `${name}: Ordered ${ordered}, Delivered ${delivered} (${diff > 0 ? "+" + diff : diff})`
          );
        }
      });

      const isFullMatch = discrepancies.length === 0 && Math.abs(deliveredTotalValue - invoiceAmount) < 1;

      if (isFullMatch) {
        escrowVerdictBox.innerHTML = `
          <div style="padding:0.9rem;border-radius:10px;background:rgba(16,185,129,0.16);border:1px solid #10b981;">
            <strong style="color:#6ee7b7;font-size:1rem;">✅ 100% GATE MATCH — ESCROW PAYOUT APPROVED</strong>
            <p style="margin-top:0.4rem;"><strong>${formatGHS(deliveredTotalValue)}</strong> cleared for release to <strong>${depotName}</strong> (${invoiceNo}).</p>
            <p class="muted" style="margin-top:0.25rem;">Order Date: ${orderDate} • Delivery Date: ${deliveryDate}</p>
          </div>
        `;
        if (escrowHistoryList) {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${invoiceNo}:</strong> ${formatGHS(deliveredTotalValue)} released to ${depotName} (100% Match).`;
          escrowHistoryList.prepend(li);
        }
        showToast(`Escrow funds released for ${invoiceNo}`);
      } else {
        escrowVerdictBox.innerHTML = `
          <div style="padding:0.9rem;border-radius:10px;background:rgba(239,68,68,0.18);border:1px solid #f87171;">
            <strong style="color:#fca5a5;font-size:1rem;">⚠️ VARIANCE HOLD — PARTIAL ESCROW LOCKED</strong>
            <p style="margin-top:0.4rem;">Verified Delivered Value: <strong>${formatGHS(deliveredTotalValue)}</strong> vs. Invoice Total: <strong>${formatGHS(invoiceAmount)}</strong>.</p>
            <p style="margin-top:0.35rem;font-size:0.88rem;"><strong>Discrepancies Flagged:</strong> ${
              discrepancies.length ? discrepancies.join(" • ") : "Invoice amount does not equal line-item total."
            }</p>
          </div>
        `;
        if (escrowHistoryList) {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${invoiceNo}:</strong> Held in Escrow — ${formatGHS(deliveredTotalValue)} verified vs. ${formatGHS(invoiceAmount)} billed.`;
          escrowHistoryList.prepend(li);
        }
        showToast(`Escrow hold triggered for ${invoiceNo}`);
      }
    });
  }

  // =========================================================
  // 4. DAILY SITE SCHEDULE & MATERIAL TRACKER
  // =========================================================
  let siteMaterials = JSON.parse(JSON.stringify(selectedTender.boq));
  let usageLogs = [
    {
      time: "08:15",
      material: "42.5R Portland Cement (50kg)",
      qty: 55,
      unit: "bags",
      zone: "Spillway Apron Bay 2"
    },
    {
      time: "10:40",
      material: "42.5R Portland Cement (50kg)",
      qty: 40,
      unit: "bags",
      zone: "Crest Retaining Wall"
    },
    {
      time: "11:05",
      material: "16mm High-Tensile Rebar",
      qty: 4,
      unit: "tons",
      zone: "Spillway Apron Bay 2"
    }
  ];

  const activeProjectName = document.getElementById("activeProjectName");
  const planMaterialSelect = document.getElementById("planMaterialSelect");
  const usageMaterialSelect = document.getElementById("usageMaterialSelect");
  const usageTimeInput = document.getElementById("usageTimeInput");
  const supervisorForm = document.getElementById("supervisorForm");
  const managerUsageForm = document.getElementById("managerUsageForm");
  const siteMaterialTableBody = document.getElementById("siteMaterialTableBody");
  const overallDailyPct = document.getElementById("overallDailyPct");
  const activeScheduleBanner = document.getElementById("activeScheduleBanner");
  const timestampLogList = document.getElementById("timestampLogList");
  const varianceAlertBanner = document.getElementById("varianceAlertBanner");
  const varianceAlertText = document.getElementById("varianceAlertText");
  const sendWhatsappAlertBtn = document.getElementById("sendWhatsappAlertBtn");

  // Pre-fill current time in Site Manager time input
  if (usageTimeInput) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    usageTimeInput.value = `${hh}:${mm}`;
  }

  function populateMaterialDropdowns() {
    const optionsHtml = siteMaterials
      .map((m, idx) => `<option value="${idx}">${m.name} (${m.unit})</option>`)
      .join("");
    if (planMaterialSelect) planMaterialSelect.innerHTML = optionsHtml;
    if (usageMaterialSelect) usageMaterialSelect.innerHTML = optionsHtml;
  }

  function loadProjectIntoSiteTracker(tender) {
    siteMaterials = JSON.parse(JSON.stringify(tender.boq));
    if (activeProjectName) activeProjectName.textContent = tender.title;
    populateMaterialDropdowns();
    renderSiteTracker();
    showToast(`Loaded BOQ for ${tender.id} into Daily Site Tracker`);
  }

  function renderSiteTracker() {
    if (!siteMaterialTableBody) return;

    let totalPlanned = 0;
    let totalUsed = 0;
    let overruns = [];

    siteMaterialTableBody.innerHTML = siteMaterials
      .map((m) => {
        totalPlanned += m.plannedToday;
        totalUsed += m.usedToday;

        const dailyPct = m.plannedToday > 0 ? (m.usedToday / m.plannedToday) * 100 : 0;
        const boqPct = m.boqTotal > 0 ? (m.cumUsed / m.boqTotal) * 100 : 0;
        const isOverrun = dailyPct > 100 || boqPct > 100;

        if (isOverrun) {
          overruns.push(`${m.name} (${dailyPct.toFixed(1)}% of today's plan)`);
        }

        const statusBadge = isOverrun
          ? `<span style="color:#fca5a5;font-weight:700;">⚠️ Overrun (${dailyPct.toFixed(0)}%)</span>`
          : dailyPct >= 85
          ? `<span style="color:#fcd34d;font-weight:600;">⚡ Near Target</span>`
          : `<span style="color:#6ee7b7;font-weight:600;">✓ Within Plan</span>`;

        return `
          <tr>
            <td><strong>${m.name}</strong></td>
            <td>${m.plannedToday} ${m.unit}</td>
            <td><strong>${m.usedToday} ${m.unit}</strong></td>
            <td><strong>${dailyPct.toFixed(1)}%</strong></td>
            <td>${m.boqTotal.toLocaleString()} ${m.unit}</td>
            <td>${boqPct.toFixed(1)}%</td>
            <td>${statusBadge}</td>
          </tr>
        `;
      })
      .join("");

    const overallPct = totalPlanned > 0 ? (totalUsed / totalPlanned) * 100 : 0;
    if (overallDailyPct) overallDailyPct.textContent = `${overallPct.toFixed(1)}%`;

    if (varianceAlertBanner && varianceAlertText) {
      if (overruns.length > 0) {
        varianceAlertBanner.classList.remove("hidden");
        varianceAlertText.textContent = `Actual site draw exceeded Supervisor's daily plan on: ${overruns.join(", ")}.`;
      } else {
        varianceAlertBanner.classList.add("hidden");
      }
    }

    if (timestampLogList) {
      timestampLogList.innerHTML = usageLogs
        .map(
          (log) =>
            `<li><strong>[${log.time}]</strong> Drew <strong>${log.qty} ${log.unit}</strong> of <strong>${log.material}</strong> — <em>${log.zone}</em></li>`
        )
        .join("");
    }
  }

  if (supervisorForm) {
    supervisorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dateVal = document.getElementById("scheduleDateInput").value;
      const tradeVal = document.getElementById("scheduleTradeInput").value.trim();
      const matIdx = Number(planMaterialSelect.value);
      const qtyVal = Math.max(1, Number(document.getElementById("planQtyInput").value) || 0);

      if (siteMaterials[matIdx]) {
        siteMaterials[matIdx].plannedToday = qtyVal;
      }
      if (activeScheduleBanner) {
        activeScheduleBanner.innerHTML = `Active Schedule: <strong>${tradeVal}</strong> (${dateVal})`;
      }
      renderSiteTracker();
      showToast("Supervisor daily resource plan updated");
    });
  }

  if (managerUsageForm) {
    managerUsageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const matIdx = Number(usageMaterialSelect.value);
      const timeVal = usageTimeInput.value || "12:00";
      const qtyVal = Math.max(1, Number(document.getElementById("usageQtyInput").value) || 0);
      const zoneVal = document.getElementById("usageSectionInput").value.trim();

      const mat = siteMaterials[matIdx];
      if (!mat) return;

      mat.usedToday += qtyVal;
      mat.cumUsed += qtyVal;

      usageLogs.unshift({
        time: timeVal,
        material: mat.name,
        qty: qtyVal,
        unit: mat.unit,
        zone: zoneVal
      });

      renderSiteTracker();
      showToast(`Logged ${qtyVal} ${mat.unit} of ${mat.name} at ${timeVal}`);
    });
  }

  if (sendWhatsappAlertBtn) {
    sendWhatsappAlertBtn.addEventListener("click", () => {
      showToast("Variance alert dispatched to Project Director");
    });
  }

  populateMaterialDropdowns();
  renderSiteTracker();
});
