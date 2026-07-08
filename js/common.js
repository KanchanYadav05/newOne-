/* ==========================================================================
   COMMON.JS
   Global behaviors shared by every page: mobile hamburger navigation,
   smooth-scrolling for in-page anchor links, and active nav-link
   highlighting based on the current URL.

   Runs after "components:loaded" fires (see component-loader.js) so the
   header/footer markup is guaranteed to exist in the DOM before we try
   to attach listeners to it.
   ========================================================================== */

document.addEventListener("components:loaded", function () {
  initMobileNav();
  setActiveNavLink();
  initSmoothScroll();
});

/* --- Mobile hamburger navigation (matches the original inline header script) --- */
function initMobileNav() {
  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("open");
  });

  // Close the mobile drawer automatically after a nav link is tapped
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("open");
    });
  });
}

/* --- Highlights the nav link matching the current page --- */
function setActiveNavLink() {
  const navLinks = document.querySelectorAll(".nav-menu ul li a");
  if (!navLinks.length) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const linkPage = (link.getAttribute("href") || "").split("/").pop();
    link.classList.toggle("active", linkPage === currentPage);
  });
}

/* --- Smooth scroll for same-page anchor links (href="#section") --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length <= 1) return; // ignore bare "#"
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}
