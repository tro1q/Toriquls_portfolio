(function (global) {
  "use strict";

  var STORAGE_KEY = "toriqul_portfolio_theme";

  function readSavedTheme() {
    try {
      var val = window.localStorage.getItem(STORAGE_KEY);
      return val === "light" || val === "dark" ? val : null;
    } catch (err) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      // Ignore storage failures in restricted browsing modes
    }
  }

  function initThemeManager() {
    var root = document.documentElement;
    var toggleBtn = document.getElementById("themeToggle");
    if (!toggleBtn) {
      return;
    }

    function syncButtonState(currentTheme) {
      var isDark = currentTheme === "dark";
      toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
      toggleBtn.setAttribute(
        "title",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    var activeTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncButtonState(activeTheme);

    toggleBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      saveTheme(next);
      syncButtonState(next);
    });

    if (window.matchMedia) {
      var media = window.matchMedia("(prefers-color-scheme: dark)");
      var onMediaChange = function (event) {
        if (!readSavedTheme()) {
          var next = event.matches ? "dark" : "light";
          root.setAttribute("data-theme", next);
          syncButtonState(next);
        }
      };
      if (typeof media.addEventListener === "function") {
        media.addEventListener("change", onMediaChange);
      }
    }
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.initThemeManager = initThemeManager;
})(window);
