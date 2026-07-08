/* ==========================================================================
   ANIMATION.JS
   Scroll-triggered reveal animations using IntersectionObserver, paired
   with css/animations.css. Any element with a .fade-up / .fade-left /
   .fade-right / .zoom-in class gets an "in-view" class added the first
   time it scrolls into the viewport, which CSS then animates.

   Nothing is opted in by default (no existing element carries these
   classes), so including this script changes nothing about the current
   design — it's simply ready for you to use on new or existing elements
   whenever you want a scroll-reveal effect.
   ========================================================================== */

(function () {
  const ANIMATED_SELECTOR = ".fade-up, .fade-left, .fade-right, .zoom-in";

  function initScrollAnimations() {
    const targets = document.querySelectorAll(ANIMATED_SELECTOR);
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      // Fallback: just show everything if the browser can't observe.
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // Home page content is injected by component-loader for header/footer only;
  // section content itself is already in the static HTML, so DOMContentLoaded
  // is sufficient here.
  document.addEventListener("DOMContentLoaded", initScrollAnimations);
})();
