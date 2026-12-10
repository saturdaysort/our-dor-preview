/* Our Dor theme study v0.4.0
   Light is the default when no preference is stored. The selected theme is
   remembered locally and never sent anywhere. */
(function () {
  const root = document.documentElement;
  let storedTheme = null;

  try {
    storedTheme = window.localStorage.getItem("our-dor-theme");
  } catch (error) {
    storedTheme = null;
  }

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.dataset.theme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : systemTheme;

  function syncToggles() {
    const isDark = root.dataset.theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.textContent = isDark ? "Light mode" : "Dark mode";
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncToggles();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        try {
          window.localStorage.setItem("our-dor-theme", root.dataset.theme);
        } catch (error) {
          /* The theme still works when storage is unavailable. */
        }
        syncToggles();
      });
    });
  });
}());
