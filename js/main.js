(function (global) {
  "use strict";

  function bootstrap() {
    var app = global.PortfolioApp || {};
    var data = global.PortfolioData;

    if (typeof app.initThemeManager === "function") {
      app.initThemeManager();
    }
    if (typeof app.initNavigation === "function") {
      app.initNavigation();
    }
    if (data && typeof app.renderSkills === "function") {
      app.renderSkills(data.skills);
    }
    if (data && typeof app.initProjects === "function") {
      app.initProjects(data);
    }
    if (data && typeof app.initContactForm === "function") {
      app.initContactForm(data.profile.email);
    }
    if (typeof app.initRevealObserver === "function") {
      app.initRevealObserver();
    }

    var yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})(window);
