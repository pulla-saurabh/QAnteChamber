// List of the eight problem categories and their simple SVG icons
const categories = [
  {
    title: "Quantum Physics",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="1.75" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(35 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-35 12 12)" />
      </svg>
    `
  },
  {
    title: "Qubit Measurement",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="9" ry="3.2" />
        <line x1="12" y1="12" x2="16.5" y2="6.5" />
        <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      </svg>
    `
  },
  {
    title: "Quantum Chemistry and Drug Discovery",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="6.5" cy="12" r="2.25" />
        <circle cx="15.5" cy="6.5" r="2.25" />
        <circle cx="15.5" cy="17.5" r="2.25" />
        <line x1="8.4" y1="10.8" x2="13.6" y2="7.7" />
        <line x1="8.4" y1="13.2" x2="13.6" y2="16.3" />
      </svg>
    `
  },
  {
    title: "Material Science",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
        <line x1="12" y1="12" x2="12" y2="21" />
        <line x1="12" y1="12" x2="20" y2="7.5" />
        <line x1="12" y1="12" x2="4" y2="7.5" />
      </svg>
    `
  },
  {
    title: "Nuclear Physics",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="10.5" cy="11" r="1.5" />
        <circle cx="13.5" cy="11" r="1.5" />
        <circle cx="12" cy="13.6" r="1.5" />
      </svg>
    `
  },
  {
    title: "Finance",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="4 18 4 4" />
        <polyline points="4 18 20 18" />
        <polyline points="7 14 11 10 14.5 12.5 19 7" />
        <polyline points="15.5 7 19 7 19 10.5" />
      </svg>
    `
  },
  {
    title: "Non-financial Optimization",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="5.5" cy="6.5" r="2" />
        <circle cx="18.5" cy="6.5" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="5.5" cy="17.5" r="2" />
        <circle cx="18.5" cy="17.5" r="2" />
        <line x1="7.2" y1="7.7" x2="10.4" y2="10.7" />
        <line x1="16.8" y1="7.7" x2="13.6" y2="10.7" />
        <line x1="7.2" y1="16.3" x2="10.4" y2="13.3" />
        <line x1="16.8" y1="16.3" x2="13.6" y2="13.3" />
      </svg>
    `
  },
  {
    title: "Cryptography and QKD",
    icon: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
        <circle cx="12" cy="15.5" r="1.25" fill="currentColor" stroke="none" />
      </svg>
    `
  }
];

const grid = document.getElementById("category-grid");

// Create and insert one card button for each category
categories.forEach((category) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "category-card";
  card.setAttribute("aria-pressed", "false");

  card.innerHTML = `
    <span class="card-icon">${category.icon}</span>
    <h2 class="card-title">${category.title}</h2>
  `;

  // Highlight the clicked card to give simple visual feedback
  card.addEventListener("click", () => {
    const isAlreadySelected = card.classList.contains("is-selected");

    document.querySelectorAll(".category-card").forEach((otherCard) => {
      otherCard.classList.remove("is-selected");
      otherCard.setAttribute("aria-pressed", "false");
    });

    if (!isAlreadySelected) {
      card.classList.add("is-selected");
      card.setAttribute("aria-pressed", "true");
    }
  });

  grid.appendChild(card);
});
