(function (global) {
  "use strict";

  function renderSkills(skillsData) {
    var container = document.getElementById("skillsGrid");
    if (!container || !Array.isArray(skillsData)) {
      return;
    }

    var dom = global.PortfolioApp.dom;
    dom.clearNode(container);

    skillsData.forEach(function (category) {
      var tags = category.items.map(function (skillName) {
        return dom.createElement("li", { className: "tag", textContent: skillName });
      });

      var card = dom.createElement("article", { className: "card skill-card reveal" }, [
        dom.createElement("div", { className: "skill-card-header" }, [
          dom.createElement("h3", {
            className: "skill-card-title",
            textContent: category.title
          }),
          dom.createElement("span", {
            className: "skill-card-count",
            textContent: String(category.items.length) + " skills"
          })
        ]),
        dom.createElement("p", {
          className: "skill-card-desc",
          textContent: category.description
        }),
        dom.createElement(
          "ul",
          {
            className: "tag-list",
            "aria-label": category.title + " technologies"
          },
          tags
        )
      ]);

      container.appendChild(card);
    });
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.renderSkills = renderSkills;
})(window);
