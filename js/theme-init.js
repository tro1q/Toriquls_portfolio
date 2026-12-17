(function () {
  "use strict";
  var STORAGE_KEY = "toriqul_portfolio_theme";
  var root = document.documentElement;
  root.classList.add("js-ready");

  var theme = "light";
  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      theme = "dark";
    }
  } catch (err) {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      theme = "dark";
    }
  }

  root.setAttribute("data-theme", theme);
})();
