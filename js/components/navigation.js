(function (global) {
  "use strict";

  function initNavigation() {
    var menuBtn = document.getElementById("mobileMenuBtn");
    var nav = document.getElementById("primaryNav");
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('#primaryNav a[href^="#"]')
    );
    var sections = Array.prototype.slice.call(
      document.querySelectorAll("main section[id]")
    );

    function setMenuOpen(isOpen) {
      if (!menuBtn || !nav) {
        return;
      }
      nav.classList.toggle("is-open", isOpen);
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    }

    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var expanded = menuBtn.getAttribute("aria-expanded") === "true";
        setMenuOpen(!expanded);
      });

      document.addEventListener("click", function (event) {
        if (
          nav.classList.contains("is-open") &&
          !nav.contains(event.target) &&
          !menuBtn.contains(event.target)
        ) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
          setMenuOpen(false);
          menuBtn.focus();
        }
      });
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        var target = link.getAttribute("href").slice(1);
        var active = target === sectionId;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      var observer = new IntersectionObserver(
        function (entries) {
          var visible = entries.filter(function (entry) {
            return entry.isIntersecting;
          });
          if (visible.length === 0) {
            return;
          }
          visible.sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });
          setActiveLink(visible[0].target.id);
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: [0.1, 0.35, 0.65]
        }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.initNavigation = initNavigation;
})(window);
