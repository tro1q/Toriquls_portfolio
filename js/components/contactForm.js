(function (global) {
  "use strict";

  var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function sanitizeSingleLine(value, maxLength) {
    return String(value || "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .trim()
      .slice(0, maxLength);
  }

  function sanitizeMessage(value, maxLength) {
    return String(value || "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .trim()
      .slice(0, maxLength);
  }

  function initContactForm(targetEmail) {
    var form = document.getElementById("contactForm");
    var statusBox = document.getElementById("formStatus");
    var copyBtn = document.getElementById("copyEmailBtn");

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var resetLabel = function () {
          window.setTimeout(function () {
            copyBtn.textContent = "Copy Email";
          }, 2200);
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard
            .writeText(targetEmail)
            .then(function () {
              copyBtn.textContent = "Copied!";
              resetLabel();
            })
            .catch(function () {
              copyBtn.textContent = targetEmail;
              resetLabel();
            });
        } else {
          copyBtn.textContent = targetEmail;
          resetLabel();
        }
      });
    }

    if (!form) {
      return;
    }

    var fields = {
      name: document.getElementById("contactName"),
      email: document.getElementById("contactEmail"),
      subject: document.getElementById("contactSubject"),
      message: document.getElementById("contactMessage")
    };

    var errors = {
      name: document.getElementById("contactNameError"),
      email: document.getElementById("contactEmailError"),
      subject: document.getElementById("contactSubjectError"),
      message: document.getElementById("contactMessageError")
    };

    function setFieldError(key, message) {
      if (fields[key]) {
        fields[key].setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (errors[key]) {
        errors[key].textContent = message || "";
      }
    }

    function showStatus(type, message) {
      if (!statusBox) {
        return;
      }
      statusBox.hidden = false;
      statusBox.className = "form-status form-status--" + type;
      statusBox.textContent = message;
    }

    Object.keys(fields).forEach(function (key) {
      if (!fields[key]) {
        return;
      }
      fields[key].addEventListener("input", function () {
        setFieldError(key, "");
        if (statusBox && !statusBox.hidden) {
          statusBox.hidden = true;
          statusBox.textContent = "";
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = sanitizeSingleLine(fields.name && fields.name.value, 80);
      var email = sanitizeSingleLine(fields.email && fields.email.value, 120);
      var subject = sanitizeSingleLine(fields.subject && fields.subject.value, 120);
      var message = sanitizeMessage(fields.message && fields.message.value, 1500);

      var hasError = false;

      if (name.length < 2) {
        setFieldError("name", "Please enter your name (at least 2 characters).");
        hasError = true;
      } else {
        setFieldError("name", "");
      }

      if (!EMAIL_REGEX.test(email)) {
        setFieldError("email", "Please enter a valid email address.");
        hasError = true;
      } else {
        setFieldError("email", "");
      }

      if (subject.length < 3) {
        setFieldError("subject", "Please enter a short subject (at least 3 characters).");
        hasError = true;
      } else {
        setFieldError("subject", "");
      }

      if (message.length < 10) {
        setFieldError("message", "Please write a message of at least 10 characters.");
        hasError = true;
      } else {
        setFieldError("message", "");
      }

      if (hasError) {
        showStatus("error", "Please review the highlighted fields before continuing.");
        return;
      }

      var formattedBody =
        "Hello Toriqul,\n\n" +
        message +
        "\n\n---\nSender Name: " +
        name +
        "\nSender Email: " +
        email;

      var mailtoHref =
        "mailto:" +
        encodeURIComponent(targetEmail) +
        "?subject=" +
        encodeURIComponent("[Portfolio Inquiry] " + subject) +
        "&body=" +
        encodeURIComponent(formattedBody);

      showStatus(
        "success",
        "Opening your default email application with this pre-filled draft to " +
          targetEmail +
          ". If it does not open automatically, email " +
          targetEmail +
          " directly."
      );

      window.location.href = mailtoHref;
    });
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.initContactForm = initContactForm;
})(window);
