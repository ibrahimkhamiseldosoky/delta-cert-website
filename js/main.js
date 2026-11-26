/* Delta Cert — accessible navigation and page behaviour.
   No loaders, no injected styles, no content hidden behind observers. */

(() => {
    "use strict";

    const body = document.body;
    const header = document.querySelector(".site-header");

    /* ------------------------------------------------------------------
       Sticky header shadow
       ------------------------------------------------------------------ */
    if (header) {
        const updateHeader = () => {
            header.classList.toggle("is-scrolled", window.scrollY > 8);
        };

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    }

    /* ------------------------------------------------------------------
       Desktop standards mega-menu
       ------------------------------------------------------------------ */
    const megaItem = document.querySelector(".nav-item--has-mega");
    const megaButton = megaItem ? megaItem.querySelector(".nav-toggle") : null;
    const megaMenu = megaButton
        ? document.getElementById(megaButton.getAttribute("aria-controls"))
        : null;

    if (megaItem && megaButton && megaMenu) {
        const setMegaState = (open) => {
            megaButton.setAttribute("aria-expanded", String(open));
            megaMenu.setAttribute("aria-hidden", String(!open));
            megaItem.classList.toggle("is-open", open);
        };

        setMegaState(false);

        megaButton.addEventListener("click", () => {
            const isOpen = megaButton.getAttribute("aria-expanded") === "true";
            setMegaState(!isOpen);
        });

        document.addEventListener("click", (event) => {
            if (!megaItem.contains(event.target)) {
                setMegaState(false);
            }
        });

        megaItem.addEventListener("focusout", (event) => {
            if (!megaItem.contains(event.relatedTarget)) {
                setMegaState(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key !== "Escape") return;
            if (megaButton.getAttribute("aria-expanded") !== "true") return;

            setMegaState(false);
            megaButton.focus();
        });
    }

    /* ------------------------------------------------------------------
       Mobile drawer
       ------------------------------------------------------------------ */
    const menuButton = document.querySelector(".menu-button");
    const mobileNav = document.getElementById("mobile-nav");
    const backdrop = document.querySelector(".menu-backdrop");
    const closeButtons = document.querySelectorAll("[data-menu-close]");

    if (!menuButton || !mobileNav || !backdrop) return;

    let lastFocusedElement = null;
    let closeTimer = null;

    const focusableSelector = [
        "a[href]",
        "button:not([disabled])",
        "summary",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        '[tabindex]:not([tabindex="-1"])'
    ].join(",");

    const getFocusable = () =>
        Array.from(mobileNav.querySelectorAll(focusableSelector)).filter(
            (element) => element.offsetParent !== null
        );

    const openMenu = () => {
        if (mobileNav.classList.contains("is-open")) return;

        window.clearTimeout(closeTimer);
        lastFocusedElement = document.activeElement;

        mobileNav.classList.add("is-open");
        mobileNav.setAttribute("aria-hidden", "false");
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close menu");

        backdrop.hidden = false;
        requestAnimationFrame(() => backdrop.classList.add("is-open"));

        body.classList.add("menu-open");

        const focusTarget =
            mobileNav.querySelector(".mobile-nav__close") || getFocusable()[0];
        if (focusTarget) focusTarget.focus({ preventScroll: true });
    };

    const closeMenu = (restoreFocus = true) => {
        if (!mobileNav.classList.contains("is-open")) return;

        mobileNav.classList.remove("is-open");
        mobileNav.setAttribute("aria-hidden", "true");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
        body.classList.remove("menu-open");

        backdrop.classList.remove("is-open");
        closeTimer = window.setTimeout(() => {
            backdrop.hidden = true;
        }, 230);

        if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus({ preventScroll: true });
        }
    };

    menuButton.addEventListener("click", () => {
        if (mobileNav.classList.contains("is-open")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    closeButtons.forEach((button) => {
        button.addEventListener("click", () => closeMenu());
    });

    backdrop.addEventListener("click", () => closeMenu());

    mobileNav.addEventListener("click", (event) => {
        const link = event.target.closest("a");
        if (link && mobileNav.classList.contains("is-open")) {
            closeMenu(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!mobileNav.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeMenu();
            return;
        }

        if (event.key !== "Tab") return;

        const focusable = getFocusable();
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1120) {
            closeMenu(false);
        }
    });

    /* ------------------------------------------------------------------
       In-page anchors — guard against invalid selectors
       ------------------------------------------------------------------ */
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;

            let target = null;
            try {
                target = document.querySelector(href);
            } catch (error) {
                return;
            }

            if (!target) return;

            event.preventDefault();
            const headerHeight = header ? header.offsetHeight : 0;
            const top =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                16;

            window.scrollTo({
                top,
                behavior: reduceMotion.matches ? "auto" : "smooth"
            });

            if (!target.hasAttribute("tabindex")) {
                target.setAttribute("tabindex", "-1");
            }
            target.focus({ preventScroll: true });
        });
    });
})();
