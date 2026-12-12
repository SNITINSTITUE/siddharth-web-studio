
/* =========================================================
   SIDDHARTH WEB STUDIO
   Premium Main JavaScript Application
========================================================= */

"use strict";

/* ---------------------------------------------------------
   01. CONFIGURATION
--------------------------------------------------------- */

const CONFIG = {
  studioName: "Siddharth Web Studio",
  location: "Hyderabad, India",

  // Replace with your verified business email.
  businessEmail: "YOUR_BUSINESS_EMAIL@example.com",

  animationThreshold: 0.15
};


/* ---------------------------------------------------------
   02. DOM ELEMENTS
--------------------------------------------------------- */

const DOM = {
  header: document.querySelector(".header"),
  navigation: document.querySelector(".nav-links"),
  navigationLinks: document.querySelectorAll(".nav-links a"),
  menuButton: document.querySelector(
    ".menu-toggle, #menu-toggle, [data-menu-toggle]"
  ),
  allAnchorLinks: document.querySelectorAll('a[href^="#"]'),
  serviceCards: document.querySelectorAll(".service-card"),
  portfolioCards: document.querySelectorAll(".portfolio-card"),
  pricingCards: document.querySelectorAll(".pricing-card"),
  contactForm: document.querySelector("#contact-form"),
  formStatus: document.querySelector("#form-status"),
  footerYear: document.querySelector("#year")
};


/* ---------------------------------------------------------
   03. FOOTER YEAR
--------------------------------------------------------- */

function updateFooterYear() {
  if (DOM.footerYear) {
    DOM.footerYear.textContent = new Date().getFullYear();
  }
}


/* ---------------------------------------------------------
   04. SMOOTH SCROLL
--------------------------------------------------------- */

function initializeSmoothScroll() {
  DOM.allAnchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      let target;

      try {
        target = document.querySelector(targetId);
      } catch {
        return;
      }

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

      closeMobileMenu();
    });
  });
}


/* ---------------------------------------------------------
   05. HEADER SCROLL EFFECT
--------------------------------------------------------- */

function initializeHeaderEffect() {
  if (!DOM.header) return;

  const updateHeader = () => {
    DOM.header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  };

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();
}


/* ---------------------------------------------------------
   06. MOBILE NAVIGATION
--------------------------------------------------------- */

function closeMobileMenu() {
  if (!DOM.navigation || !DOM.menuButton) return;

  DOM.navigation.classList.remove("menu-open");

  DOM.menuButton.classList.remove("active");
  DOM.menuButton.setAttribute("aria-expanded", "false");
}

function initializeMobileMenu() {
  if (!DOM.menuButton || !DOM.navigation) return;

  DOM.menuButton.setAttribute("aria-expanded", "false");

  DOM.menuButton.addEventListener("click", () => {
    const isOpen = DOM.navigation.classList.toggle(
      "menu-open"
    );

    DOM.menuButton.classList.toggle("active", isOpen);

    DOM.menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu =
      DOM.navigation.contains(event.target) ||
      DOM.menuButton.contains(event.target);

    if (!clickedInsideMenu) {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
}


/* ---------------------------------------------------------
   07. ACTIVE NAVIGATION
--------------------------------------------------------- */

function initializeActiveNavigation() {
  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if (
    !sections.length ||
    !DOM.navigationLinks.length ||
    !("IntersectionObserver" in window)
  ) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        DOM.navigationLinks.forEach((link) => {
          const active =
            link.getAttribute("href") === `#${currentId}`;

          link.classList.toggle("active", active);

          if (active) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}


/* ---------------------------------------------------------
   08. REVEAL ANIMATIONS
--------------------------------------------------------- */

function initializeRevealAnimations() {
  if (!("IntersectionObserver" in window)) return;

  const elements = [
    ...DOM.serviceCards,
    ...DOM.portfolioCards,
    ...DOM.pricingCards
  ];

  if (!elements.length) return;

  const style = document.createElement("style");

  style.textContent = `
    .reveal-element {
      opacity: 0;
      transform: translateY(25px);
      transition:
        opacity 0.7s ease,
        transform 0.7s ease;
    }

    .reveal-element.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .nav-links a.active {
      color: #d6ae62;
    }

    .header.scrolled {
      box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    }

    .portfolio-card.portfolio-hover {
      transform: translateY(-5px);
    }

    .pricing-card.pricing-focused {
      outline: 1px solid #d6ae62;
    }

    @media (prefers-reduced-motion: reduce) {
      .reveal-element {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");

        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: CONFIG.animationThreshold
    }
  );

  elements.forEach((element, index) => {
    element.classList.add("reveal-element");

    element.style.transitionDelay =
      `${(index % 4) * 100}ms`;

    observer.observe(element);
  });
}


/* ---------------------------------------------------------
   09. CONTACT FORM VALIDATION
--------------------------------------------------------- */

function validateContactForm(data) {
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const project = String(data.get("project") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (name.length < 2) {
    return {
      valid: false,
      message: "Please enter a valid name."
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      valid: false,
      message: "Please enter a valid email address."
    };
  }

  if (project.length < 2) {
    return {
      valid: false,
      message: "Please select your project type."
    };
  }

  if (message.length < 10) {
    return {
      valid: false,
      message: "Please describe your project in at least 10 characters."
    };
  }

  return {
    valid: true,
    message: "Validation successful."
  };
}


/* ---------------------------------------------------------
   10. FORM STATUS MESSAGE
--------------------------------------------------------- */

function showFormMessage(message, isError = false) {
  if (!DOM.formStatus) return;

  DOM.formStatus.textContent = message;

  DOM.formStatus.style.color = isError
    ? "#ff7777"
    : "#d6ae62";

  DOM.formStatus.setAttribute("role", "status");
  DOM.formStatus.setAttribute("aria-live", "polite");
}


/* ---------------------------------------------------------
   11. CONTACT FORM SUBMISSION
--------------------------------------------------------- */

function initializeContactForm() {
  if (!DOM.contactForm) return;

  DOM.contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(DOM.contactForm);
    const validation = validateContactForm(formData);

    if (!validation.valid) {
      showFormMessage(validation.message, true);
      return;
    }

    if (
      !CONFIG.businessEmail ||
      CONFIG.businessEmail === "YOUR_BUSINESS_EMAIL@example.com"
    ) {
      showFormMessage(
        "Business email is not configured yet.",
        true
      );
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const project = String(formData.get("project") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(
      `New Website Enquiry - ${project}`
    );

    const body = encodeURIComponent(
      `Hello ${CONFIG.studioName},\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Project: ${project}\n\n` +
      `Message:\n${message}\n\n` +
      `Sent through the studio website.`
    );

    const mailtoURL =
      `mailto:${CONFIG.businessEmail}` +
      `?subject=${subject}&body=${body}`;

    showFormMessage(
      "Opening your email application...",
      false
    );

    window.location.href = mailtoURL;
  });
}


/* ---------------------------------------------------------
   12. PORTFOLIO INTERACTIONS
--------------------------------------------------------- */

function initializePortfolio() {
  DOM.portfolioCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("portfolio-hover");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("portfolio-hover");
    });
  });
}


/* ---------------------------------------------------------
   13. PRICING INTERACTIONS
--------------------------------------------------------- */

function initializePricing() {
  DOM.pricingCards.forEach((card) => {
    card.setAttribute("tabindex", "0");

    card.addEventListener("focus", () => {
      card.classList.add("pricing-focused");
    });

    card.addEventListener("blur", () => {
      card.classList.remove("pricing-focused");
    });
  });
}


/* ---------------------------------------------------------
   14. FAQ ACCESSIBILITY
--------------------------------------------------------- */

function initializeFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const summary = item.querySelector("summary");

    if (!summary) return;

    summary.setAttribute("aria-controls", "faq-content");
  });
}


/* ---------------------------------------------------------
   15. KEYBOARD ACCESSIBILITY
--------------------------------------------------------- */

function initializeAccessibility() {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();

      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  });
}


/* ---------------------------------------------------------
   16. IMAGE PERFORMANCE
--------------------------------------------------------- */

function initializePerformance() {
  if (!("loading" in HTMLImageElement.prototype)) return;

  document.querySelectorAll("img").forEach((image) => {
    if (!image.hasAttribute("loading")) {
      image.loading = "lazy";
    }
  });
}


/* ---------------------------------------------------------
   17. EXTERNAL LINK SECURITY
--------------------------------------------------------- */

function initializeExternalLinks() {
  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    const relValues = new Set(
      (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean)
    );

    relValues.add("noopener");
    relValues.add("noreferrer");

    link.setAttribute("rel", [...relValues].join(" "));
  });
}


/* ---------------------------------------------------------
   18. APPLICATION INITIALIZATION
--------------------------------------------------------- */

function initializeStudio() {
  updateFooterYear();

  initializeSmoothScroll();

  initializeHeaderEffect();

  initializeMobileMenu();

  initializeActiveNavigation();

  initializeRevealAnimations();

  initializeContactForm();

  initializePortfolio();

  initializePricing();

  initializeFAQ();

  initializeAccessibility();

  initializePerformance();

  initializeExternalLinks();

  console.info(
    `${CONFIG.studioName} initialized successfully.`
  );
}


/* ---------------------------------------------------------
   19. START APPLICATION
--------------------------------------------------------- */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeStudio,
    { once: true }
  );
} else {
  initializeStudio();
}
