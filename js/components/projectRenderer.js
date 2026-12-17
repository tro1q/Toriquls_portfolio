(function (global) {
  "use strict";

  function createProjectLinkButton(url, label, variant) {
    var dom = global.PortfolioApp.dom;
    if (!dom.isSafeExternalUrl(url)) {
      return null;
    }
    return dom.createElement(
      "a",
      {
        className: "btn btn--sm " + (variant || "btn--secondary"),
        href: url,
        target: "_blank",
        rel: "noopener noreferrer"
      },
      [document.createTextNode(label + " "), dom.createExternalIcon()]
    );
  }

  function buildProjectCard(project, isFeatured, onOpenDetails) {
    var dom = global.PortfolioApp.dom;

    var thumbClass = "project-thumb" + (project.isDiagram ? " project-thumb--diagram" : "");
    var thumb = dom.createElement("div", { className: thumbClass }, [
      dom.createElement("img", {
        src: project.image,
        alt: project.imageAlt,
        loading: "lazy",
        decoding: "async",
        width: "640",
        height: "360"
      })
    ]);

    var bodyChildren = [];
    if (project.categoryLabel || project.context) {
      bodyChildren.push(
        dom.createElement("div", { className: "project-meta-row" }, [
          dom.createElement("span", {
            className: "badge",
            textContent: project.categoryLabel || project.context
          })
        ])
      );
    }

    bodyChildren.push(
      dom.createElement("h3", {
        className: "project-title",
        textContent: project.title
      }),
      dom.createElement("p", {
        className: "project-desc",
        textContent: project.summary
      })
    );

    if (isFeatured && Array.isArray(project.highlights) && project.highlights.length > 0) {
      var previewHighlights = project.highlights.slice(0, 2).map(function (item) {
        return dom.createElement("li", { textContent: item });
      });
      bodyChildren.push(
        dom.createElement("ul", { className: "project-highlights" }, previewHighlights)
      );
    }

    var stackTags = project.stack.map(function (tech) {
      return dom.createElement("li", { className: "tag", textContent: tech });
    });
    bodyChildren.push(
      dom.createElement(
        "ul",
        { className: "tag-list", "aria-label": project.title + " technologies" },
        stackTags
      )
    );

    var actionButtons = [
      dom.createElement("button", {
        type: "button",
        className: "btn btn--sm btn--secondary",
        textContent: "View Details",
        "aria-label": "View details for " + project.title
      })
    ];
    actionButtons[0].addEventListener("click", function () {
      onOpenDetails(project, actionButtons[0]);
    });

    var repoBtn = createProjectLinkButton(project.repoUrl, "GitHub", "btn--ghost");
    if (repoBtn) {
      actionButtons.push(repoBtn);
    }
    var liveBtn = createProjectLinkButton(project.liveUrl, "Live Demo", "btn--primary");
    if (liveBtn) {
      actionButtons.push(liveBtn);
    }

    var footerChildren = [
      dom.createElement("div", { className: "project-actions" }, actionButtons)
    ];

    if (!repoBtn && !liveBtn) {
      footerChildren.push(
        dom.createElement("span", {
          className: "project-availability",
          textContent: project.context
        })
      );
    }

    bodyChildren.push(
      dom.createElement("div", { className: "project-footer" }, footerChildren)
    );

    return dom.createElement(
      "article",
      {
        className: "card card--interactive project-card reveal is-visible"
      },
      [thumb, dom.createElement("div", { className: "project-body" }, bodyChildren)]
    );
  }

  function initProjects(data) {
    var filterBar = document.getElementById("projectFilterBar");
    var featuredGrid = document.getElementById("featuredProjectsGrid");
    var foundationalGrid = document.getElementById("foundationalProjectsGrid");
    var modal = document.getElementById("projectModal");
    var modalCloseBtn = document.getElementById("modalCloseBtn");
    var modalTitle = document.getElementById("modalTitle");
    var modalCategory = document.getElementById("modalCategory");
    var modalMedia = document.getElementById("modalMedia");
    var modalSummary = document.getElementById("modalSummary");
    var modalHighlights = document.getElementById("modalHighlights");
    var modalStack = document.getElementById("modalStack");
    var modalActions = document.getElementById("modalActions");

    if (!featuredGrid || !data) {
      return;
    }

    var dom = global.PortfolioApp.dom;
    var activeFilter = "all";
    var lastTrigger = null;

    function closeModal() {
      if (!modal) {
        return;
      }
      if (typeof modal.close === "function" && modal.open) {
        modal.close();
      } else {
        modal.removeAttribute("open");
      }
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function openModal(project, triggerEl) {
      if (!modal) {
        return;
      }
      lastTrigger = triggerEl || null;

      modalCategory.textContent = project.context || project.categoryLabel || "Project Details";
      modalTitle.textContent = project.title;

      dom.clearNode(modalMedia);
      modalMedia.className = "modal-media" + (project.isDiagram ? " modal-media--diagram" : "");
      modalMedia.appendChild(
        dom.createElement("img", {
          src: project.image,
          alt: project.imageAlt,
          width: "640",
          height: "360"
        })
      );

      modalSummary.textContent = project.summary;

      dom.clearNode(modalHighlights);
      (project.highlights || []).forEach(function (item) {
        modalHighlights.appendChild(dom.createElement("li", { textContent: item }));
      });

      dom.clearNode(modalStack);
      (project.stack || []).forEach(function (tech) {
        modalStack.appendChild(dom.createElement("li", { className: "tag", textContent: tech }));
      });

      dom.clearNode(modalActions);
      var repoBtn = createProjectLinkButton(project.repoUrl, "View Repository", "btn--secondary");
      var liveBtn = createProjectLinkButton(project.liveUrl, "Open Live Demo", "btn--primary");
      if (repoBtn) {
        modalActions.appendChild(repoBtn);
      }
      if (liveBtn) {
        modalActions.appendChild(liveBtn);
      }
      if (!repoBtn && !liveBtn) {
        modalActions.appendChild(
          dom.createElement("p", {
            className: "modal-note",
            textContent:
              "Repository and live deployment links are not publicly listed for this project. Source details are available on request."
          })
        );
      }

      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
      if (modalCloseBtn) {
        modalCloseBtn.focus();
      }
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeModal);
    }

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closeModal();
        }
      });
      modal.addEventListener("cancel", function (event) {
        event.preventDefault();
        closeModal();
      });
    }

    function renderFeatured(filterId) {
      dom.clearNode(featuredGrid);
      var filtered = data.featuredProjects.filter(function (proj) {
        return filterId === "all" || proj.category === filterId;
      });
      filtered.forEach(function (proj) {
        featuredGrid.appendChild(buildProjectCard(proj, true, openModal));
      });
    }

    if (filterBar && Array.isArray(data.projectCategories)) {
      dom.clearNode(filterBar);
      data.projectCategories.forEach(function (cat) {
        var btn = dom.createElement("button", {
          type: "button",
          className: "filter-btn" + (cat.id === activeFilter ? " is-active" : ""),
          textContent: cat.label,
          "aria-pressed": cat.id === activeFilter ? "true" : "false"
        });
        btn.addEventListener("click", function () {
          activeFilter = cat.id;
          Array.prototype.forEach.call(filterBar.children, function (child) {
            child.classList.remove("is-active");
            child.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          renderFeatured(activeFilter);
        });
        filterBar.appendChild(btn);
      });
    }

    renderFeatured(activeFilter);

    if (foundationalGrid && Array.isArray(data.foundationalProjects)) {
      dom.clearNode(foundationalGrid);
      data.foundationalProjects.forEach(function (proj) {
        foundationalGrid.appendChild(buildProjectCard(proj, false, openModal));
      });
    }
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.initProjects = initProjects;
})(window);
