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

  const footer = document.querySelector("footer");
  if (footer && !footer.querySelector(".footer-social-icons")) {
    const socials = document.createElement("nav");
    socials.className = "footer-social-icons";
    socials.setAttribute("aria-label", "Esther Ntinyari on social media");
    const profiles = [
      ["Instagram", "https://www.instagram.com/its_nyarii/", '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ig-brand" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".5" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#ig-brand)" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#ig-brand)" stroke-width="2"/><circle cx="17.5" cy="6.8" r="1.2" fill="#d62976"/></svg>'],
      ["TikTok", "https://www.tiktok.com/@esther_miriti04", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3v11.1a4.2 4.2 0 1 1-3.5-4.14v3.1a1.2 1.2 0 1 0 .5 1V3h3c.2 2.3 1.5 3.8 4 4.2v3.1A8 8 0 0 1 15 8.7" fill="#111"/><path d="M14 4v10.1a4.2 4.2 0 0 1-4 4.2" fill="none" stroke="#25F4EE" stroke-width="1.5"/><path d="M16 3.5c.5 2.1 1.8 3.3 3.5 3.7" fill="none" stroke="#FE2C55" stroke-width="1.5"/></svg>'],
      ["Facebook", "https://www.facebook.com/_Esther%C2%A0miriti", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z" fill="#1877F2"/></svg>']
    ];
    profiles.forEach(([name, url, icon]) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", name + " profile");
      link.title = name;
      link.innerHTML = icon;
      socials.append(link);
    });
    footer.append(socials);
    if (!footer.querySelector(".portfolio-network,.site-network")) {
      const network = document.createElement("nav");
      network.className = "portfolio-network";
      network.setAttribute("aria-label", "Esther's websites");
      const heading = document.createElement("span");
      heading.textContent = "Explore Esther's work";
      network.append(heading);
      [["Runway portfolio","https://johnchege00.github.io/esther-ntinyari-runway/"],["Visual diary","https://johnchege00.github.io/Esther-ntinyari-polaroid-/"]].forEach(([label, url]) => {
        const link = document.createElement("a");
        link.href = url;
        link.textContent = label + " ↗";
        network.append(link);
      });
      footer.append(network);
    }
  }

  document.querySelectorAll("footer").forEach((footer) => {
    const networks = Array.from(footer.querySelectorAll(".portfolio-network, .site-network"));
    const network = networks.shift();
    networks.forEach((duplicate) => duplicate.remove());
    if (network) {
      const seen = new Set();
      network.querySelectorAll("a").forEach((link) => {
        const href = link.href;
        if (seen.has(href)) link.remove();
        else seen.add(href);
      });
      const headings = network.querySelectorAll("span");
      headings.forEach((heading, index) => {
        if (index > 0) heading.remove();
      });
    }
  });
  document.querySelectorAll(".portfolio-network, .site-network").forEach((network) => {
    if (!network.closest("footer")) network.remove();
  });


  const portfolioNetworks = Array.from(document.querySelectorAll(".portfolio-network, .site-network"));
  const footerNetwork = portfolioNetworks.find((network) => network.closest(".site-footer, .page-footer, footer"));
  portfolioNetworks.forEach((network) => {
    if (network !== footerNetwork) network.remove();
  });
  if (footerNetwork) {
    const seenPortfolioUrls = new Set();
    footerNetwork.querySelectorAll("a").forEach((link) => {
      const url = link.href.replace(/\/$/, "");
      if (seenPortfolioUrls.has(url)) link.remove();
      else seenPortfolioUrls.add(url);
    });
  }

})();