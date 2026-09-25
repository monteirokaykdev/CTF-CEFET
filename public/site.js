// SEPEX 2026 — shared site behavior

(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  // Mobile menu open/close
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Header shadow once the page scrolls
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 4);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mark the current page's nav link as active
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (link) {
    var target = link.getAttribute("href").split("/").pop();
    if (target === here) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Subtle press feedback on card links (works for dynamic cards too)
  document.addEventListener("mousedown", function (e) {
    var link = e.target.closest(".card a.card-link");
    if (!link) return;
    var card = link.closest(".card");
    if (card) card.style.transform = "translateY(-2px) scale(0.995)";
  });

  document.addEventListener("mouseup", function () {
    document.querySelectorAll(".card[style]").forEach(function (card) {
      card.style.transform = "";
    });
  });
})();
