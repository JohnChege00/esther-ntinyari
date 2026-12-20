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

  var footer = document.querySelector(".site-footer");
  if (footer && !footer.querySelector(".page-share")) {
    var share = document.createElement("nav");
    share.className = "page-share";
    share.setAttribute("aria-label", "Share this page");
    var shareLabel = document.createElement("span");
    shareLabel.textContent = "Share this page";
    share.append(shareLabel);
    var pageUrl = window.location.href;
    var shareText = encodeURIComponent(document.title + " " + pageUrl);
    [
      ["WhatsApp", "https://wa.me/?text=" + shareText],
      ["Facebook", "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl)],
      ["X", "https://twitter.com/intent/tweet?text=" + encodeURIComponent(document.title) + "&url=" + encodeURIComponent(pageUrl)]
    ].forEach(function (item) {
      var link = document.createElement("a");
      link.href = item[1];
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item[0];
      share.append(link);
    });
    var copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy link";
    copy.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(pageUrl);
        copy.textContent = "Link copied";
      } catch (error) {
        var field = document.createElement("textarea");
        field.value = pageUrl;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.append(field);
        field.select();
        var copied = document.execCommand("copy");
        field.remove();
        copy.textContent = copied ? "Link copied" : "Copy unavailable";
      }
      window.setTimeout(function () { copy.textContent = "Copy link"; }, 2200);
    });
    share.append(copy);
    if (navigator.share) {
      var nativeShare = document.createElement("button");
      nativeShare.type = "button";
      nativeShare.textContent = "Share";
      nativeShare.addEventListener("click", function () {
        navigator.share({ title: document.title, url: pageUrl }).catch(function () {});
      });
      share.append(nativeShare);
    }
    footer.append(share);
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