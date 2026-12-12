document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(`
        .page-hero-content,
        .page-hero-image,
        .outlet-intro,
        .outlet-list-heading,
        .outlet-card,
        .outlet-bottom-cta
    `);


    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduceMotion && "IntersectionObserver" in window) {
        revealElements.forEach((element, index) => {
            element.style.opacity = "0";
            element.style.transform = "translateY(30px)";
            element.style.transition =
                `opacity 0.7s ease ${Math.min(index % 4, 3) * 0.1}s,
                 transform 0.7s ease ${Math.min(index % 4, 3) * 0.1}s`;
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    }

    const anchorLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    anchorLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start"
                });
            }
        });
    });

    const outletCards = document.querySelectorAll(".outlet-card");

    outletCards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.style.setProperty("--card-hover", "1");
        });

        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--card-hover", "0");
        });
    });

    console.log("WARNOES Outlets page initialized.");
});
