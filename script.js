// 2026 Ghana Standard Construction Material Benchmarks (Tema-Accra Baseline)
const GHANA_2026_MATERIALS = [
  // 1. Substructure & Structural Frame (Concrete, Steel & Masonry)
  { id: "cem-325", category: "Substructure", name: "Cement (32.5R Grade)", unit: "50kg bag", min: 85, max: 100, notes: "Standard masonry/plastering grade (e.g., CIMAF, Ghacem)", manufactured: true },
  { id: "cem-425", category: "Substructure", name: "Cement (42.5R Grade)", unit: "50kg bag", min: 110, max: 145, notes: "High-strength structural grade", manufactured: true },
  { id: "rod-mild", category: "Substructure", name: "Iron Rods (Mild Steel)", unit: "Per tonne", min: 7300, max: 7500, notes: "Local market benchmark", manufactured: true },
  { id: "rod-ht", category: "Substructure", name: "High-Tensile Steel Reinforcement", unit: "Per tonne", min: 19000, max: 25500, notes: "Heavy structural/commercial specification", manufactured: true },
  { id: "rod-12mm", category: "Substructure", name: "Iron Rod (12mm)", unit: "Per length (12m)", min: 110, max: 170, notes: "Varies by mild vs. high-tensile grade", manufactured: true },
  { id: "rod-16mm", category: "Substructure", name: "Iron Rod (16mm)", unit: "Per length (12m)", min: 190, max: 280, notes: "Varies by mild vs. high-tensile grade", manufactured: true },
  { id: "blk-6in", category: "Substructure", name: "Sandcrete Block (6-inch)", unit: "Each", min: 5, max: 8, notes: "Hollow or solid", manufactured: false },
  { id: "blk-9in", category: "Substructure", name: "Sandcrete Block (9-inch)", unit: "Each", min: 7, max: 11, notes: "Hollow or solid", manufactured: false },
  { id: "sand-rough", category: "Substructure", name: "Rough Sand", unit: "Per trip / double-axle", min: 1200, max: 2800, notes: "Varies by truck capacity (single vs. double-axle)", manufactured: false },
  { id: "chippings", category: "Substructure", name: "Stone Chippings (Aggregate)", unit: "Per trip", min: 1800, max: 3500, notes: "Varies by quarry distance and truck size", manufactured: false },

  // 2. Timber & Formwork
  { id: "wawa-2x3", category: "Timber", name: "Wawa Timber (2x3)", unit: "Per piece (16 ft)", min: 20, max: 25, notes: "Softwood for purlins/formwork", manufactured: false },
  { id: "wawa-2x4", category: "Timber", name: "Wawa Timber (2x4)", unit: "Per piece (16 ft)", min: 30, max: 40, notes: "Softwood for trusses, rafters, and shuttering", manufactured: false },
  { id: "plywood", category: "Timber", name: "Plywood", unit: "Per sheet (8x4 ft)", min: 105, max: 105, notes: "Standard formwork/soffit sheet", manufactured: true },
  { id: "nails", category: "Timber", name: "Wire Nails", unit: "Per kg", min: 23, max: 23, notes: "Assorted sizes for carpentry/formwork", manufactured: true },

  // 3. Roofing
  { id: "roof-aluzinc", category: "Roofing", name: "Aluzinc Roofing Sheets", unit: "Per m²", min: 130, max: 160, notes: "Varies by gauge thickness (0.3mm - 0.6mm)", manufactured: true },
  { id: "roof-alum", category: "Roofing", name: "Aluminium Long-Span Sheets", unit: "Per m²", min: 120, max: 260, notes: "Preferred in coastal regions for corrosion resistance", manufactured: true },
  { id: "roof-ibr", category: "Roofing", name: "IBR Roofing Sheets", unit: "Per m²", min: 140, max: 170, notes: "Industrial Box Rib profile", manufactured: true },
  { id: "roof-stone", category: "Roofing", name: "Stone-Coated Roofing Tiles", unit: "Per m²", min: 200, max: 250, notes: "Premium residential roofing", manufactured: true },
  { id: "roof-felt", category: "Roofing", name: "Roofing Felt (Underlay)", unit: "Per m²", min: 25, max: 40, notes: "Waterproofing membrane", manufactured: true },
  { id: "roof-gutter", category: "Roofing", name: "PVC Rain Gutters & Downpipes", unit: "Per length", min: 80, max: 150, notes: "Standard drainage accessories", manufactured: true },

  // 4. Finishes, Ceilings & Joinery
  { id: "pop-cem", category: "Finishes", name: "Plaster of Paris (POP) Cement", unit: "40kg bag", min: 80, max: 95, notes: "Ceiling casting and cornices", manufactured: true },
  { id: "gypsum", category: "Finishes", name: "Gypsum Plasterboard", unit: "Per sheet", min: 180, max: 200, notes: "Drywall and suspended ceilings", manufactured: true },
  { id: "pvc-ceil", category: "Finishes", name: "PVC Ceiling Panels", unit: "Each / strip", min: 110, max: 190, notes: "Tongue-and-groove panels", manufactured: true },
  { id: "tile-cer", category: "Finishes", name: "Ceramic Floor Tiles (40x40cm)", unit: "Per box", min: 165, max: 185, notes: "Standard residential tiling", manufactured: true },
  { id: "tile-por", category: "Finishes", name: "Porcelain Floor Tiles (60x60cm)", unit: "Per box", min: 155, max: 260, notes: "Vitrified/polished finish", manufactured: true },
  { id: "paint-int", category: "Finishes", name: "Interior Emulsion Paint", unit: "20-litre bucket", min: 281, max: 300, notes: "Standard matte emulsion", manufactured: true },
  { id: "paint-ext", category: "Finishes", name: "Exterior Emulsion / Acrylic Paint", unit: "20-litre bucket", min: 401, max: 511, notes: "Weather-resistant finish", manufactured: true },
  { id: "door-wood", category: "Finishes", name: "Interior Wooden Doors", unit: "Each", min: 800, max: 2500, notes: "Flush or panel hardwood doors", manufactured: false },
  { id: "door-sec", category: "Finishes", name: "Metal Security Doors", unit: "Each", min: 1750, max: 8000, notes: "External entrance doors (varies by gauge/lock)", manufactured: true },
  { id: "win-alum", category: "Finishes", name: "Aluminium Sliding Windows", unit: "Each", min: 600, max: 2000, notes: "Standard glazed frames", manufactured: true },

  // 5. Plumbing & Electrical (MEP)
  { id: "pvc-half", category: "MEP", name: "PVC Pressure Pipe (1/2-inch)", unit: "Per length", min: 25, max: 40, notes: "Cold water supply", manufactured: true },
  { id: "pvc-3in", category: "MEP", name: "PVC Soil/Waste Pipe (3-inch)", unit: "Per length", min: 95, max: 125, notes: "Drainage", manufactured: true },
  { id: "wc-set", category: "MEP", name: "Water Closet (WC) with Cistern", unit: "Per set", min: 750, max: 2500, notes: "Ceramic sanitary ware", manufactured: true },
  { id: "polytank", category: "MEP", name: "Polytank / Water Storage Tank", unit: "1,000-litre tank", min: 1200, max: 2815, notes: "Overhead/ground storage", manufactured: true },
  { id: "cable-25", category: "MEP", name: "Electrical Cable (2.5mm²)", unit: "Per 90m coil", min: 470, max: 610, notes: "Ring main / socket wiring", manufactured: true },
  { id: "switches", category: "MEP", name: "Electrical Switches & Sockets", unit: "Each", min: 20, max: 60, notes: "Standard plastic/metallic faceplates", manufactured: true }
];

// Regional Adjustment Factors (2026 Ghana Regional Construction Cost Index)
const REGIONAL_ADJUSTMENTS = {
  "Greater Accra": { mfgMult: 1.00, localMult: 1.00, note: "Tema-Accra corridor baseline (0% adjustment)." },
  "Ashanti":       { mfgMult: 1.045, localMult: 0.99, note: "+4.5% inland haulage on manufactured items; local aggregates slightly lower." },
  "Central":       { mfgMult: 0.984, localMult: 0.984, note: "Coastal/Central adjustment: ~1.6% lower overall due to local labour and aggregate rates." },
  "Western":       { mfgMult: 0.984, localMult: 0.984, note: "Coastal/Western adjustment: ~1.6% lower overall than Tema-Accra baseline." },
  "Eastern":       { mfgMult: 1.02, localMult: 0.99, note: "+2.0% inland haulage on manufactured goods." },
  "Volta":         { mfgMult: 1.035, localMult: 1.00, note: "+3.5% haulage adjustment on manufactured materials." },
  "Bono":          { mfgMult: 1.06, localMult: 1.01, note: "+6.0% middle-belt transport premium on manufactured items." },
  "Northern":      { mfgMult: 1.15, localMult: 1.08, note: "+15.0% northern transport premium on manufactured materials." },
  "Upper East":    { mfgMult: 1.18, localMult: 1.10, note: "+18.0% maximum northern transport premium on manufactured goods (cement, steel, roofing)." },
  "Upper West":    { mfgMult: 1.18, localMult: 1.10, note: "+18.0% maximum northern transport premium on manufactured goods (cement, steel, roofing)." }
};

const TENDERS_DATA = [
  { sector: "Housing", title: "240-Unit Affordable Housing Complex", location: "Tema, Greater Accra", budget: "GHS 48,500,000", deadline: "15 Jan 2027" },
  { sector: "Roads", title: "18km Asphaltic Concrete Feeder Road Upgrade", location: "Elmina - Abrem Berase, Central", budget: "GHS 32,000,000", deadline: "22 Jan 2027" },
  { sector: "Bridges", title: "Reinforced Concrete River Crossing Bridge", location: "Volta Basin Corridor", budget: "GHS 27,400,000", deadline: "04 Feb 2027" },
  { sector: "Dams", title: "Irrigation Embankment & Spillway Rehabilitation", location: "Navrongo, Upper East", budget: "GHS 61,200,000", deadline: "18 Feb 2027" },
  { sector: "Plants", title: "Municipal Water Treatment & Pumping Plant", location: "Kumasi, Ashanti", budget: "GHS 54,800,000", deadline: "28 Feb 2027" },
  { sector: "Drainage", title: "Stormwater Box Culvert & Flood Control Channel", location: "Sekondi-Takoradi, Western", budget: "GHS 19,600,000", deadline: "10 Mar 2027" },
  { sector: "Water Pipes", title: "35km HDPE Transmission Pipeline Extension", location: "Tamale, Northern", budget: "GHS 23,900,000", deadline: "19 Mar 2027" }
];

const BUILDGH_ESCROW_ACCOUNT = {
  momoNumber: "0240000000",
  momoName: "BuildGh Escrow Services Ltd",
  bankName: "GCB Bank Ghana",
  bankAccount: "1011130000000"
};

const STORAGE_KEYS = {
  theme: "buildgh_theme",
  region: "buildgh_selected_region",
  escrowLogs: "buildgh_escrow_logs_v2",
  siteLogs: "buildgh_site_logs_v2"
};

let activeRegion = "Greater Accra";
let activePriceCategory = "All";
let latestOverLimitPayload = null;

function formatGhs(val) {
  return val >= 100
    ? Number(val).toLocaleString("en-GH", { maximumFractionDigits: 0 })
    : Number(val).toFixed(2);
}

function getAdjustedMaterial(mat, regionName) {
  const adj = REGIONAL_ADJUSTMENTS[regionName] || REGIONAL_ADJUSTMENTS["Greater Accra"];
  const mult = mat.manufactured ? adj.mfgMult : adj.localMult;
  const adjMin = +(mat.min * mult).toFixed(2);
  const adjMax = +(mat.max * mult).toFixed(2);
  return { ...mat, adjMin, adjMax };
}

function formatGhanaPhoneForWa(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 10) {
    return "233" + digits.slice(1);
  }
  return digits;
}

function loadSavedList(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveList(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items.slice(0, 30)));
  } catch {
    // Ignore storage quota errors
  }
}

// Update Top Vertical Bar Graph with Regional Ceiling Limits
function updateTopIndexBars(regionName) {
  const badge = document.getElementById("indexRegionBadge");
  if (badge) {
    badge.textContent = `2026 GHANA STANDARD CEILING INDEX (${regionName.toUpperCase()})`;
  }

  const keyIds = ["cem-425", "rod-ht", "chippings", "blk-6in", "roof-aluzinc"];
  const cols = document.querySelectorAll(".bar-plot-area .bar-col");

  keyIds.forEach((id, idx) => {
    const baseMat = GHANA_2026_MATERIALS.find(m => m.id === id);
    const col = cols[idx];
    if (!baseMat || !col) return;

    const adj = getAdjustedMaterial(baseMat, regionName);
    const northernPeak = getAdjustedMaterial(baseMat, "Upper East").adjMax;
    const pct = Math.max(20, Math.min(96, Math.round((adj.adjMax / northernPeak) * 100)));

    const valEl = col.querySelector(".bar-val");
    const stickEl = col.querySelector(".bar-stick");
    if (valEl) valEl.textContent = `GHS ${formatGhs(adj.adjMax)}`;
    if (stickEl) stickEl.style.setProperty("--h", `${pct}%`);
  });
}

// Render Standard Price Limit Table
function renderPriceLimitTable() {
  const heading = document.getElementById("selectedRegionHeading");
  const noteEl = document.getElementById("regionalAdjustmentNote");
  const countEl = document.getElementById("visibleItemCount");
  const tbody = document.getElementById("priceTableBody");

  const adjInfo = REGIONAL_ADJUSTMENTS[activeRegion] || REGIONAL_ADJUSTMENTS["Greater Accra"];
  if (heading) heading.textContent = `${activeRegion} Standard Price Limits (2026 GHS)`;
  if (noteEl) noteEl.textContent = adjInfo.note;

  const filtered = activePriceCategory === "All"
    ? GHANA_2026_MATERIALS
    : GHANA_2026_MATERIALS.filter(m => m.category === activePriceCategory);

  if (countEl) countEl.textContent = `${filtered.length} Material${filtered.length === 1 ? "" : "s"}`;

  if (tbody) {
    tbody.innerHTML = filtered.map(raw => {
      const m = getAdjustedMaterial(raw, activeRegion);
      const rangeText = m.adjMin === m.adjMax
        ? `GHS ${formatGhs(m.adjMax)}`
        : `GHS ${formatGhs(m.adjMin)} – ${formatGhs(m.adjMax)}`;

      return `
        <tr>
          <td><strong>${m.name}</strong></td>
          <td>${m.category}</td>
          <td>${m.unit}</td>
          <td>${rangeText}</td>
          <td><span class="limit-pill">Max GHS ${formatGhs(m.adjMax)}</span></td>
          <td class="muted">${m.notes}</td>
        </tr>
      `;
    }).join("");
  }

  updateTopIndexBars(activeRegion);
  evaluateEscrowPriceLimit();
}

// Populate Escrow Material Selector & Check Quoted Price Against Standard Limit
function populateEscrowMaterialSelect() {
  const sel = document.getElementById("escrowMaterialSelect");
  if (!sel) return;
  sel.innerHTML = GHANA_2026_MATERIALS.map(m =>
    `<option value="${m.id}">${m.name} (${m.unit})</option>`
  ).join("");
}

function evaluateEscrowPriceLimit() {
  const sel = document.getElementById("escrowMaterialSelect");
  const quoteInput = document.getElementById("escrowQuotedUnit");
  const qtyInput = document.getElementById("escrowQty");
  const totalInput = document.getElementById("escrowAmountGhs");
  const verdictEl = document.getElementById("priceLimitVerdict");

  if (!sel || !verdictEl) return;
  const baseMat = GHANA_2026_MATERIALS.find(m => m.id === sel.value);
  if (!baseMat) return;

  const adj = getAdjustedMaterial(baseMat, activeRegion);
  const quoted = Number(quoteInput?.value || 0);
  const qty = Math.max(1, Number(qtyInput?.value || 1));

  if (quoted > 0 && totalInput) {
    totalInput.value = (quoted * qty).toFixed(2);
  }

  if (!quoted) {
    verdictEl.style.color = "var(--muted)";
    verdictEl.textContent = `${activeRegion} Standard Limit for ${adj.name}: GHS ${formatGhs(adj.adjMin)} – ${formatGhs(adj.adjMax)} per ${adj.unit}.`;
    return;
  }

  if (quoted > adj.adjMax) {
    const overBy = (quoted - adj.adjMax).toFixed(2);
    verdictEl.style.color = "var(--red)";
    verdictEl.textContent = `EXCEEDS STANDARD LIMIT: Quoted GHS ${quoted.toFixed(2)} is +GHS ${overBy} above the ${activeRegion} ceiling of GHS ${formatGhs(adj.adjMax)} / ${adj.unit}.`;
  } else {
    verdictEl.style.color = "var(--green)";
    verdictEl.textContent = `APPROVED WITHIN LIMIT: Quoted GHS ${quoted.toFixed(2)} is within the ${activeRegion} ceiling of GHS ${formatGhs(adj.adjMax)} / ${adj.unit}.`;
  }
}

// Render Tenders by Sector
function renderTenders(sector = "All") {
  const grid = document.getElementById("tenderGrid");
  if (!grid) return;

  const filtered = sector === "All"
    ? TENDERS_DATA
    : TENDERS_DATA.filter(t => t.sector.toLowerCase() === sector.toLowerCase());

  grid.innerHTML = filtered.map(t => `
    <article class="tender-card">
      <span class="tender-sector-tag">${t.sector}</span>
      <h3>${t.title}</h3>
      <p class="muted">Location: ${t.location}</p>
      <p><strong>Estimated Value:</strong> ${t.budget}</p>
      <p class="muted">Closing Date: ${t.deadline}</p>
    </article>
  `).join("");
}

// Send Site Monitoring Alert to Boss via WhatsApp
function sendMaterialAlertToBoss(payload) {
  const bossInput = document.getElementById("bossWhatsappNumber");
  const waPhone = formatGhanaPhoneForWa(bossInput ? bossInput.value : "");
  if (!waPhone) {
    alert("Please enter the Boss WhatsApp number first.");
    return;
  }

  const isOver = Number(payload.usedQty) > Number(payload.limitQty);
  const statusTag = isOver ? "OVER-LIMIT ALERT" : "DAILY SITE STATUS";
  const excess = (Number(payload.usedQty) - Number(payload.limitQty)).toFixed(1);

  const lines = [
    `*BUILDGH ${statusTag}*`,
    `Project: ${payload.project}`,
    `Material: ${payload.material}`,
    `Approved Limit: ${payload.limitQty}`,
    `Actual Logged: ${payload.usedQty}`,
    isOver ? `Excess Over Limit: +${excess} (Immediate Attention Needed)` : `Status: Within Approved Limit`,
    `Supervisor: ${payload.supervisor}`,
    `Time: ${new Date().toLocaleString("en-GH")}`
  ];

  window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
}

function attachClearButton(listEl, label, onClear) {
  if (!listEl || !listEl.parentElement) return;
  const header = listEl.parentElement.querySelector("h4");
  if (!header) return;

  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.textContent = label;
  clearBtn.className = "btn btn-outline btn-sm";
  clearBtn.addEventListener("click", onClear);
  header.appendChild(clearBtn);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark Mode Toggle
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  if (localStorage.getItem(STORAGE_KEYS.theme) === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggleBtn) themeToggleBtn.textContent = "Light Mode";
  }
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
      themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menuToggleBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // 2. 2026 Standard Price Limit Table & Region Sync
  const regionSelect = document.getElementById("regionSelect");
  const savedRegion = localStorage.getItem(STORAGE_KEYS.region);
  if (savedRegion && REGIONAL_ADJUSTMENTS[savedRegion]) {
    activeRegion = savedRegion;
    if (regionSelect) regionSelect.value = savedRegion;
  }

  populateEscrowMaterialSelect();
  renderPriceLimitTable();

  if (regionSelect) {
    regionSelect.addEventListener("change", (e) => {
      activeRegion = e.target.value;
      localStorage.setItem(STORAGE_KEYS.region, activeRegion);
      renderPriceLimitTable();
    });
  }

  const priceCatButtons = document.querySelectorAll(".price-cat-btn");
  priceCatButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      priceCatButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activePriceCategory = btn.dataset.category || "All";
      renderPriceLimitTable();
    });
  });

  // Escrow Price Limit Live Checker
  ["escrowMaterialSelect", "escrowQuotedUnit", "escrowQty"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", evaluateEscrowPriceLimit);
      el.addEventListener("change", evaluateEscrowPriceLimit);
    }
  });

  // 3. Tenders Filter Tabs
  renderTenders("All");
  const tenderButtons = document.querySelectorAll(".tender-cat-btn");
  tenderButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tenderButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTenders(btn.dataset.sector || "All");
    });
  });

  // 4. Escrow Camera Photo Capture Preview
  const photoInput = document.getElementById("escrowDeliveryPhoto");
  const photoWrap = document.getElementById("photoPreviewWrap");
  const photoImg = document.getElementById("escrowPhotoPreview");
  if (photoInput && photoWrap && photoImg) {
    photoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        photoImg.src = ev.target.result;
        photoWrap.classList.remove("hidden");
      };
      reader.readAsDataURL(file);
    });
  }

  // 5. Persistent Escrow Collect & Verify-to-Release Workflow
  const escrowLogList = document.getElementById("escrowLogList");
  let savedEscrowLogs = loadSavedList(STORAGE_KEYS.escrowLogs);

  function renderEscrowLogs() {
    if (!escrowLogList) return;
    if (!savedEscrowLogs.length) {
      escrowLogList.innerHTML = "<li>No escrow transactions logged yet.</li>";
      return;
    }
    escrowLogList.innerHTML = savedEscrowLogs.map(entry => `<li>${entry}</li>`).join("");
  }

  function addEscrowLog(msg) {
    const line = `[${new Date().toLocaleDateString("en-GH")} ${new Date().toLocaleTimeString("en-GH")}] ${msg}`;
    savedEscrowLogs.unshift(line);
    saveList(STORAGE_KEYS.escrowLogs, savedEscrowLogs);
    renderEscrowLogs();
  }

  renderEscrowLogs();
  attachClearButton(escrowLogList, "Clear Demo Logs", () => {
    savedEscrowLogs = [];
    saveList(STORAGE_KEYS.escrowLogs, savedEscrowLogs);
    renderEscrowLogs();
  });

  const collectBtn = document.getElementById("collectEscrowBtn");
  if (collectBtn) {
    collectBtn.addEventListener("click", () => {
      const retailer = document.getElementById("retailerName")?.value.trim();
      const phone = document.getElementById("retailerPhone")?.value.trim();
      const address = document.getElementById("retailerAddress")?.value.trim();
      const amount = Number(document.getElementById("escrowAmountGhs")?.value || 0);
      const channel = document.getElementById("escrowChannel")?.value || "MTN MoMo";

      if (!retailer || !phone || !address || amount <= 0) {
        alert("Please fill in Retailer Name, Contact, Physical Address, and Total GHS Amount.");
        return;
      }

      const ref = "BG-" + Math.floor(100000 + Math.random() * 900000);
      addEscrowLog(`ESCROW HELD (${ref}): GHS ${amount.toLocaleString()} via ${channel} for ${retailer} (${address}, Tel: ${phone}).`);
      alert(
        `Escrow Reference: ${ref}\n\nPurchaser sends GHS ${amount.toLocaleString()} to:\n• MoMo: ${BUILDGH_ESCROW_ACCOUNT.momoNumber} (${BUILDGH_ESCROW_ACCOUNT.momoName})\n• Bank: ${BUILDGH_ESCROW_ACCOUNT.bankName} (${BUILDGH_ESCROW_ACCOUNT.bankAccount})\n\nFunds stay locked until delivery picture is verified.`
      );
    });
  }

  const releaseBtn = document.getElementById("releaseEscrowBtn");
  if (releaseBtn) {
    releaseBtn.addEventListener("click", () => {
      const retailer = document.getElementById("retailerName")?.value.trim();
      const phone = document.getElementById("retailerPhone")?.value.trim();
      const payoutAcc = document.getElementById("retailerPayoutAccount")?.value.trim();
      const channel = document.getElementById("escrowChannel")?.value || "MTN MoMo";
      const amount = Number(document.getElementById("escrowAmountGhs")?.value || 0);
      const photoFile = document.getElementById("escrowDeliveryPhoto")?.files?.[0];

      if (!photoFile) {
        alert("Camera / Picture Required: Capture or select a delivery photo before releasing funds to the retailer.");
        return;
      }
      if (!retailer || !payoutAcc || amount <= 0) {
        alert("Please confirm Retailer Name, Payout MoMo/Bank Account, and Amount.");
        return;
      }

      addEscrowLog(`VERIFIED & RELEASED: Photo (${photoFile.name}) approved. Disbursing GHS ${amount.toLocaleString()} via ${channel} to ${retailer} (${payoutAcc}).`);

      const waPhone = formatGhanaPhoneForWa(phone);
      if (waPhone) {
        const msg = `Hello ${retailer}, BuildGh Escrow has verified delivery photo proof and released GHS ${amount.toLocaleString()} to your ${channel} account (${payoutAcc}).`;
        window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      }
    });
  }

  // 6. Persistent Site Material Monitoring + Auto WhatsApp Over-Limit Alert
  const siteForm = document.getElementById("siteTrackerForm");
  const auditList = document.getElementById("siteAuditLogList");
  const overLimitBanner = document.getElementById("overLimitBanner");
  const activeProjectBadge = document.getElementById("activeProjectBadge");
  let savedSiteLogs = loadSavedList(STORAGE_KEYS.siteLogs);

  function renderSiteLogs() {
    if (!auditList) return;
    if (!savedSiteLogs.length) {
      auditList.innerHTML = "<li>No material usage entries recorded yet.</li>";
      return;
    }
    auditList.innerHTML = savedSiteLogs.map(item => `<li>${item}</li>`).join("");
  }

  renderSiteLogs();
  attachClearButton(auditList, "Clear Site Logs", () => {
    savedSiteLogs = [];
    saveList(STORAGE_KEYS.siteLogs, savedSiteLogs);
    renderSiteLogs();
    if (overLimitBanner) overLimitBanner.classList.add("hidden");
  });

  if (siteForm) {
    siteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const project = document.getElementById("siteProjectName")?.value.trim() || "Active Site";
      const supervisor = document.getElementById("supervisorName")?.value.trim() || "Site Supervisor";
      const material = document.getElementById("monitorMaterial")?.value || "Material";
      const limitQty = Number(document.getElementById("approvedLimitQty")?.value || 0);
      const usedQty = Number(document.getElementById("actualUsedQty")?.value || 0);

      if (activeProjectBadge) {
        activeProjectBadge.textContent = `Project: ${project}`;
      }

      const isOver = usedQty > limitQty;
      const payload = { project, supervisor, material, limitQty, usedQty };
      const stamp = `${new Date().toLocaleDateString("en-GH")} ${new Date().toLocaleTimeString("en-GH")}`;

      const logHtml = isOver
        ? `<strong style="color: var(--red);">[OVER LIMIT - ${stamp}]</strong> ${material}: Used <strong>${usedQty}</strong> vs Limit <strong>${limitQty}</strong> (${supervisor})`
        : `[OK - ${stamp}] ${material}: Used <strong>${usedQty}</strong> / Limit <strong>${limitQty}</strong> (${supervisor})`;

      savedSiteLogs.unshift(logHtml);
      saveList(STORAGE_KEYS.siteLogs, savedSiteLogs);
      renderSiteLogs();

      if (isOver) {
        latestOverLimitPayload = payload;
        if (overLimitBanner) overLimitBanner.classList.remove("hidden");
        sendMaterialAlertToBoss(payload);
      } else if (overLimitBanner) {
        overLimitBanner.classList.add("hidden");
      }
    });
  }

  const manualBossBtn = document.getElementById("sendBossAlertBtn");
  if (manualBossBtn) {
    manualBossBtn.addEventListener("click", () => {
      sendMaterialAlertToBoss({
        project: document.getElementById("siteProjectName")?.value.trim() || "Active Site",
        supervisor: document.getElementById("supervisorName")?.value.trim() || "Site Supervisor",
        material: document.getElementById("monitorMaterial")?.value || "Material",
        limitQty: Number(document.getElementById("approvedLimitQty")?.value || 50),
        usedQty: Number(document.getElementById("actualUsedQty")?.value || 0)
      });
    });
  }

  const bannerWhatsappBtn = document.getElementById("bannerWhatsappBtn");
  if (bannerWhatsappBtn) {
    bannerWhatsappBtn.addEventListener("click", () => {
      if (latestOverLimitPayload) {
        sendMaterialAlertToBoss(latestOverLimitPayload);
      }
    });
  }
});
