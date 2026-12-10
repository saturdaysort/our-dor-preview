/* Our Dor responsive navigation v0.4.0
   The menu is collapsed only at phone widths; the same links remain in the
   centered desktop navigation. */
(function () {
  function setupMenu(toggle) {
    const nav = document.getElementById(toggle.getAttribute("aria-controls"));
    if (!nav) return;

    function closeMenu() {
      nav.dataset.open = "false";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.textContent = "Menu";
    }

    toggle.addEventListener("click", function () {
      const willOpen = toggle.getAttribute("aria-expanded") !== "true";
      nav.dataset.open = String(willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      toggle.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
      toggle.textContent = willOpen ? "Close" : "Menu";
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".od-topbar")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-nav-toggle]").forEach(setupMenu);
  });
}());
