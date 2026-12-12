/*
  WARNOES shared components loader.
  Place this file in the same folder as navbar.html, navbar.css,
  footer.html, and footer.css.
*/
document.addEventListener("DOMContentLoaded", async () => {
  const componentBase = "components/";

  async function loadComponent(file, targetSelector) {
    const target = document.querySelector(targetSelector);
    if (!target) return;

    try {
      const response = await fetch(componentBase + file);
      if (!response.ok) {
        throw new Error(`Could not load ${file}: ${response.status}`);
      }
      target.innerHTML = await response.text();
    } catch (error) {
      console.error(error);
    }
  }

  function loadStylesheet(file) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = componentBase + file;
    document.head.appendChild(link);
  }

  loadStylesheet("navbar.css");
  loadStylesheet("footer.css");

  await Promise.all([
    loadComponent("navbar.html", "#navbar-placeholder"),
    loadComponent("footer.html", "#footer-placeholder")
  ]);

  // Set active navigation link based on the current HTML filename.
  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .replace(".html", "") || "index";

  document.querySelectorAll(".navbar-links a[data-page]").forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  // Mobile navigation toggle.
  const toggle = document.querySelector(".navbar-toggle");
  const nav = document.querySelector(".navbar-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }
});
