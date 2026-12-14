/* ═══════════════════════════════════════════════
   Griobot marketing site — interactions
   ═══════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── Sticky nav shadow ───────────────────────── */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ─────────────────────────────── */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  if (toggle && links) {
    var closeMenu = function () {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 880) closeMenu();
    });
  }

  /* ── Scroll reveals ──────────────────────────── */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach(function (el) {
      // Anything already above the fold appears immediately.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ── Plan budget matcher ─────────────────────── */
  var budget = document.getElementById("budget");
  var budgetOut = document.getElementById("budgetOut");
  var result = document.getElementById("budgetResult");
  var planCards = Array.prototype.slice.call(document.querySelectorAll(".plan[data-tier]"));

  var TIERS = {
    t1: { name: "Starter", test: function (v) { return v < 300; } },
    t2: { name: "Growth", test: function (v) { return v >= 300 && v < 1000; } },
    t3: { name: "Pro", test: function (v) { return v >= 1000 && v < 5000; } },
    t4: { name: "Elite", test: function (v) { return v >= 5000; } }
  };

  var highlight = function (tier) {
    planCards.forEach(function (card) {
      card.classList.toggle("picked", card.getAttribute("data-tier") === tier);
    });
  };

  if (budget && result) {
    var update = function () {
      var value = Number(budget.value);

      // Slider runs 0–10,000 but Elite is open-ended. Past 5,000 we
      // label the true tier while still showing the slider position.
      budgetOut.textContent = value.toLocaleString("en-US");

      var tier = "t1";
      Object.keys(TIERS).forEach(function (key) {
        if (TIERS[key].test(value)) tier = key;
      });

      var name = TIERS[tier].name;
      result.innerHTML =
        name + " is your match." +
        (value >= 10000 ? " <span>Elite starts at ₱5,000 and opens up from there.</span>" : "");

      highlight(tier);
    };

    budget.addEventListener("input", update);
    update();
  }

  /* ── Plan card hover links to its CTA ────────── */
  planCards.forEach(function (card) {
    var link = card.querySelector("a.btn");
    if (!link) return;
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      link.focus();
    });
  });

  /* ── Footer year ─────────────────────────────── */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ── Subtle pointer parallax on the hero phone ─ */
  var phone = document.querySelector(".hero-visual .phone");
  var visual = document.querySelector(".hero-visual");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (phone && visual && !reduced && window.matchMedia("(pointer: fine)").matches) {
    visual.addEventListener("mousemove", function (e) {
      var box = visual.getBoundingClientRect();
      var x = (e.clientX - box.left) / box.width - 0.5;
      var y = (e.clientY - box.top) / box.height - 0.5;
      phone.style.transform =
        "rotateY(" + (-9 + x * 8) + "deg) rotateX(" + (4 - y * 8) + "deg) rotateZ(1.5deg) translateY(" + -y * 6 + "px)";
    });
    visual.addEventListener("mouseleave", function () {
      phone.style.transform = "";
    });
  }

  /* ── Vercel Web Analytics ─────────────────────
     The stub in index.html queues calls until the insight script loads.
     Custom events show up under Analytics → Events in the dashboard. */
  var track = function (name, data) {
    if (typeof window.va !== "function") return;
    window.va("event", { name: name, data: data });
  };

  var placementOf = function (el) {
    var host = el.closest("section[id]") || el.closest("header") || el.closest("footer");
    if (!host) return "global";
    return host.id || host.tagName.toLowerCase();
  };

  Array.prototype.forEach.call(
    document.querySelectorAll('a[href*="ph-gr.com/register"]'),
    function (link) {
      link.addEventListener("click", function () {
        track("register_click", { placement: placementOf(link) });
      });
    }
  );

  Array.prototype.forEach.call(
    document.querySelectorAll('a[href$=".apk"]'),
    function (link) {
      link.addEventListener("click", function () {
        track("apk_download", { placement: placementOf(link) });
      });
    }
  );

  /* ── FAQ: allow only one open at a time ──────── */
  var faqs = Array.prototype.slice.call(document.querySelectorAll(".faq-list .faq"));
  faqs.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqs.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
