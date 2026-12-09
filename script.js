const agencyButtons = document.querySelectorAll(".agency-btn");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectsGrid = document.getElementById("projectsGrid");

let activeAgency = "all";
let activeCategory = "all";

function applyFilters() {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const matchesAgency = activeAgency === "all" || card.dataset.agency === activeAgency;
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const isVisible = matchesAgency && matchesCategory;

    card.style.display = isVisible ? "flex" : "none";
    if (isVisible) visibleCount += 1;
  });

  let emptyMessage = document.getElementById("emptyFilterNotice");
  if (visibleCount === 0) {
    if (!emptyMessage && projectsGrid) {
      emptyMessage = document.createElement("p");
      emptyMessage.id = "emptyFilterNotice";
      emptyMessage.className = "empty-notice";
      emptyMessage.textContent = "No tender notices match this agency and section combination.";
      projectsGrid.appendChild(emptyMessage);
    }
  } else if (emptyMessage) {
    emptyMessage.remove();
  }
}

agencyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeAgency = button.dataset.agency;
    agencyButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    applyFilters();
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    applyFilters();
  });
});

const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");
const modalMeta = document.getElementById("modalMeta");
const modalTitle = document.getElementById("modalTitle");
const modalTools = document.getElementById("modalTools");
const modalDescription = document.getElementById("modalDescription");
const modalDeadline = document.getElementById("modalDeadline");

document.querySelectorAll(".details-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".project-card");
    if (!card || !modal) return;

    const refText = card.dataset.ref ? `${card.dataset.ref}` : "";
    const issuerText = card.dataset.issuer ? `${card.dataset.issuer}` : "";
    modalMeta.textContent = [refText, issuerText].filter(Boolean).join(" • ");
    modalTitle.textContent = card.dataset.title || "Tender Notice";
    modalTools.textContent = card.dataset.tools ? `Requirements & Scope: ${card.dataset.tools}` : "";
    modalDescription.textContent = card.dataset.description || "";
    modalDeadline.textContent = card.dataset.deadline ? `Submission Deadline: ${card.dataset.deadline}` : "";
    modal.hidden = false;
  });
});

function hideModal() {
  if (modal) {
    modal.hidden = true;
  }
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", hideModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      hideModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideModal();
  }
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("nameInput");
    const refInput = document.getElementById("refInput");
    const bidderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Bidder";
    const tenderRef = refInput && refInput.value.trim() ? ` for ${refInput.value.trim()}` : "";

    formStatus.textContent = `Thanks, ${bidderName}! Your tender inquiry${tenderRef} has been noted.`;
    contactForm.reset();
  });
}
