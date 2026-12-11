// ==========================================
// 1. GHANAIAN CONSTRUCTION TENDER DATA
// ==========================================
const tendersData = [
  {
    id: "TND-01",
    category: "Dams",
    title: "Akosombo Spillway & Downstream Embankment Reinforcement",
    location: "Akosombo, Eastern Region",
    client: "Volta River Authority (VRA)",
    contractorClass: "D1K1 / A1B1",
    budget: "GHS 340,000,000",
    deadline: "28 Jan 2027",
    scope: "Mass concrete apron rehabilitation, rock-fill embankment protection, piezometer instrumentation, and spillway gate civil works.",
    boq: [
      { id: "cement", name: "42.5R OPC Cement (50kg)", unit: "Bags", allowed: 18000, issued: 15200 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", allowed: 420, issued: 350 },
      { id: "chippings", name: "20mm Granite Chippings", unit: "Trips (20m³)", allowed: 260, issued: 210 }
    ]
  },
  {
    id: "TND-02",
    category: "Housing",
    title: "450-Unit Affordable Modular Housing Estate (Phase II)",
    location: "Pokuase, Greater Accra",
    client: "Ministry of Works & Housing",
    contractorClass: "D1K1 / D2K2",
    budget: "GHS 215,000,000",
    deadline: "14 Feb 2027",
    scope: "Construction of 2- and 3-bedroom reinforced concrete frame and sandcrete block apartments with internal paved access roads.",
    boq: [
      { id: "cement", name: "42.5R OPC Cement (50kg)", unit: "Bags", allowed: 24000, issued: 21500 },
      { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Units", allowed: 185000, issued: 160000 },
      { id: "steel", name: "12mm & 16mm Reinforcement Steel", unit: "Tons", allowed: 310, issued: 275 }
    ]
  },
  {
    id: "TND-03",
    category: "Roads",
    title: "Dualization of 24km Kumasi–Ejisu Arterial Bypass",
    location: "Ejisu, Ashanti Region",
    client: "Ghana Highway Authority (GHA)",
    contractorClass: "A1B1",
    budget: "GHS 410,000,000",
    deadline: "05 Feb 2027",
    scope: "Earthworks, crushed rock sub-base, asphaltic concrete binder and wearing courses, median barriers, and solar streetlights.",
    boq: [
      { id: "chippings", name: "Crushed Granite Aggregates", unit: "Trips (20m³)", allowed: 950, issued: 840 },
      { id: "cement", name: "42.5R Cement (Culverts & Kerbs)", unit: "Bags", allowed: 14000, issued: 12900 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", allowed: 190, issued: 170 }
    ]
  },
  {
    id: "TND-04",
    category: "Bridges",
    title: "Pre-Stressed Concrete Bridge Over River Pra",
    location: "Twifo Praso, Central Region",
    client: "Department of Feeder Roads",
    contractorClass: "A1B1 / A2B2",
    budget: "GHS 128,500,000",
    deadline: "19 Feb 2027",
    scope: "Bored pile foundations, reinforced concrete piers, pre-stressed box girders, and 1.8km approach road embankments.",
    boq: [
      { id: "steel", name: "20mm & 25mm High-Tensile Steel", unit: "Tons", allowed: 520, issued: 480 },
      { id: "cement", name: "42.5R Structural Cement", unit: "Bags", allowed: 16500, issued: 15800 },
      { id: "chippings", name: "14mm & 20mm Washed Chippings", unit: "Trips (20m³)", allowed: 310, issued: 290 }
    ]
  },
  {
    id: "TND-05",
    category: "Plants",
    title: "Takoradi Industrial Water Treatment & Pumping Plant",
    location: "Sekondi-Takoradi, Western Region",
    client: "Ghana Water Limited (GWL)",
    contractorClass: "D1K1",
    budget: "GHS 175,000,000",
    deadline: "11 Mar 2027",
    scope: "Reinforced concrete clarifier tanks, chemical dosing building, high-lift pump house, and electromechanical installation.",
    boq: [
      { id: "cement", name: "Sulfate-Resistant 42.5R Cement", unit: "Bags", allowed: 12000, issued: 10900 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", allowed: 290, issued: 265 },
      { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Units", allowed: 45000, issued: 39000 }
    ]
  },
  {
    id: "TND-06",
    category: "Drainage",
    title: "Odaw Basin Reinforced Concrete Storm Drain Expansion",
    location: "Circle–Kaneshie, Greater Accra",
    client: "Ministry of Works & Housing (GARID)",
    contractorClass: "D1K1 / A1B1",
    budget: "GHS 142,000,000",
    deadline: "25 Feb 2027",
    scope: "4.2km U-shaped reinforced concrete storm channel widening, silt traps, and box culvert replacements.",
    boq: [
      { id: "cement", name: "42.5R OPC Cement (50kg)", unit: "Bags", allowed: 19500, issued: 18900 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", allowed: 380, issued: 372 },
      { id: "chippings", name: "20mm Granite Chippings", unit: "Trips (20m³)", allowed: 410, issued: 395 }
    ]
  },
  {
    id: "TND-07",
    category: "Water Pipes",
    title: "Tamale–Yendi 45km HDPE & Ductile Iron Transmission Main",
    location: "Tamale–Yendi Corridor, Northern Region",
    client: "Ghana Water Limited (GWL)",
    contractorClass: "A2B2 / D2K2",
    budget: "GHS 96,400,000",
    deadline: "30 Mar 2027",
    scope: "Trench excavation, sand bedding, laying of DN400 ductile iron and HDPE pipes, thrust blocks, and air valve chambers.",
    boq: [
      { id: "pipes", name: "DN400 PN16 HDPE / Ductile Pipes", unit: "Lengths (6m)", allowed: 7500, issued: 6800 },
      { id: "cement", name: "42.5R Cement (Thrust Blocks)", unit: "Bags", allowed: 6200, issued: 5400 },
      { id: "chippings", name: "Quarry Dust & Pipe Bedding Sand", unit: "Trips (20m³)", allowed: 340, issued: 310 }
    ]
  }
];

// ==========================================
// 2. REGIONAL MATERIAL PRICE INDEX DATA
// ==========================================
const regionalPrices = {
  Accra: [
    { id: "cement", name: "42.5R OPC Cement (Ghacem / CIMAF)", unit: "50kg Bag", price: 108, defaultQty: 500 },
    { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Ton", price: 11450, defaultQty: 5 },
    { id: "chippings", name: "20mm Quarry Chippings (Shai Hills)", unit: "20m³ Trip", price: 4200, defaultQty: 4 },
    { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Unit", price: 11.5, defaultQty: 2000 }
  ],
  Kumasi: [
    { id: "cement", name: "42.5R OPC Cement (Depot Delivered)", unit: "50kg Bag", price: 112, defaultQty: 500 },
    { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Ton", price: 11680, defaultQty: 5 },
    { id: "chippings", name: "20mm Quarry Chippings (Buoho)", unit: "20m³ Trip", price: 3950, defaultQty: 4 },
    { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Unit", price: 11.0, defaultQty: 2000 }
  ],
  Takoradi: [
    { id: "cement", name: "42.5R OPC Cement (Takoradi Plant)", unit: "50kg Bag", price: 106, defaultQty: 500 },
    { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Ton", price: 11520, defaultQty: 5 },
    { id: "chippings", name: "20mm Granite Chippings (Sekondi)", unit: "20m³ Trip", price: 4100, defaultQty: 4 },
    { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Unit", price: 11.2, defaultQty: 2000 }
  ],
  Tamale: [
    { id: "cement", name: "42.5R OPC Cement (Northern Depot)", unit: "50kg Bag", price: 121, defaultQty: 500 },
    { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Ton", price: 12100, defaultQty: 5 },
    { id: "chippings", name: "20mm Quarry Chippings (Pwalugu)", unit: "20m³ Trip", price: 4450, defaultQty: 4 },
    { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Unit", price: 12.0, defaultQty: 2000 }
  ]
};

// State
let currentRegion = "Accra";
let orderQuantities = { cement: 500, steel: 5, chippings: 4, blocks: 2000 };
let activeTender = tendersData[0];
let activeBoq = JSON.parse(JSON.stringify(activeTender.boq));
let selectedModalTender = null;

// ==========================================
// 3. DOM INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  renderTenders("all");
  setupTenderFilters();
  renderMaterialTable();
  renderSupplierQuotes();
  loadProjectBoq(tendersData[0]);
  setupIssueForm();
  setupGrnVerification();
  setupModal();
});

function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
}

function showToast(message) {
  const toast = document.getElementById("toastBox");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.add("hidden"), 4000);
}

function formatGHS(amount) {
  return "GHS " + Number(amount).toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ==========================================
// 4. TENDER SHOWCASE RENDERING & FILTERING
// ==========================================
function renderTenders(category) {
  const grid = document.getElementById("tenderGrid");
  const filtered = category === "all"
    ? tendersData
    : tendersData.filter(t => t.category === category);

  grid.innerHTML = filtered.map(tender => `
    <article class="tender-card">
      <div>
        <div class="tender-top">
          <span class="sector-pill">${tender.category}</span>
          <span class="class-pill">Class ${tender.contractorClass}</span>
        </div>
        <h3>${tender.title}</h3>
        <p class="tender-meta">📍 ${tender.location}<br>🏛️ ${tender.client}</p>
        <div class="tender-value">${tender.budget}</div>
      </div>
      <div class="tender-actions">
        <button class="btn btn-secondary" onclick="openTenderModal('${tender.id}')">Specs &amp; Scope</button>
        <button class="btn btn-primary" onclick="selectTenderForBoq('${tender.id}')">Load BOQ to Tracker</button>
      </div>
    </article>
  `).join("");
}

function setupTenderFilters() {
  const buttons = document.querySelectorAll("#tenderFilters .filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTenders(btn.dataset.category);
    });
  });
}

function openTenderModal(tenderId) {
  const tender = tendersData.find(t => t.id === tenderId);
  if (!tender) return;
  selectedModalTender = tender;

  document.getElementById("modalCategory").textContent = `${tender.category.toUpperCase()} TENDER • ${tender.id}`;
  document.getElementById("modalTitle").textContent = tender.title;
  document.getElementById("modalLocation").textContent = `${tender.location} — Client: ${tender.client}`;
  document.getElementById("modalSpecs").innerHTML = `
    <div><strong>Estimated Value:</strong><br>${tender.budget}</div>
    <div><strong>Required Class:</strong><br>${tender.contractorClass}</div>
    <div><strong>Bid Closing Date:</strong><br>${tender.deadline}</div>
    <div><strong>BOQ Tracked Items:</strong><br>${tender.boq.length} Primary Materials</div>
  `;
  document.getElementById("modalScope").textContent = tender.scope;
  document.getElementById("tenderModal").classList.remove("hidden");
}

function setupModal() {
  const modal = document.getElementById("tenderModal");
  document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("modalBackdrop").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("modalLoadBoqBtn").addEventListener("click", () => {
    if (selectedModalTender) {
      selectTenderForBoq(selectedModalTender.id);
      modal.classList.add("hidden");
    }
  });
}

function selectTenderForBoq(tenderId) {
  const tender = tendersData.find(t => t.id === tenderId);
  if (!tender) return;
  loadProjectBoq(tender);
  document.getElementById("cost-control").scrollIntoView({ behavior: "smooth" });
  showToast(`BuildGh: Loaded BOQ for "${tender.title}" into Cost Tracker.`);
}

// ==========================================
// 5. MATERIAL MARKETPLACE & SUPPLIER QUOTES
// ==========================================
document.getElementById("regionSelect").addEventListener("change", (e) => {
  currentRegion = e.target.value;
  document.getElementById("selectedRegionLabel").textContent = currentRegion;
  renderMaterialTable();
  renderSupplierQuotes();
});

document.getElementById("generateRfqBtn").addEventListener("click", () => {
  renderSupplierQuotes();
  showToast(`BuildGh: Broadcasted RFQ to 3 verified suppliers in ${currentRegion}.`);
});

function renderMaterialTable() {
  const items = regionalPrices[currentRegion];
  const tbody = document.getElementById("materialTableBody");
  let grandTotal = 0;

  tbody.innerHTML = items.map(item => {
    const qty = orderQuantities[item.id] ?? item.defaultQty;
    const subtotal = qty * item.price;
    grandTotal += subtotal;

    return `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${item.unit}</td>
        <td>${formatGHS(item.price)}</td>
        <td>
          <input type="number" class="qty-input" min="0" value="${qty}"
            onchange="updateOrderQty('${item.id}', this.value)" />
        </td>
        <td><strong>${formatGHS(subtotal)}</strong></td>
      </tr>
    `;
  }).join("");

  document.getElementById("rfqGrandTotal").textContent = formatGHS(grandTotal);
}

function updateOrderQty(id, value) {
  orderQuantities[id] = Math.max(0, Number(value));
  renderMaterialTable();
  renderSupplierQuotes();
}

function calculateBaseOrderTotal() {
  return regionalPrices[currentRegion].reduce((sum, item) => {
    const qty = orderQuantities[item.id] ?? item.defaultQty;
    return sum + qty * item.price;
  }, 0);
}

function renderSupplierQuotes() {
  const baseTotal = calculateBaseOrderTotal();
  const container = document.getElementById("supplierQuotesContainer");

  const suppliers = [
    {
      name: `${currentRegion} Bulk Depot Direct`,
      discount: 0.97,
      delivery: "Same-Day Flatbed (Free)",
      rating: "4.9 ★ (142 Deliveries)",
      best: true
    },
    {
      name: "Volta Steel & Cement Distributors",
      discount: 0.99,
      delivery: "Within 24 Hours",
      rating: "4.7 ★ (98 Deliveries)",
      best: false
    },
    {
      name: "Apex Civil Hardware Mart",
      discount: 1.02,
      delivery: "Within 48 Hours",
      rating: "4.5 ★ (64 Deliveries)",
      best: false
    }
  ];

  container.innerHTML = suppliers.map(sup => {
    const quoteAmount = baseTotal * sup.discount;
    return `
      <div class="quote-item ${sup.best ? "best-quote" : ""}">
        <div>
          ${sup.best ? `<span class="quote-badge">LOWEST FACTORY-GATE RATE</span>` : ""}
          <h4>${sup.name}</h4>
          <p class="muted" style="margin:2px 0;">🚚 ${sup.delivery} • ${sup.rating}</p>
          <strong>${formatGHS(quoteAmount)}</strong>
        </div>
        <button class="btn btn-primary" onclick="lockEscrowOrder('${sup.name}', ${quoteAmount})">
          Lock Escrow
        </button>
      </div>
    `;
  }).join("");
}

function lockEscrowOrder(supplierName, amount) {
  if (amount <= 0) {
    showToast("BuildGh: Please enter material quantities greater than 0 before locking escrow.");
    return;
  }
  showToast(`BuildGh Escrow: ${formatGHS(amount)} locked for ${supplierName}. Awaiting site GRN verification.`);
}

// ==========================================
// 6. BOQ SITE COST-CONTROL & PILFERAGE ALERTS
// ==========================================
function loadProjectBoq(tender) {
  activeTender = tender;
  activeBoq = JSON.parse(JSON.stringify(tender.boq));
  document.getElementById("activeProjectName").textContent = tender.title;

  const select = document.getElementById("issueMaterialSelect");
  select.innerHTML = activeBoq.map(item => `<option value="${item.id}">${item.name} (${item.unit})</option>`).join("");

  document.getElementById("issuanceLogList").innerHTML = `
    <li><strong>Initial Sync:</strong> Baseline BOQ loaded from ${tender.id} (${tender.client}).</li>
  `;

  renderBoqLedger();
}

function renderBoqLedger() {
  const tbody = document.getElementById("boqLedgerBody");
  let overruns = [];

  tbody.innerHTML = activeBoq.map(item => {
    const pct = ((item.issued / item.allowed) * 100).toFixed(1);
    const isOver = item.issued > item.allowed;
    if (isOver) {
      const diff = item.issued - item.allowed;
      overruns.push(`${item.name} exceeded BOQ by ${diff.toLocaleString()} ${item.unit} (${pct}%)`);
    }

    return `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${item.allowed.toLocaleString()} ${item.unit}</td>
        <td>${item.issued.toLocaleString()} ${item.unit}</td>
        <td><strong>${pct}%</strong></td>
        <td>
          ${isOver
            ? `<span class="status-over">OVER BOQ</span>`
            : `<span class="status-ok">WITHIN BUDGET</span>`}
        </td>
      </tr>
    `;
  }).join("");

  const alertBanner = document.getElementById("varianceAlertBanner");
  if (overruns.length > 0) {
    alertBanner.classList.remove("hidden");
    document.getElementById("varianceAlertText").textContent = overruns.join(" | ");
  } else {
    alertBanner.classList.add("hidden");
  }
}

function setupIssueForm() {
  const form = document.getElementById("issueForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const matId = document.getElementById("issueMaterialSelect").value;
    const gang = document.getElementById("issueGangInput").value.trim();
    const qty = Number(document.getElementById("issueQtyInput").value);

    const item = activeBoq.find(b => b.id === matId);
    if (!item || qty <= 0) return;

    item.issued += qty;
    renderBoqLedger();

    const logList = document.getElementById("issuanceLogList");
    const li = document.createElement("li");
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    li.innerHTML = `<strong>[${time}]</strong> Issued <strong>${qty.toLocaleString()} ${item.unit}</strong> of ${item.name} to <em>${gang}</em>.`;
    logList.prepend(li);

    showToast(`BuildGh: Logged ${qty} ${item.unit} issued to ${gang}.`);
  });

  document.getElementById("sendWhatsappAlertBtn").addEventListener("click", () => {
    const msg = document.getElementById("varianceAlertText").textContent;
    showToast(`BuildGh WhatsApp Alert dispatched to MD & QS: "${msg}"`);
  });
}

// ==========================================
// 7. 3-WAY WAYBILL & GRN VERIFICATION
// ==========================================
function setupGrnVerification() {
  const input = document.getElementById("offloadedQtyInput");
  const hint = document.getElementById("grnVarianceHint");
  const btn = document.getElementById("verifyGrnBtn");
  const resultBox = document.getElementById("grnResultBox");

  const orderedQty = 600;
  const unitPrice = 108;

  input.addEventListener("input", () => {
    const actual = Number(input.value);
    const diff = orderedQty - actual;
    if (diff > 0) {
      hint.textContent = `Shortage detected: ${diff} bags missing from waybill.`;
    } else if (diff === 0) {
      hint.textContent = "Exact match: 600 bags offloaded.";
    } else {
      hint.textContent = `Overage detected: ${Math.abs(diff)} extra bags counted.`;
    }
  });

  btn.addEventListener("click", () => {
    const actual = Number(input.value);
    if (actual < orderedQty) {
      const missing = orderedQty - actual;
      const withheld = missing * unitPrice;
      resultBox.className = "grn-result frozen";
      resultBox.innerHTML = `🚫 ESCROW PAYOUT FROZEN: Short delivery of ${missing} bags detected. ${formatGHS(withheld)} withheld automatically until supplier delivers balance.`;
    } else {
      resultBox.className = "grn-result released";
      resultBox.innerHTML = `✅ 3-WAY MATCH VERIFIED: Geotagged GRN matches PO #WB-GH-2026-884. Full GHS 64,800.00 released to supplier.`;
    }
  });
}
