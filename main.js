(function () {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const toggleLabel = document.querySelector(".nav-toggle__label");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (toggleLabel) toggleLabel.textContent = open ? "Закрити" : "Меню";
  }

  function closeMenu(restoreFocus) {
    const wasOpen = nav && nav.classList.contains("is-open");
    setMenu(false);
    if (wasOpen && restoreFocus && toggle) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      setMenu(!open);
      if (!open) {
        const first = nav.querySelector("a");
        if (first) first.focus();
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu(true);
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (header && header.contains(event.target)) return;
      closeMenu(false);
    });

    const desktopNav = window.matchMedia("(min-width: 961px)");
    desktopNav.addEventListener("change", function (event) {
      if (event.matches) closeMenu(false);
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const spyTargets = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (spyTargets.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    spyTargets.forEach(function (section) {
      spy.observe(section);
    });
  }

  document.querySelectorAll("[data-direction]").forEach(function (link) {
    link.addEventListener("click", function () {
      const select = document.getElementById("direction");
      if (!select) return;
      select.value = link.getAttribute("data-direction") || "";
      select.dispatchEvent(new Event("change"));
    });
  });

  const faqButtons = Array.from(document.querySelectorAll(".faq-btn"));

  function setFaq(button, open) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const item = button.closest(".faq-item");
    button.setAttribute("aria-expanded", open ? "true" : "false");
    if (item) item.classList.toggle("is-open", open);
    if (panel) panel.setAttribute("aria-hidden", open ? "false" : "true");
  }

  faqButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      const open = button.getAttribute("aria-expanded") === "true";
      faqButtons.forEach(function (other) {
        setFaq(other, false);
      });
      if (!open) setFaq(button, true);
    });

    button.addEventListener("keydown", function (event) {
      let next = null;
      if (event.key === "ArrowDown") next = faqButtons[(index + 1) % faqButtons.length];
      if (event.key === "ArrowUp") next = faqButtons[(index - 1 + faqButtons.length) % faqButtons.length];
      if (event.key === "Home") next = faqButtons[0];
      if (event.key === "End") next = faqButtons[faqButtons.length - 1];
      if (!next) return;
      event.preventDefault();
      next.focus();
    });
  });

  const form = document.getElementById("request-form");
  const status = document.getElementById("form-status");

  function fieldError(input, message) {
    const field = input.closest(".field");
    const error = document.getElementById(input.getAttribute("aria-describedby"));
    const invalid = Boolean(message);
    input.setAttribute("aria-invalid", invalid ? "true" : "false");
    if (field) field.classList.toggle("is-invalid", invalid);
    if (error) {
      error.textContent = message || "";
      error.hidden = !invalid;
    }
    return !invalid;
  }

  function validate(input) {
    const value = input.value.trim();
    if (input.id === "guest-name") {
      return fieldError(input, value.length >= 2 ? "" : "Вкажіть ім’я");
    }
    if (input.id === "guest-phone") {
      const digits = value.replace(/\D/g, "");
      return fieldError(input, digits.length >= 10 ? "" : "Вкажіть телефон — щонайменше 10 цифр");
    }
    if (input.id === "direction") {
      return fieldError(input, value ? "" : "Оберіть напрям");
    }
    if (input.id === "call-time") {
      return fieldError(input, value ? "" : "Оберіть зручний час для дзвінка");
    }
    return true;
  }

  if (form) {
    const inputs = Array.from(form.querySelectorAll("input, select"));
    inputs.forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validate(input);
        if (status) status.textContent = "";
      });
      input.addEventListener("change", function () {
        if (input.getAttribute("aria-invalid") === "true") validate(input);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const ok = inputs.map(validate).every(Boolean);
      if (!ok) {
        const first = inputs.find(function (input) {
          return input.getAttribute("aria-invalid") === "true";
        });
        if (first) first.focus();
        if (status) status.textContent = "";
        return;
      }
      form.reset();
      inputs.forEach(function (input) {
        fieldError(input, "");
      });
      if (status) {
        status.textContent = "Це демонстраційна форма. Запит не було надіслано до клініки.";
      }
    });
  }

  const routeBtn = document.getElementById("route-btn");
  const routeNote = document.getElementById("route-note");
  if (routeBtn && routeNote) {
    routeBtn.addEventListener("click", function () {
      routeNote.hidden = false;
      routeBtn.setAttribute("aria-expanded", "true");
    });
  }

  const blocks = Array.from(document.querySelectorAll("[data-reveal]"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    blocks.forEach(function (block) {
      block.classList.add("is-in");
    });
  } else {
    blocks.forEach(function (block) {
      block.querySelectorAll("[data-reveal-item]").forEach(function (item, index) {
        item.style.transitionDelay = Math.min(index, 5) * 90 + "ms";
      });
    });
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    blocks.forEach(function (block) {
      observer.observe(block);
    });
  }
})();
