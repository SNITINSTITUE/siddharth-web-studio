
/* =========================================================
   SIDDHARTH WEB STUDIO
   Main JavaScript Application
========================================================= */

"use strict";

/* ---------------------------------------------------------
   01. CONFIGURATION
--------------------------------------------------------- */

const CONFIG = {
  studioName: "Siddharth Web Studio",
  location: "Hyderabad, India",

  // Replace this with your verified business email.
  businessEmail: "YOUR_BUSINESS_EMAIL@example.com",

  animationThreshold: 0.15
};


/* ---------------------------------------------------------
   02. DOM ELEMENTS
--------------------------------------------------------- */

const DOM = {
  header: document.querySelector(".header"),
  navigationLinks: document.querySelectorAll(".nav-links a"),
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
  if (!DOM.footerYear) return;

  DOM.footerYear.textContent = new Date().getFullYear();
}


/* ---------------------------------------------------------
   04. SMOOTH SCROLL
--------------------------------------------------------- */

function initializeSmoothScroll() {
  DOM.allAnchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}


/* ---------------------------------------------------------
   05. HEADER SCROLL EFFECT
--------------------------------------------------------- */

function initializeHeaderEffect() {
  if (!DOM.header) return;

  function updateHeader() {
    if (window.scrollY > 30) {
      DOM.header.classList.add("scrolled");
    } else {
      DOM.header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();
}


/* ---------------------------------------------------------
   06. ACTIVE NAVIGATION
--------------------------------------------------------- */

function initializeActiveNavigation() {
  const sections = document.querySelectorAll("main section[id]");

  if (!sections.length || !DOM.navigationLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        DOM.navigationLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${currentId}`;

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

  sections.forEach((section) => observer.observe(section));
}


/* ---------------------------------------------------------
   07. REVEAL ANIMATIONS
--------------------------------------------------------- */

function initializeRevealAnimations() {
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
  `;

  document.head.appendChild(style);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: CONFIG.animationThreshold
    }
  );

  elements.forEach((element, index) => {
    element.classList.add("reveal-element");
    element.style.transitionDelay = `${(index % 4) * 100}ms`;

    observer.observe(element);
  });
}


/* ---------------------------------------------------------
   08. CONTACT FORM VALIDATION
--------------------------------------------------------- */

function validateContactForm(data) {
  const name = data.get("name")?.trim() || "";
  const email = data.get("email")?.trim() || "";
  const project = data.get("project")?.trim() || "";
  const message = data.get("message")?.trim() || "";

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
      message: "Please enter your project type."
    };
  }

  if (message.length < 10) {
    return {
      valid: false,
      message: "Please provide at least 10 characters about your project."
    };
  }

  return {
    valid: true,
    message: "Validation successful."
  };
}


/* ---------------------------------------------------------
   09. CONTACT FORM SUBMISSION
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
      CONFIG.businessEmail === "YOUR_BUSINESS_EMAIL@example.com"
    ) {
      showFormMessage(
        "Form is ready, but the business email must be configured first.",
        true
      );

      return;
    }

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const project = formData.get("project").trim();
    const message = formData.get("message").trim();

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
      "Opening your email application to send the enquiry...",
      false
    );

    window.location.href = mailtoURL;
  });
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
}


/* ---------------------------------------------------------
   11. PORTFOLIO INTERACTIONS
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
   12. PRICING INTERACTIONS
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
   13. ACCESSIBILITY
--------------------------------------------------------- */

function initializeAccessibility() {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });
}


/* ---------------------------------------------------------
   14. PERFORMANCE
--------------------------------------------------------- */

function initializePerformance() {
  if ("loading" in HTMLImageElement.prototype) {
    document.querySelectorAll("img").forEach((image) => {
      image.loading = "lazy";
    });
  }
}


/* ---------------------------------------------------------
   15. APPLICATION INITIALIZATION
--------------------------------------------------------- */

function initializeStudio() {
  updateFooterYear();

  initializeSmoothScroll();

  initializeHeaderEffect();

  initializeActiveNavigation();

  initializeRevealAnimations();

  initializeContactForm();

  initializePortfolio();

  initializePricing();

  initializeAccessibility();

  initializePerformance();

  console.info(
    `${CONFIG.studioName} initialized successfully.`
  );
}


/* ---------------------------------------------------------
   16. START APPLICATION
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
