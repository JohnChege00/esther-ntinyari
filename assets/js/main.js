(function () {
  "use strict";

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
