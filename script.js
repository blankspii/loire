
/* =====================================
   NOIRÉ — WEBSITE INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // SHOPPING BAG
  let bagCount = Number(localStorage.getItem("noireBagCount")) || 0;

  function updateBag() {
    document.querySelectorAll(".bag-count").forEach(counter => {
      counter.textContent = bagCount;
    });
  }

  updateBag();

  document.querySelectorAll(".add-to-bag").forEach(button => {
    button.addEventListener("click", () => {
      bagCount++;

      localStorage.setItem("noireBagCount", bagCount);

      updateBag();

      const originalText = button.textContent;

      button.textContent = "ADDED ✓";

      setTimeout(() => {
        button.textContent = originalText;
      }, 1200);
    });
  });

  // PRODUCT FILTERS
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll("[data-category]");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {

      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      productCards.forEach(card => {
        const category = card.dataset.category;

        if (selectedFilter === "all" || category === selectedFilter) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });

    });
  });

  // NEWSLETTER FORM
  document.querySelectorAll(".newsletter-form").forEach(form => {

    form.addEventListener("submit", event => {
      event.preventDefault();

      const emailInput = form.querySelector('input[type="email"]');

      if (!emailInput || !emailInput.checkValidity()) {
        emailInput?.reportValidity();
        return;
      }

      const message = form.parentElement.querySelector(".form-message");

      if (message) {
        message.textContent = "Thank you for joining the NOIRÉ list.";
      } else {
        alert("Thank you for joining the NOIRÉ list!");
      }

      form.reset();
    });

  });

  // CONTACT FORM
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      const message = contactForm.querySelector(".form-message");

      if (message) {
        message.textContent =
          "Thank you for reaching out. This is a demo form; no message has been sent.";
      }

      contactForm.reset();
    });
  }

});
