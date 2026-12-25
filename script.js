const guides = [
  {
    name: "Mei Tanaka",
    city: "Kyoto, Japan",
    interests: ["History & culture", "Art & hidden gems"],
    specialty: "Old Kyoto, new stories",
    price: 48,
    rating: "4.98",
    reviews: 86,
    image: "art/guide-mei.svg",
    alt: "Mei, a local guide in Kyoto",
    bio: "Temple paths, tiny tea houses, and the quieter side of my city."
  },
  {
    name: "Rui Carvalho",
    city: "Lisbon, Portugal",
    interests: ["Food & markets", "History & culture"],
    specialty: "Taste the real Lisbon",
    price: 42,
    rating: "4.96",
    reviews: 112,
    image: "art/guide-rui.svg",
    alt: "Rui, a local guide in Lisbon",
    bio: "Let's follow the smell of warm pastéis and see where the day goes."
  },
  {
    name: "Sofía Reyes",
    city: "Mexico City, Mexico",
    interests: ["Food & markets", "Art & hidden gems"],
    specialty: "Markets & murals",
    price: 45,
    rating: "5.00",
    reviews: 73,
    image: "art/guide-sofia.svg",
    alt: "Sofía, a local guide in Mexico City",
    bio: "Street food, neighborhood art, and the stories behind both."
  },
  {
    name: "Luca Bianchi",
    city: "Florence, Italy",
    interests: ["History & culture", "Art & hidden gems"],
    specialty: "Art beyond the Uffizi",
    price: 55,
    rating: "4.97",
    reviews: 94,
    image: "art/guide-luca.svg",
    alt: "Luca, a local guide in Florence",
    bio: "A painter's eye for the city, from Renaissance corners to today's studios."
  },
  {
    name: "Amara Diallo",
    city: "Marrakech, Morocco",
    interests: ["Food & markets", "History & culture"],
    specialty: "The medina, slowly",
    price: 39,
    rating: "4.99",
    reviews: 68,
    image: "art/guide-amara.svg",
    alt: "Amara, a local guide in Marrakech",
    bio: "A warm welcome, a good mint tea, and the souk beyond the main streets."
  },
  {
    name: "Tomás Silva",
    city: "Lisbon, Portugal",
    interests: ["Outdoors & nature", "Art & hidden gems"],
    specialty: "Lisbon on foot",
    price: 44,
    rating: "4.95",
    reviews: 51,
    image: "art/guide-tomas.svg",
    alt: "Tomás, a local guide in Lisbon",
    bio: "Viewpoints, backstreets, and the small details most people walk past."
  }
];

const guideGrid = document.querySelector("#guide-grid");
const searchForm = document.querySelector("#search-form");
const destinationInput = document.querySelector("#destination");
const interestSelect = document.querySelector("#interest");
const resultsLabel = document.querySelector("#results-label");
const emptyState = document.querySelector("#empty-state");
const filterChips = [...document.querySelectorAll(".filter-chip")];
const bookingDialog = document.querySelector("#booking-dialog");
const bookingForm = document.querySelector("#booking-form");
const bookingContent = document.querySelector("#booking-content");
const bookingSuccess = document.querySelector("#booking-success");
const dialogGuideName = document.querySelector("#dialog-guide-name");

function renderGuides() {
  const destination = destinationInput.value.trim().toLocaleLowerCase();
  const interest = interestSelect.value;
  const matches = guides.filter((guide) => {
    const matchesDestination = !destination || guide.city.toLocaleLowerCase().includes(destination);
    const matchesInterest = !interest || guide.interests.includes(interest);
    return matchesDestination && matchesInterest;
  });

  guideGrid.innerHTML = matches.map((guide) => `
    <article class="guide-card">
      <div class="card-photo-wrap">
        <img class="card-photo" src="${guide.image}" alt="${guide.alt}" loading="lazy" />
        <span class="card-badge">${guide.specialty}</span>
        <span class="card-price">$${guide.price} <span>/ hour</span></span>
      </div>
      <div class="card-content">
        <p class="card-location"><span aria-hidden="true">⌖</span>${guide.city}</p>
        <div class="guide-name-row">
          <h3>${guide.name}</h3>
          <span class="rating"><span aria-hidden="true">★</span>${guide.rating} (${guide.reviews})</span>
        </div>
        <p class="guide-bio">${guide.bio}</p>
        <div class="card-bottom">
          <span class="guide-tag">${guide.interests[0]}</span>
          <button class="hire-button" type="button" data-guide="${guide.name}">Meet ${guide.name.split(" ")[0]} <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>
  `).join("");

  resultsLabel.innerHTML = destination || interest
    ? `${matches.length} local ${matches.length === 1 ? "guide" : "guides"} found <span aria-hidden="true">✳</span>`
    : `A few local favorites <span aria-hidden="true">✳</span>`;
  emptyState.hidden = matches.length > 0;
  guideGrid.hidden = matches.length === 0;
  updateActiveChip(destination);
}

function updateActiveChip(destination) {
  filterChips.forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.destination.toLocaleLowerCase() === destination);
  });
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderGuides();
  document.querySelector("#guides").scrollIntoView({ behavior: "smooth" });
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    destinationInput.value = chip.dataset.destination;
    renderGuides();
  });
});

guideGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-guide]");
  if (!button) return;
  dialogGuideName.textContent = `A note to ${button.dataset.guide} is a lovely place to start.`;
  bookingContent.hidden = false;
  bookingSuccess.hidden = true;
  bookingForm.reset();
  bookingDialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => bookingDialog.close());
document.querySelector(".success-close").addEventListener("click", () => bookingDialog.close());
bookingDialog.addEventListener("click", (event) => {
  if (event.target === bookingDialog) bookingDialog.close();
});
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  bookingContent.hidden = true;
  bookingSuccess.hidden = false;
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  primaryNav.classList.toggle("is-open", !isOpen);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

renderGuides();
