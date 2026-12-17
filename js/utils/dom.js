(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function isSafeExternalUrl(url) {
    if (typeof url !== "string" || !url.trim()) {
      return false;
    }
    try {
      var parsed = new URL(url);
      return parsed.protocol === "https:";
    } catch (err) {
      return false;
    }
  }

  function createElement(tag, attrs, children) {
    var node = document.createElement(tag);

    if (attrs && typeof attrs === "object") {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) {
          return;
        }
        if (key === "className") {
          node.className = val;
        } else if (key === "textContent") {
          node.textContent = String(val);
        } else if (key === "dataset" && typeof val === "object") {
          Object.keys(val).forEach(function (dataKey) {
            node.dataset[dataKey] = String(val[dataKey]);
          });
        } else if (val === true) {
          node.setAttribute(key, "");
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }

    if (Array.isArray(children)) {
      children.forEach(function (child) {
        if (child === null || child === undefined) {
          return;
        }
        if (typeof child === "string") {
          node.appendChild(document.createTextNode(child));
        } else {
          node.appendChild(child);
        }
      });
    }

    return node;
  }

  function createExternalIcon() {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var p1 = document.createElementNS(SVG_NS, "path");
    p1.setAttribute("d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6");
    var p2 = document.createElementNS(SVG_NS, "polyline");
    p2.setAttribute("points", "15 3 21 3 21 9");
    var p3 = document.createElementNS(SVG_NS, "line");
    p3.setAttribute("x1", "10");
    p3.setAttribute("y1", "14");
    p3.setAttribute("x2", "21");
    p3.setAttribute("y2", "3");

    svg.appendChild(p1);
    svg.appendChild(p2);
    svg.appendChild(p3);
    return svg;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.dom = {
    createElement: createElement,
    createExternalIcon: createExternalIcon,
    clearNode: clearNode,
    isSafeExternalUrl: isSafeExternalUrl
  };
})(window);
