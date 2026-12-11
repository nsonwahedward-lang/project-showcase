// ==========================================
// 1. TENDER SHOWCASE + IMPORTANT DOCUMENTS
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
    documents: [
      { name: "Standard Tender Document (STD)", size: "2.4 MB PDF" },
      { name: "Spillway Structural & Civil Drawings", size: "8.1 MB PDF" },
      { name: "Priced & Unpriced Master BOQ", size: "1.1 MB XLSX" },
      { name: "Mandatory Site Visit Certificate", size: "420 KB PDF" }
    ],
    materials: [
      { id: "cement", name: "42.5R OPC Cement (50kg)", unit: "Bags", plannedToday: 250, usedToday: 180, boqTotal: 18000, boqUsed: 15200 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", plannedToday: 6, usedToday: 4, boqTotal: 420, boqUsed: 350 },
      { id: "chippings", name: "20mm Granite Chippings", unit: "Trips (20m³)", plannedToday: 5, usedToday: 4, boqTotal: 260, boqUsed: 210 },
      { id: "sand", name: "Washed River / Sharp Sand", unit: "Trips (20m³)", plannedToday: 4, usedToday: 3, boqTotal: 220, boqUsed: 175 },
      { id: "timber", name: "Wawa Formwork Boards (1\"x12\")", unit: "Boards", plannedToday: 80, usedToday: 65, boqTotal: 4500, boqUsed: 3800 },
      { id: "wire", name: "16-Gauge Binding Wire", unit: "Rolls (25kg)", plannedToday: 10, usedToday: 8, boqTotal: 600, boqUsed: 490 }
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
    documents: [
      { name: "National Competitive Tender (NCT) Pack", size: "3.1 MB PDF" },
      { name: "Architectural & MEP Layouts", size: "11.4 MB PDF" },
      { name: "Master Bill of Quantities (BOQ)", size: "1.6 MB XLSX" },
      { name: "Geotechnical Soil Investigation Report", size: "4.0 MB PDF" }
    ],
    materials: [
      { id: "cement", name: "42.5R OPC Cement (50kg)", unit: "Bags", plannedToday: 300, usedToday: 240, boqTotal: 24000, boqUsed: 21500 },
      { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Units", plannedToday: 1800, usedToday: 1500, boqTotal: 185000, boqUsed: 160000 },
      { id: "steel", name: "12mm & 16mm Reinforcement Steel", unit: "Tons", plannedToday: 4, usedToday: 3, boqTotal: 310, boqUsed: 275 },
      { id: "sand", name: "Plastering & Mortar Sand", unit: "Trips (20m³)", plannedToday: 5, usedToday: 4, boqTotal: 410, boqUsed: 350 },
      { id: "timber", name: "Wawa Formwork Boards (1\"x12\")", unit: "Boards", plannedToday: 110, usedToday: 90, boqTotal: 6200, boqUsed: 5400 },
      { id: "nails", name: "3\" & 4\" Wire Nails", unit: "Boxes", plannedToday: 8, usedToday: 6, boqTotal: 450, boqUsed: 380 }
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
    documents: [
      { name: "GHA Civil Works Tender Document", size: "3.8 MB PDF" },
      { name: "Highway Alignment & Cross-Sections", size: "14.2 MB PDF" },
      { name: "Roadworks BOQ & Rate Schedules", size: "1.9 MB XLSX" }
    ],
    materials: [
      { id: "chippings", name: "Crushed Granite Aggregates", unit: "Trips (20m³)", plannedToday: 18, usedToday: 14, boqTotal: 950, boqUsed: 840 },
      { id: "cement", name: "42.5R Cement (Culverts & Kerbs)", unit: "Bags", plannedToday: 180, usedToday: 150, boqTotal: 14000, boqUsed: 12900 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", plannedToday: 3, usedToday: 2, boqTotal: 190, boqUsed: 170 },
      { id: "sand", name: "Sharp Sub-Base Sand", unit: "Trips (20m³)", plannedToday: 12, usedToday: 10, boqTotal: 680, boqUsed: 590 }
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
    documents: [
      { name: "Bridge Works Tender Dossier", size: "2.9 MB PDF" },
      { name: "Pier & Box Girder Structural Drawings", size: "9.5 MB PDF" },
      { name: "Bridge & Approach BOQ", size: "1.3 MB XLSX" }
    ],
    materials: [
      { id: "steel", name: "20mm & 25mm High-Tensile Steel", unit: "Tons", plannedToday: 8, usedToday: 7, boqTotal: 520, boqUsed: 480 },
      { id: "cement", name: "42.5R Structural Cement", unit: "Bags", plannedToday: 220, usedToday: 190, boqTotal: 16500, boqUsed: 15800 },
      { id: "chippings", name: "14mm & 20mm Washed Chippings", unit: "Trips (20m³)", plannedToday: 6, usedToday: 5, boqTotal: 310, boqUsed: 290 },
      { id: "timber", name: "Marine Plywood & Shuttering Boards", unit: "Sheets", plannedToday: 40, usedToday: 35, boqTotal: 2100, boqUsed: 1850 }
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
    documents: [
      { name: "GWL Electro-Mechanical & Civil STD", size: "4.1 MB PDF" },
      { name: "Clarifier Tank & P&ID Drawings", size: "10.2 MB PDF" },
      { name: "Plant Construction BOQ", size: "1.5 MB XLSX" }
    ],
    materials: [
      { id: "cement", name: "Sulfate-Resistant 42.5R Cement", unit: "Bags", plannedToday: 160, usedToday: 140, boqTotal: 12000, boqUsed: 10900 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", plannedToday: 5, usedToday: 4, boqTotal: 290, boqUsed: 265 },
      { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Units", plannedToday: 600, usedToday: 520, boqTotal: 45000, boqUsed: 39000 },
      { id: "pipes", name: "DN300 Ductile Iron Plant Piping", unit: "Lengths (6m)", plannedToday: 15, usedToday: 12, boqTotal: 850, boqUsed: 740 }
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
    documents: [
      { name: "GARID Flood Control Tender Document", size: "3.5 MB PDF" },
      { name: "Channel Hydraulic & Retaining Wall Plans", size: "7.8 MB PDF" },
      { name: "Drainage Civil Works BOQ", size: "1.2 MB XLSX" }
    ],
    materials: [
      { id: "cement", name: "42.5R OPC Cement (50kg)", unit: "Bags", plannedToday: 280, usedToday: 250, boqTotal: 19500, boqUsed: 18900 },
      { id: "steel", name: "16mm High-Tensile Iron Rods", unit: "Tons", plannedToday: 6, usedToday: 5, boqTotal: 380, boqUsed: 372 },
      { id: "chippings", name: "20mm Granite Chippings", unit: "Trips (20m³)", plannedToday: 7, usedToday: 6, boqTotal: 410, boqUsed: 395 },
      { id: "timber", name: "Heavy Shuttering Boards", unit: "Boards", plannedToday: 95, usedToday: 80, boqTotal: 5000, boqUsed: 4650 }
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
    documents: [
      { name: "Pipeline Transmission Tender Document", size: "2.7 MB PDF" },
      { name: "45km Route Profile & Valve Chamber Plans", size: "8.9 MB PDF" },
      { name: "Pipeline & Thrust Block BOQ", size: "1.0 MB XLSX" }
    ],
    materials: [
      { id: "pipes", name: "DN400 PN16 HDPE / Ductile Pipes", unit: "Lengths (6m)", plannedToday: 60, usedToday: 52, boqTotal: 7500, boqUsed: 6800 },
      { id: "cement", name: "42.5R Cement (Thrust Blocks)", unit: "Bags", plannedToday: 90, usedToday: 75, boqTotal: 6200, boqUsed: 5400 },
      { id: "sand", name: "Fine Pipe Bedding Sand", unit: "Trips (20m³)", plannedToday: 8, usedToday: 7, boqTotal: 340, boqUsed: 310 }
    ]
  }
];

// ==========================================
// 2. 10-REGION VERIFIED DEPOT PRICES
// ==========================================
const tenRegionDepotData = {
  "Greater Accra": {
    depot: "Tema Harbour & Spintex Verified Depots",
    cement: 108.0, steel: 11450, chippings: 4200, sand: 3100, blocks: 11.5, timber: 85.0, wire: 340
  },
  "Ashanti": {
    depot: "Kaase Industrial & Buoho Quarry Depots",
    cement: 112.0, steel: 11680, chippings: 3950, sand: 2950, blocks: 11.0, timber: 78.0, wire: 350
  },
  "Western": {
    depot: "Takoradi Harbour & Sekondi Depots",
    cement: 106.0, steel: 11520, chippings: 4100, sand: 3000, blocks: 11.2, timber: 80.0, wire: 345
  },
  "Central": {
    depot: "Cape Coast & Winneba Verified Depots",
    cement: 110.0, steel: 11600, chippings: 4150, sand: 2900, blocks: 11.0, timber: 82.0, wire: 348
  },
  "Eastern": {
    depot: "Koforidua & Nsawam Highway Depots",
    cement: 110.5, steel: 11580, chippings: 4050, sand: 2850, blocks: 10.8, timber: 76.0, wire: 345
  },
  "Northern": {
    depot: "Tamale Industrial & Pwalugu Depots",
    cement: 121.0, steel: 12150, chippings: 4450, sand: 3200, blocks: 12.0, timber: 95.0, wire: 375
  },
  "Volta": {
    depot: "Ho & Aflao Corridor Verified Depots",
    cement: 111.5, steel: 11700, chippings: 4250, sand: 2950, blocks: 11.2, timber: 84.0, wire: 352
  },
  "Bono": {
    depot: "Sunyani & Techiman Verified Depots",
    cement: 115.0, steel: 11850, chippings: 4100, sand: 3000, blocks: 11.4, timber: 75.0, wire: 360
  },
  "Upper East": {
    depot: "Bolgatanga & Navrongo Depots",
    cement: 124.0, steel: 12350, chippings: 4550, sand: 3300, blocks: 12.5, timber: 98.0, wire: 385
  },
  "Upper West": {
    depot: "Wa Municipal Verified Depots",
    cement: 125.5, steel: 12450, chippings: 4650, sand: 3350, blocks: 12.8, timber: 100.0, wire: 390
  }
};

const materialCatalog = [
  { id: "cement", name: "42.5R OPC Cement (Ghacem / CIMAF / Dzata)", unit: "50kg Bag", defaultQty: 500 },
  { id: "steel", name: "16mm High-Tensile Reinforcement Iron Rods", unit: "Ton", defaultQty: 5 },
  { id: "chippings", name: "20mm Washed Granite Chippings", unit: "20m³ Trip", defaultQty: 4 },
  { id: "sand", name: "Washed Sharp / River Sand", unit: "20m³ Trip", defaultQty: 4 },
  { id: "blocks", name: "6-Inch Solid Sandcrete Blocks", unit: "Unit", defaultQty: 2000 },
  { id: "timber", name: "Wawa Formwork Boards (1\" x 12\" x 14ft)", unit: "Board", defaultQty: 100 },
  { id: "wire", name: "16-Gauge Annealed Binding Wire", unit: "25kg Roll", defaultQty: 15 }
];

// ==========================================
// 3. APPLICATION STATE
// ==========================================
let currentRegion = "Greater Accra";
let budgetQuantities = { cement: 500, steel: 5, chippings: 4, sand: 4, blocks: 2000, timber: 100, wire: 15 };

let escrowLineItems = [
  { name: "42.5R OPC Cement (50kg Bag)", price: 108, ordered: 500, delivered: 480 },
  { name: "16mm High-Tensile Iron Rods (Ton)", price: 11450, ordered: 4, delivered: 4 }
];

let activeTender = tendersData[0];
let activeSiteMaterials = JSON.parse(JSON.stringify(activeTender.materials));
let selectedModalTender = null;

// ==========================================
// 4. INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  renderTenders("all");
  setupTenderFilters();
  setupModal();

  renderDepotTable();
  setupRegionSelector();

  renderEscrowItems();
  setupEscrowSection();

  loadProjectIntoSiteTracker(tendersData[0]);
  setupSiteTrackerForms();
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
  window.toastTimer = setTimeout(() => toast.classList.add("hidden"), 4500);
}

function formatGHS(amount) {
  return "GHS " + Number(amount).toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ==========================================
// 5. TENDER SHOWCASE & DOCUMENT VAULT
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
        <div class="tender-docs-preview">
          ${tender.documents.map(doc => `<span class="doc-tag">📄 ${doc.name.split("(")[0].trim()}</span>`).join("")}
        </div>
        <div class="tender-value">${tender.budget}</div>
      </div>
      <div class="tender-actions">
        <button class="btn btn-secondary" onclick="openTenderModal('${tender.id}')">Docs &amp; Scope (${tender.documents.length})</button>
        <button class="btn btn-primary" onclick="selectTenderForTracker('${tender.id}')">Track Site Usage</button>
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
    <div><strong>Tracked Site Materials:</strong><br>${tender.materials.length} Active Resources</div>
  `;
  document.getElementById("modalScope").textContent = tender.scope;

  document.getElementById("modalDocList").innerHTML = tender.documents.map(doc => `
    <div class="doc-row">
      <div>
        <strong>📄 ${doc.name}</strong>
        <span class="muted" style="margin-left:8px;">(${doc.size})</span>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="showToast('BuildGh Vault: Previewing ${doc.name}...')">View Doc</button>
    </div>
  `).join("");

  document.getElementById("tenderModal").classList.remove("hidden");
}

function setupModal() {
  const modal = document.getElementById("tenderModal");
  document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("modalBackdrop").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("modalLoadBoqBtn").addEventListener("click", () => {
    if (selectedModalTender) {
      selectTenderForTracker(selectedModalTender.id);
      modal.classList.add("hidden");
    }
  });
}

function selectTenderForTracker(tenderId) {
  const tender = tendersData.find(t => t.id === tenderId);
  if (!tender) return;
  loadProjectIntoSiteTracker(tender);
  document.getElementById("site-tracker").scrollIntoView({ behavior: "smooth" });
  showToast(`BuildGh: Loaded "${tender.title}" into Daily Site Tracker.`);
}

// ==========================================
// 6. 10-REGION VERIFIED DEPOT PRICE INDEX
// ==========================================
function setupRegionSelector() {
  document.getElementById("regionSelect").addEventListener("change", (e) => {
    currentRegion = e.target.value;
    document.getElementById("selectedRegionLabel").textContent = `${currentRegion} Region`;
    renderDepotTable();
  });
}

function renderDepotTable() {
  const regionInfo = tenRegionDepotData[currentRegion];
  const tbody = document.getElementById("depotTableBody");
  let grandTotal = 0;

  tbody.innerHTML = materialCatalog.map(item => {
    const unitPrice = regionInfo[item.id];
    const qty = budgetQuantities[item.id] ?? item.defaultQty;
    const subtotal = unitPrice * qty;
    grandTotal += subtotal;

    return `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${regionInfo.depot}</td>
        <td>${item.unit}</td>
        <td><strong>${formatGHS(unitPrice)}</strong></td>
        <td>
          <input type="number" class="qty-input" min="0" value="${qty}"
            onchange="updateBudgetQty('${item.id}', this.value)" />
        </td>
        <td><strong>${formatGHS(subtotal)}</strong></td>
      </tr>
    `;
  }).join("");

  document.getElementById("budgetGrandTotal").textContent = formatGHS(grandTotal);
}

function updateBudgetQty(id, value) {
  budgetQuantities[id] = Math.max(0, Number(value));
  renderDepotTable();
}

// ==========================================
// 7. DEDICATED ESCROW & DELIVERY VERIFICATION
// ==========================================
function renderEscrowItems() {
  const tbody = document.getElementById("escrowItemsBody");
  tbody.innerHTML = escrowLineItems.map((item, idx) => `
    <tr>
      <td><input type="text" value="${item.name}" onchange="updateEscrowField(${idx}, 'name', this.value)" required /></td>
      <td><input type="number" class="qty-input" value="${item.price}" min="0" step="0.01" onchange="updateEscrowField(${idx}, 'price', this.value)" required /></td>
      <td><input type="number" class="qty-input" value="${item.ordered}" min="1" onchange="updateEscrowField(${idx}, 'ordered', this.value)" required /></td>
      <td><input type="number" class="qty-input" value="${item.delivered}" min="0" onchange="updateEscrowField(${idx}, 'delivered', this.value)" required /></td>
      <td>
        ${escrowLineItems.length > 1
          ? `<button type="button" class="btn btn-sm" style="background:#fee2e2;color:#b91c1c;" onclick="removeEscrowItem(${idx})">✕</button>`
          : ""}
      </td>
    </tr>
  `).join("");
}

function updateEscrowField(index, field, value) {
  escrowLineItems[index][field] = field === "name" ? value : Number(value);
}

function removeEscrowItem(index) {
  escrowLineItems.splice(index, 1);
  renderEscrowItems();
}

function setupEscrowSection() {
  document.getElementById("addEscrowItemBtn").addEventListener("click", () => {
    escrowLineItems.push({ name: "20mm Granite Chippings (Trip)", price: 4200, ordered: 2, delivered: 2 });
    renderEscrowItems();
  });

  document.getElementById("escrowForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const depot = document.getElementById("escrowDepotInput").value.trim();
    const invoiceNo = document.getElementById("escrowInvoiceNo").value.trim();
    const orderDate = document.getElementById("escrowOrderDate").value;
    const deliveryDate = document.getElementById("escrowDeliveryDate").value;
    const fileInput = document.getElementById("escrowInvoiceFile");
    const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : "Digital_Invoice_Attached.pdf";

    let totalOrderedValue = 0;
    let totalDeliveredValue = 0;
    let shortages = [];

    escrowLineItems.forEach(item => {
      totalOrderedValue += item.ordered * item.price;
      totalDeliveredValue += item.delivered * item.price;
      if (item.delivered < item.ordered) {
        const diff = item.ordered - item.delivered;
        shortages.push(`${item.name}: Ordered ${item.ordered}, Delivered ${item.delivered} (Short by ${diff})`);
      }
    });

    const verdictBox = document.getElementById("escrowVerdictBox");
    const historyList = document.getElementById("escrowHistoryList");
    const li = document.createElement("li");

    if (shortages.length === 0 && totalOrderedValue > 0) {
      verdictBox.className = "verdict-box approved";
      verdictBox.innerHTML = `
        <h4>✅ 100% DELIVERY MATCH — ESCROW RELEASED TO DEPOT</h4>
        <p><strong>Depot:</strong> ${depot} | <strong>Invoice:</strong> ${invoiceNo} (${fileName})</p>
        <p><strong>Order Date:</strong> ${orderDate} → <strong>Delivered:</strong> ${deliveryDate}</p>
        <p style="margin-top:8px;">All ordered quantities match actual gate counts. Full <strong>${formatGHS(totalDeliveredValue)}</strong> has been approved for immediate release to ${depot}.</p>
      `;
      li.innerHTML = `<strong>${invoiceNo}:</strong> ${formatGHS(totalDeliveredValue)} released to ${depot} (100% Match).`;
      showToast(`BuildGh Escrow: Verified 100% match! ${formatGHS(totalDeliveredValue)} released to ${depot}.`);
    } else {
      const withheld = Math.max(0, totalOrderedValue - totalDeliveredValue);
      verdictBox.className = "verdict-box held";
      verdictBox.innerHTML = `
        <h4>🚫 SHORT DELIVERY DETECTED — ESCROW PARTIALLY FROZEN</h4>
        <p><strong>Depot:</strong> ${depot} | <strong>Invoice:</strong> ${invoiceNo} (${fileName})</p>
        <p><strong>Order Date:</strong> ${orderDate} → <strong>Delivered:</strong> ${deliveryDate}</p>
        <ul>${shortages.map(s => `<li>${s}</li>`).join("")}</ul>
        <p><strong>Payable for Delivered Items:</strong> ${formatGHS(totalDeliveredValue)}<br>
        <strong>Withheld in Escrow Until Shortage Resolved:</strong> ${formatGHS(withheld)}</p>
      `;
      li.innerHTML = `<strong>${invoiceNo}:</strong> Shortage flagged for ${depot}. ${formatGHS(withheld)} frozen in escrow.`;
      showToast(`BuildGh Escrow Alert: Delivery shortage detected! ${formatGHS(withheld)} held back.`);
    }

    historyList.prepend(li);
  });
}

// ==========================================
// 8. DAILY SITE SCHEDULE & EXACT-TIME USAGE TRACKER
// ==========================================
function loadProjectIntoSiteTracker(tender) {
  activeTender = tender;
  activeSiteMaterials = JSON.parse(JSON.stringify(tender.materials));
  document.getElementById("activeProjectName").textContent = tender.title;

  const optionsHtml = activeSiteMaterials
    .map(m => `<option value="${m.id}">${m.name} (${m.unit})</option>`)
    .join("");

  document.getElementById("planMaterialSelect").innerHTML = optionsHtml;
  document.getElementById("usageMaterialSelect").innerHTML = optionsHtml;

  // Set default exact time to current local time
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("usageTimeInput").value = `${hh}:${mm}`;

  // Seed initial timestamped logs
  document.getElementById("timestampLogList").innerHTML = `
    <li><strong>[08:15]</strong> Site Manager recorded initial morning draw for ${tender.title}.</li>
    <li><strong>[07:30]</strong> Site Supervisor published daily resource schedule (${document.getElementById("scheduleDateInput").value}).</li>
  `;

  renderSiteMaterialTable();
}

function renderSiteMaterialTable() {
  const tbody = document.getElementById("siteMaterialTableBody");
  let alerts = [];
  let sumDailyPct = 0;

  tbody.innerHTML = activeSiteMaterials.map(mat => {
    const dailyPct = mat.plannedToday > 0 ? (mat.usedToday / mat.plannedToday) * 100 : 0;
    const boqPct = mat.boqTotal > 0 ? (mat.boqUsed / mat.boqTotal) * 100 : 0;
    sumDailyPct += dailyPct;

    let fillClass = "";
    let statusBadge = `<span class="status-ok">ON SCHEDULE</span>`;

    if (dailyPct > 100 || boqPct > 100) {
      fillClass = "over";
      statusBadge = `<span class="status-over">EXCEEDED PLAN</span>`;
      alerts.push(`${mat.name} is at ${dailyPct.toFixed(1)}% of today's plan (${mat.usedToday}/${mat.plannedToday} ${mat.unit})`);
    } else if (dailyPct >= 85) {
      fillClass = "warn";
      statusBadge = `<span class="status-warn">NEARING LIMIT</span>`;
    }

    const barWidth = Math.min(100, dailyPct).toFixed(0);

    return `
      <tr>
        <td><strong>${mat.name}</strong></td>
        <td>${mat.plannedToday.toLocaleString()} ${mat.unit}</td>
        <td><strong>${mat.usedToday.toLocaleString()} ${mat.unit}</strong></td>
        <td class="pct-cell">
          <strong>${dailyPct.toFixed(1)}%</strong>
          <div class="progress-track">
            <div class="progress-fill ${fillClass}" style="width:${barWidth}%"></div>
          </div>
        </td>
        <td>${mat.boqTotal.toLocaleString()} ${mat.unit}</td>
        <td><strong>${boqPct.toFixed(1)}%</strong></td>
        <td>${statusBadge}</td>
      </tr>
    `;
  }).join("");

  const avgDailyPct = activeSiteMaterials.length > 0 ? (sumDailyPct / activeSiteMaterials.length).toFixed(1) : "0.0";
  document.getElementById("overallDailyPct").textContent = `${avgDailyPct}%`;

  const banner = document.getElementById("varianceAlertBanner");
  if (alerts.length > 0) {
    banner.classList.remove("hidden");
    document.getElementById("varianceAlertText").textContent = alerts.join(" | ");
  } else {
    banner.classList.add("hidden");
  }
}

function setupSiteTrackerForms() {
  // 1. Site Supervisor sets daily schedule & planned resource quantity
  document.getElementById("supervisorForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const dateVal = document.getElementById("scheduleDateInput").value;
    const tradeVal = document.getElementById("scheduleTradeInput").value.trim();
    const matId = document.getElementById("planMaterialSelect").value;
    const plannedQty = Number(document.getElementById("planQtyInput").value);

    const mat = activeSiteMaterials.find(m => m.id === matId);
    if (!mat || plannedQty <= 0) return;

    mat.plannedToday = plannedQty;
    document.getElementById("activeScheduleBanner").innerHTML =
      `Active Schedule: <strong>${tradeVal}</strong> (${dateVal})`;

    renderSiteMaterialTable();

    const logList = document.getElementById("timestampLogList");
    const li = document.createElement("li");
    li.style.borderLeftColor = "#1d4ed8";
    li.innerHTML = `<strong>[Supervisor Plan • ${dateVal}]</strong> Scheduled <strong>${plannedQty.toLocaleString()} ${mat.unit}</strong> of ${mat.name} for <em>${tradeVal}</em>.`;
    logList.prepend(li);

    showToast(`Supervisor Plan Updated: ${plannedQty} ${mat.unit} of ${mat.name} scheduled.`);
  });

  // 2. Site Manager records exact-time actual usage
  document.getElementById("managerUsageForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const matId = document.getElementById("usageMaterialSelect").value;
    const exactTime = document.getElementById("usageTimeInput").value;
    const usedQty = Number(document.getElementById("usageQtyInput").value);
    const zone = document.getElementById("usageSectionInput").value.trim();

    const mat = activeSiteMaterials.find(m => m.id === matId);
    if (!mat || usedQty <= 0) return;

    mat.usedToday += usedQty;
    mat.boqUsed += usedQty;
    renderSiteMaterialTable();

    const pctNow = ((mat.usedToday / mat.plannedToday) * 100).toFixed(1);
    const logList = document.getElementById("timestampLogList");
    const li = document.createElement("li");
    li.innerHTML = `<strong>[${exactTime}]</strong> Site Manager recorded <strong>${usedQty.toLocaleString()} ${mat.unit}</strong> of ${mat.name} used at <em>${zone}</em> (Daily usage now at <strong>${pctNow}%</strong>).`;
    logList.prepend(li);

    showToast(`Recorded ${usedQty} ${mat.unit} at ${exactTime} (${pctNow}% of daily plan).`);
  });

  // WhatsApp / Director Alert Button
  document.getElementById("sendWhatsappAlertBtn").addEventListener("click", () => {
    const msg = document.getElementById("varianceAlertText").textContent;
    showToast(`BuildGh Alert sent to Project Director & QS: "${msg}"`);
  });
}
