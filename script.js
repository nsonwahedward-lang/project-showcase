const REGIONAL_RATES = {
  "Greater Accra": { cement: 108.00, steel: 11450, chippings: 4200, blocks: 11.50, boards: 85.00 },
  "Ashanti":       { cement: 112.00, steel: 11650, chippings: 3950, blocks: 11.00, boards: 80.00 },
  "Central":       { cement: 110.00, steel: 11550, chippings: 4100, blocks: 11.20, boards: 82.00 },
  "Western":       { cement: 111.50, steel: 11600, chippings: 4150, blocks: 11.40, boards: 78.00 },
  "Eastern":       { cement: 110.50, steel: 11500, chippings: 4000, blocks: 11.00, boards: 80.00 },
  "Volta":         { cement: 114.00, steel: 11800, chippings: 4300, blocks: 11.80, boards: 84.00 },
  "Northern":      { cement: 124.00, steel: 12400, chippings: 4850, blocks: 13.00, boards: 95.00 },
  "Upper East":    { cement: 128.00, steel: 12750, chippings: 5100, blocks: 13.50, boards: 98.00 },
  "Upper West":    { cement: 130.00, steel: 12900, chippings: 5250, blocks: 13.80, boards: 100.00 },
  "Bono":          { cement: 116.00, steel: 11900, chippings: 4250, blocks: 11.60, boards: 82.00 }
};

const INDEX_BENCHMARKS = {
  cement: { max: 140 },
  steel: { max: 14000 },
  chippings: { max: 6000 },
  blocks: { max: 16 },
  boards: { max: 120 }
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
  escrowLogs: "buildgh_escrow_logs_v1",
  siteLogs: "buildgh_site_logs_v1"
};

let latestOverLimitPayload = null;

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

// Update Vertical Bar Graph at Top of Page
function updateTopIndexBars(regionName, rates) {
  const badge = document.getElementById("indexRegionBadge");
  if (badge) {
    badge.textContent = `10-REGION GHANA INDEX (${regionName.toUpperCase()})`;
  }

  const cols = document.querySelectorAll(".bar-plot-area .bar-col");
  if (!cols.length || !rates) return;

  const items = [
    { val: rates.cement, text: `GHS ${rates.cement.toFixed(0)}`, max: INDEX_BENCHMARKS.cement.max },
    { val: rates.steel, text: `GHS ${rates.steel.toLocaleString()}`, max: INDEX_BENCHMARKS.steel.max },
    { val: rates.chippings, text: `GHS ${rates.chippings.toLocaleString()}`, max: INDEX_BENCHMARKS.chippings.max },
    { val: rates.blocks, text: `GHS ${rates.blocks.toFixed(2)}`, max: INDEX_BENCHMARKS.blocks.max },
    { val: rates.boards, text: `GHS ${rates.boards.toFixed(0)}`, max: INDEX_BENCHMARKS.boards.max }
  ];

  cols.forEach((col, index) => {
    const item = items[index];
    if (!item) return;
    const valEl = col.querySelector(".bar-val");
    const stickEl = col.querySelector(".bar-stick");
    if (valEl) valEl.textContent = item.text;
    if (stickEl) {
      const pct = Math.max(15, Math.min(94, Math.round((item.val / item.max) * 100)));
      stickEl.style.setProperty("--h", `${pct}%`);
    }
  });
}

// Render 10-Region Price Table
function renderRegionPrices(regionName) {
  const rates = REGIONAL_RATES[regionName] || REGIONAL_RATES["Greater Accra"];
  const heading = document.getElementById("selectedRegionHeading");
  const basketEl = document.getElementById("basketTotalGhs");
  const tbody = document.getElementById("priceTableBody");

  if (heading) heading.textContent = `${regionName} Depot Rates (GHS)`;

  const total = rates.cement + rates.steel + rates.chippings + rates.blocks + rates.boards;
  if (basketEl) basketEl.textContent = `GHS ${total.toLocaleString("en-GH", { minimumFractionDigits: 2 })}`;

  if (tbody) {
    const rows = [
      { name: "42.5R Portland Limestone Cement", unit: "50kg Bag", price: `GHS ${rates.cement.toFixed(2)}`, status: "In Stock" },
      { name: "16mm High-Tensile Reinforcement Steel", unit: "Metric Ton", price: `GHS ${rates.steel.toLocaleString()}`, status: "Verified Depot" },
      { name: "20mm Granite Quarry Chippings", unit: "20-Tonne Trip", price: `GHS ${rates.chippings.toLocaleString()}`, status: "Available" },
      { name: '6" Solid Vibrated Sandcrete Blocks', unit: "Per Block", price: `GHS ${rates.blocks.toFixed(2)}`, status: "In Stock" },
      { name: "Wawa Timber Formwork Boards (1x12x14)", unit: "Per Board", price: `GHS ${rates.boards.toFixed(2)}`, status: "Available" }
    ];

    tbody.innerHTML = rows.map(r => `
      <tr>
        <td><strong>${r.name}</strong></td>
        <td>${r.unit}</td>
        <td><strong>${r.price}</strong></td>
        <td>${r.status}</td>
      </tr>
    `).join("");
  }

  updateTopIndexBars(regionName, rates);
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

  // 2. Tenders Filter Tabs
  renderTenders("All");
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTenders(btn.dataset.sector || "All");
    });
  });

  // 3. 10-Region Price Board & Bar Graph Sync (with saved region memory)
  const regionSelect = document.getElementById("regionSelect");
  const savedRegion = localStorage.getItem(STORAGE_KEYS.region) || "Greater Accra";
  if (regionSelect && REGIONAL_RATES[savedRegion]) {
    regionSelect.value = savedRegion;
  }
  renderRegionPrices(REGIONAL_RATES[savedRegion] ? savedRegion : "Greater Accra");

  if (regionSelect) {
    regionSelect.addEventListener("change", (e) => {
      localStorage.setItem(STORAGE_KEYS.region, e.target.value);
      renderRegionPrices(e.target.value);
    });
  }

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
        alert("Please fill in Retailer Name, Contact, Physical Address, and GHS Amount.");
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
