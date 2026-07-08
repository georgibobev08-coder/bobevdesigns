const filterBar = document.querySelector(".filters");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("p");
const closeLightbox = lightbox.querySelector(".lightbox-close");
const copyButton = document.querySelector("#copyMessage");
const toast = document.querySelector("#toast");

function filterWork(filter, activeButton) {
  filters.forEach((item) => item.classList.remove("active"));
  activeButton.classList.add("active");

  cards.forEach((card) => {
    const isVisible = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !isVisible);
  });
}

filterBar.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;
  filterWork(button.dataset.filter, button);
});

document.querySelectorAll(".preview-button").forEach((button) => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.src;
    lightboxImage.alt = button.dataset.title;
    lightboxTitle.textContent = button.dataset.title;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function hideLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

closeLightbox.addEventListener("click", hideLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) hideLightbox();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideLightbox();
});

copyButton.addEventListener("click", async () => {
  const message =
    "Здрасти, Георги! Видях портфолиото ти @bobev.designs и искам дизайн за постер / cover art.";

  try {
    await navigator.clipboard.writeText(message);
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 1800);
  } catch {
    copyButton.textContent = message;
  }
});
