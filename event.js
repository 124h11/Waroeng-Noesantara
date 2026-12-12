
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(
        ".event-card, .venue-card, .venue-benefits article"
    );

    // Jika browser tidak mendukung IntersectionObserver,
    // tampilkan seluruh elemen tanpa animasi.
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observerInstance.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element, index) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(24px)";
        element.style.transition =
            `opacity 0.6s ease ${index % 4 * 0.1}s, 
             transform 0.6s ease ${index % 4 * 0.1}s`;

        observer.observe(element);
    });

    // Tampilkan elemen ketika masuk ke viewport.
    const style = document.createElement("style");
    style.textContent = `
        .event-card.is-visible,
        .venue-card.is-visible,
        .venue-benefits article.is-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

        @media (prefers-reduced-motion: reduce) {
            .event-card,
            .venue-card,
            .venue-benefits article {
                transition: none !important;
                transform: none !important;
            }
        }
    `;

    document.head.appendChild(style);
});
