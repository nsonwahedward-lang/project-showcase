// --- 1. Category Filter Logic ---
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button styling
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    // Show or hide cards based on category
    projectCards.forEach((card) => {
      if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// --- 2. Modal Pop-up Logic ---
const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalTech = document.getElementById("modalTech");
const modalDesc = document.getElementById("modalDesc");
const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.dataset.title;
    modalTech.textContent = `Tools & Tech: ${btn.dataset.tech}`;
    modalDesc.textContent = btn.dataset.desc;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);

// Close modal if user clicks outside the box
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});
