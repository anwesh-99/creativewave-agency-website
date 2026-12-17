/* CreativeWave interactions — vanilla JavaScript + jQuery */
(function () {
  "use strict";

  const $body = document.body;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  // Theme preference persists between visits on this browser.
  const savedTheme = localStorage.getItem("creativewave-theme");
  if (savedTheme) $body.dataset.theme = savedTheme;
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const nextTheme = $body.dataset.theme === "dark" ? "light" : "dark";
      if (nextTheme === "light") delete $body.dataset.theme;
      else $body.dataset.theme = nextTheme;
      localStorage.setItem("creativewave-theme", nextTheme);
    });
  }

  // Mobile navigation: button state is exposed for accessibility.
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll(".current-year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Count-up stats only when their section enters the viewport.
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target, target = Number(el.dataset.count);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 35));
        const timer = setInterval(() => {
          current = Math.min(target, current + step);
          el.textContent = current;
          if (current >= target) clearInterval(timer);
        }, 35);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(counter => observer.observe(counter));
  }

  // Portfolio filtering uses data-category values on each project card.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".portfolio-card");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  }));

  // Pricing toggle updates the displayed amounts and billing labels.
  const billingToggle = document.getElementById("billingToggle");
  if (billingToggle) {
    billingToggle.addEventListener("click", () => {
      const monthly = billingToggle.getAttribute("aria-pressed") !== "true";
      billingToggle.setAttribute("aria-pressed", String(monthly));
      document.querySelectorAll(".price-card .price strong").forEach(price => {
        price.textContent = Number(monthly ? price.dataset.monthly : price.dataset.once).toLocaleString("en-IN");
      });
      document.querySelectorAll(".price-period").forEach(label => {
        label.textContent = monthly ? "/ month" : "/ project";
      });
    });
  }

  // Project estimator: base package + page adjustments + selected extras.
  const pageSlider = document.getElementById("pageCount");
  if (pageSlider) {
    const pageOutput = document.getElementById("pageOutput");
    const currency = amount => "₹" + Math.round(amount).toLocaleString("en-IN");
    const updateEstimate = () => {
      const selected = document.querySelector('input[name="projectType"]:checked');
      const base = Number(selected.value);
      const pages = Number(pageSlider.value);
      const pageAdjustment = Math.max(0, pages - 3) * 1250;
      const extras = [...document.querySelectorAll(".extra-option:checked")]
        .reduce((sum, input) => sum + Number(input.value), 0);
      const total = base + pageAdjustment + extras;
      pageOutput.textContent = pages + (pages === 1 ? " page" : " pages");
      document.getElementById("baseValue").textContent = currency(base);
      document.getElementById("pageValue").textContent = currency(pageAdjustment);
      document.getElementById("extrasValue").textContent = currency(extras);
      document.getElementById("estimateValue").textContent = currency(total);
    };
    document.querySelectorAll('input[name="projectType"], .extra-option').forEach(input => input.addEventListener("change", updateEstimate));
    pageSlider.addEventListener("input", updateEstimate);
    document.querySelectorAll(".choice-card").forEach(card => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".choice-card").forEach(item => item.classList.remove("selected"));
        card.classList.add("selected");
        card.querySelector("input").checked = true;
        updateEstimate();
      });
    });
    updateEstimate();
  }

  // jQuery enhancement: FAQ-style interaction can be reused for future content.
  // Contact form validation is deliberately client-side only (no server request).
  if (window.jQuery) {
    const $form = $("#contactForm");
    if ($form.length) {
      const validators = {
        name: value => value.trim().length >= 2 ? "" : "Please enter at least 2 characters.",
        email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter a valid email address.",
        service: value => value ? "" : "Please choose a service.",
        budget: value => value ? "" : "Please choose a budget range.",
        message: value => value.trim().length >= 15 ? "" : "Please add at least 15 characters."
      };
      $form.on("submit", function (event) {
        event.preventDefault();
        let valid = true;
        const formData = Object.fromEntries(new FormData(this).entries());
        Object.entries(validators).forEach(([field, validate]) => {
          const input = this.elements[field];
          const error = validate(formData[field] || "");
          $(input).toggleClass("invalid", Boolean(error));
          $(input).siblings(".field-error").text(error);
          if (error) valid = false;
        });
        const $feedback = $(".form-feedback");
        if (!valid) {
          $feedback.removeClass("success").addClass("error").text("Please review the highlighted fields.");
          return;
        }
        $feedback.removeClass("error").addClass("success").text("Looks good! This demo form does not send or store your enquiry.");
        this.reset();
        $(this).find(".invalid").removeClass("invalid");
        $(this).find(".field-error").text("");
      });
      $form.on("input change", "input, select, textarea", function () {
        $(this).removeClass("invalid").siblings(".field-error").text("");
      });
    }
  }
})();