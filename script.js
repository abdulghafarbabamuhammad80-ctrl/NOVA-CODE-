// ==========================================
// NOVA CODE — MAIN JAVASCRIPT
// PART 1
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
      );

    });


    // Close menu when a navigation link is clicked

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  // ==========================================
  // SCROLL REVEAL
  // ==========================================

  const revealElements = document.querySelectorAll(
    ".section, .service-card, .pricing-card, .project-card, .about-grid, .contact-box"
  );


  // Check whether the browser supports IntersectionObserver

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );


    revealElements.forEach(element => {

      element.classList.add("reveal");

      observer.observe(element);

    });

  } else {

    // Fallback for older browsers

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // ==========================================
  // CURRENT YEAR
  // ==========================================

  const yearElement = document.querySelector(
    ".footer-bottom span"
  );


  if (yearElement) {

    yearElement.textContent =
      `© ${new Date().getFullYear()} Nova Code`;

  }


  // ==========================================
  // SMOOTH SCROLL
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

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


  // ==========================================
  // HEADER SCROLL EFFECT
  // ==========================================

  const header = document.querySelector(".site-header");

  if (header) {

    const updateHeader = () => {

      if (window.scrollY > 30) {

        header.classList.add("scrolled");

      } else {

        header.classList.remove("scrolled");

      }

    };


    window.addEventListener(
      "scroll",
      updateHeader,
      { passive: true }
    );

    updateHeader();

  }


  // ==========================================
  // REDUCED MOTION SUPPORT
  // ==========================================

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


  if (reducedMotion.matches) {

    document.documentElement.classList.add(
      "reduce-motion"
    );

  }


  // ==========================================
  // NOVA CODE PROJECT REQUEST
  // ==========================================

  const projectForm = document.getElementById("projectForm");

  if (projectForm) {

    const formSuccess =
      document.getElementById("formSuccess");

    const submitButton =
      projectForm.querySelector(".form-submit");


    projectForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const name =
        document.getElementById("clientName").value.trim();

      const service =
        document.getElementById("service").value;

      const budget =
        document.getElementById("budget").value;

      const description =
        document
          .getElementById("projectDescription")
          .value
          .trim();


      // Build the email message

      const message =
        `Hello Nova Code! 👋\n\n` +
        `I'd like to start a project.\n\n` +
        `Name: ${name}\n` +
        `Service: ${service}\n` +
        `Budget: ${budget}\n\n` +
        `Project details:\n${description}\n\n` +
        `Sent from the Nova Code website. 🚀`;


      // Email subject

      const subject = encodeURIComponent(
        `Nova Code Project Request — ${service}`
      );


      // Encode the message for mailto

      const body = encodeURIComponent(message);


      // Create email link

      const emailURL =
        `mailto:novacode.ng@gmail.com?subject=${subject}&body=${body}`;


      // SHOW PROFESSIONAL STATUS MESSAGE

if (formSuccess) {

  formSuccess.classList.add("visible");

  formSuccess.setAttribute(
    "aria-hidden",
    "false"
  );

}


      // Prevent accidental double-clicks

      if (submitButton) {

        submitButton.classList.add("is-loading");

        submitButton.setAttribute(
          "aria-disabled",
          "true"
        );

      }


      // Open the user's email application

      window.location.href = emailURL;


      // Re-enable button after a short delay

      setTimeout(() => {

        if (submitButton) {

          submitButton.classList.remove("is-loading");

          submitButton.removeAttribute(
            "aria-disabled"
          );

        }

      }, 2500);

    });

  }
    // ==========================================
  // END NOVA CODE JAVASCRIPT
  // ==========================================

});