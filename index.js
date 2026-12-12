document.addEventListener("DOMContentLoaded", function () {
    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // Current year in footer
    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    // Scroll reveal
    const revealSelectors = [
        ".section-heading", ".about-image", ".about-text",
        ".video-header", ".experience-heading", ".experience-card",
        ".outlet-heading", ".outlet-feature", ".outlet-info-card",
        ".events-heading", ".event-feature-image", ".event-feature-content",
        ".collaboration-inner", ".investor-copy", ".investor-visual"
    ];

    const elements = document.querySelectorAll(revealSelectors.join(", "));
    elements.forEach(function (element, index) {
        element.classList.add("home-reveal");
        if (element.classList.contains("experience-card")) {
            element.style.transitionDelay = (index % 3) * 100 + "ms";
        }
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries, observerInstance) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observerInstance.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        elements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        elements.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }

    // Hero image loaded state
    const heroImage = document.querySelector(".hero-image");
    if (heroImage) {
        const markLoaded = function () {
            heroImage.classList.add("image-loaded");
        };
        heroImage.addEventListener("load", markLoaded);
        if (heroImage.complete && heroImage.naturalWidth > 0) markLoaded();
    }

    // Smooth in-page navigation
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
});