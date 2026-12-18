(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.querySelector(".theme-toggle");
  var savedTheme = null;

  try {
    savedTheme = localStorage.getItem("esther-portfolio-theme");
  } catch (error) {
    savedTheme = null;
  }

  var preferredTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  var initialTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      var nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }
    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#171614" : "#f5f2ec");
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("esther-portfolio-theme", nextTheme);
      } catch (error) {
        return;
      }
    });
  }

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  var year = document.querySelector("#year, [data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  var config = window.SITE_CONFIG;
  if (config) {
    document.querySelectorAll("[data-email]").forEach(function (link) {
      link.href = "mailto:" + config.email;
    });
    document.querySelectorAll("[data-phone]").forEach(function (link) {
      link.href = "tel:" + config.phone;
    });
    document.querySelectorAll("[data-social]").forEach(function (link) {
      var network = link.getAttribute("data-social");
      if (config.social && config.social[network]) link.href = config.social[network];
    });
  }

  var typing = document.querySelector(".typing");
  if (typing) {
    var phrases = ["Fashion Model", "Professional Trainer", "Panelist"];
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      var phraseIndex = 0;
      var characterIndex = phrases[0].length;
      var deleting = true;
      var caret = document.createElement("span");
      caret.className = "typing-caret";
      caret.setAttribute("aria-hidden", "true");
      typing.after(caret);

      function typeNext() {
        var phrase = phrases[phraseIndex];
        if (deleting) {
          characterIndex -= 1;
          typing.textContent = phrase.slice(0, characterIndex);
          if (characterIndex <= 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
          }
          window.setTimeout(typeNext, 55);
        } else {
          phrase = phrases[phraseIndex];
          characterIndex += 1;
          typing.textContent = phrase.slice(0, characterIndex);
          if (characterIndex >= phrase.length) {
            deleting = true;
            window.setTimeout(typeNext, 1500);
          } else {
            window.setTimeout(typeNext, 95);
          }
        }
      }

      window.setTimeout(typeNext, 1500);
    }
  }

  var lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    var image = lightbox.querySelector("img");
    document.querySelectorAll(".gallery-item").forEach(function (item) {
      item.addEventListener("click", function () {
        var source = item.dataset.full || item.querySelector("img").src;
        image.src = source;
        image.alt = item.querySelector("img").alt;
        lightbox.showModal();
      });
    });
    var close = lightbox.querySelector(".lightbox-close");
    if (close) close.addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", function () { image.removeAttribute("src"); });
  }
})();