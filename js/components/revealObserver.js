(function (global) {
  "use strict";

  function initRevealObserver() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (nodes.length === 0) {
      return;
    }

    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.initRevealObserver = initRevealObserver;
})(window);
