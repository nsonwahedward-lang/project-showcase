const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const matches = selectedCategory === "all" || cardCategory === selectedCategory;
      card.style.display = matches ? "flex" : "none";
    });
  });
});

const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalTools = document.getElementById("modalTools");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".details-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".project-card");
    if (!card || !modal) return;

    modalTitle.textContent = card.dataset.title || "Project Details";
    modalTools.textContent = card.dataset.tools ? `Tools: ${card.dataset.tools}` : "";
    modalDescription.textContent = card.dataset.description || "";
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
    const visitorName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";

    formStatus.textContent = `Thanks, ${visitorName}! Your message has been noted.`;
    contactForm.reset();
  });
}
