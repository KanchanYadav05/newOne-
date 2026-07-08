/* ==========================================================================
   COMPONENT-LOADER.JS
   Loads shared HTML components (header, footer, brands, CTA, newsletter,
   consultation banner) into every page via fetch(), so the markup for
   each of these exists in exactly ONE file: /components/*.html

   Usage in any page:
     <div id="header"></div>
     ...
     <div id="footer"></div>
     <script src="js/component-loader.js"></script>

   The loader finds every element with a [data-component] attribute (or
   the conventional #header / #footer ids below) and replaces it with the
   fetched HTML. After all components are injected it fires a
   "components:loaded" event on document, so other scripts (common.js,
   accordion.js, etc.) know it's safe to wire up listeners on the newly
   inserted markup.
   ========================================================================== */

(function () {
  // Map of container id -> component file. Add new shared components here.
  //
  // NOTE: only header and footer are wired up below. The source design
  // has several partner-logo bars and CTA bars (hero bottom, why-us
  // bottom, testimonials strip, services bottom, process bottom), but
  // each one uses different markup/styling for its section — there is no
  // single reusable "brands" or "cta" block to extract without changing
  // how they look. If you later design ONE consistent brands/CTA/
  // newsletter/consultation block to reuse across pages, drop its markup
  // into components/brands.html, components/cta.html, etc. and add an
  // entry here + a matching <div id="..."></div> in your page — the
  // loader will pick it up automatically.
  const COMPONENT_MAP = {
    header: "components/header.html",
    footer: "components/footer.html",
  };

  async function loadComponent(id, path) {
    const target = document.getElementById(id);
    if (!target) return; // page doesn't use this component, skip silently

    try {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Failed to load ${path}: ${response.status}`);
      }
      const html = await response.text();
      target.innerHTML = html;
    } catch (err) {
      console.error(`[component-loader] Could not load "${id}" from ${path}`, err);
    }
  }

  async function loadAllComponents() {
    const ids = Object.keys(COMPONENT_MAP);
    await Promise.all(ids.map((id) => loadComponent(id, COMPONENT_MAP[id])));
    document.dispatchEvent(new CustomEvent("components:loaded"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAllComponents);
  } else {
    loadAllComponents();
  }
})();
