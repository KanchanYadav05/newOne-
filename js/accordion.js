/* ==========================================================================
   ACCORDION.JS
   Drives every .accordion-item / .accordion-header pair on the page
   (currently used by the FAQ section on Home, and ready for faq.html).
   Clicking a header opens its item and closes any other open item.

   This is the exact behavior you provided — kept unchanged, just wired to
   run once the shared components (and therefore the rest of the DOM) are
   ready, so it works no matter which page includes it.
   ========================================================================== */

function initAccordion() {
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const currentItem = this.parentElement;
      const isOpen = currentItem.classList.contains("active");

      document.querySelectorAll(".accordion-item").forEach((item) => {
        item.classList.remove("active");
      });

      if (!isOpen) {
        currentItem.classList.add("active");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initAccordion);
