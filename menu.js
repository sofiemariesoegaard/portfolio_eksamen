const openMenuBtn = document.querySelector(".menu-open");
const closeMenuBtn = document.querySelector(".menu-close");
const mobileMenu = document.querySelector("#mobile-menu");

function toggleMobileMenu(shouldOpen) {
  if (!mobileMenu || !openMenuBtn) return;
  mobileMenu.hidden = !shouldOpen;
  openMenuBtn.setAttribute("aria-expanded", String(shouldOpen));
}

if (openMenuBtn) {
  openMenuBtn.addEventListener("click", () => toggleMobileMenu(true));
}

if (closeMenuBtn) {
  closeMenuBtn.addEventListener("click", () => toggleMobileMenu(false));
}
