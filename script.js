(function () {
  "use strict";

  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const links = document.querySelectorAll(".nav-link");
  const sections = Array.from(links).map(l => document.querySelector(l.getAttribute("href")));

  /* ---- Navbar background on scroll + active link ---- */
  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);

    const probe = window.scrollY + 120;
    let current = sections[0];
    sections.forEach(s => { if (s.offsetTop <= probe) current = s; });
    // Bottom of page: highlight the last section
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current.id));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    navbar.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () => setMenu(!navbar.classList.contains("open")));

  // Close after any in-page link click (nav links, CTA, logo)
  document.querySelectorAll(".navbar a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 760) setMenu(false); });

  /* ---- Contact form validation ---- */
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: v => (v ? "" : "Please enter your name."),
    email: v => (!v ? "Please enter your email." : emailPattern.test(v) ? "" : "Please enter a valid email address."),
    subject: v => (v ? "" : "Please enter a subject."),
    message: v => (!v ? "Please write a message." : v.length < 10 ? "Message should be at least 10 characters." : "")
  };

  function validateField(input) {
    const msg = rules[input.name](input.value.trim());
    const field = input.closest(".field");
    field.classList.toggle("invalid", Boolean(msg));
    field.querySelector(".error").textContent = msg;
    return !msg;
  }

  form.querySelectorAll("input, textarea").forEach(input => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => { if (input.closest(".field").classList.contains("invalid")) validateField(input); });
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    success.hidden = true;
    const results = Array.from(form.querySelectorAll("input, textarea")).map(validateField);
    if (results.every(Boolean)) {
      form.reset();
      success.hidden = false;
    } else {
      form.querySelector(".invalid input, .invalid textarea").focus();
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
