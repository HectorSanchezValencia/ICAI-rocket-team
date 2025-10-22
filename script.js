document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("js-enabled");

    const navToggle = document.querySelector(".nav-toggle");
    const mainNav = document.querySelector(".main-nav");
    const yearSpan = document.getElementById("year");

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    if (navToggle && mainNav) {
        navToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
        });

        mainNav.addEventListener("click", (event) => {
            if (event.target.matches("a")) {
                mainNav.classList.remove("open");
            }
        });
    }

    const accordionTriggers = document.querySelectorAll(".accordion-trigger");

    const openPanel = (trigger, panel, item) => {
        panel.hidden = false;
        trigger.setAttribute("aria-expanded", "true");
        item.classList.add("is-open");
        panel.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
    };

    const closePanel = (trigger, panel, item) => {
        trigger.setAttribute("aria-expanded", "false");
        item.classList.remove("is-open");
        const currentHeight = panel.scrollHeight;
        panel.style.maxHeight = `${currentHeight}px`;
        requestAnimationFrame(() => {
            panel.classList.remove("open");
            panel.style.maxHeight = "0px";
        });
    };

    accordionTriggers.forEach((trigger) => {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        const item = trigger.closest(".accordion-item");

        if (!panel || !item) {
            return;
        }

        panel.hidden = true;
        panel.style.maxHeight = "0px";

        trigger.addEventListener("click", () => {
            const isExpanded = trigger.getAttribute("aria-expanded") === "true";
            if (isExpanded) {
                closePanel(trigger, panel, item);
            } else {
                openPanel(trigger, panel, item);
            }
        });

        panel.addEventListener("transitionend", (event) => {
            if (event.propertyName !== "max-height") {
                return;
            }
            if (trigger.getAttribute("aria-expanded") === "false") {
                panel.hidden = true;
                panel.style.maxHeight = "0px";
            }
        });
    });

    window.addEventListener("resize", () => {
        accordionTriggers.forEach((trigger) => {
            if (trigger.getAttribute("aria-expanded") === "true") {
                const panel = document.getElementById(trigger.getAttribute("aria-controls"));
                if (panel) {
                    panel.style.maxHeight = panel.scrollHeight + "px";
                }
            }
        });
    });

    const elements = document.querySelectorAll("[data-animate]");
    if ("IntersectionObserver" in window && elements.length > 0) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        elements.forEach((el) => observer.observe(el));
    } else {
        elements.forEach((el) => el.classList.add("visible"));
    }
});
