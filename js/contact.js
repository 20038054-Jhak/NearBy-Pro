/* ==========================================================================
   NearbyPro: contact.js (contact.html only)
   --------------------------------------------------------------------------
   Service request form: validation and confirmation.
   NOTHING IS SENT OR STORED. No fetch, no cookies, no localStorage.

   • Turns off native bubbles (novalidate); HTML5 attributes stay as the
     no-JS fallback and as documentation of each rule
   • Validates each field on blur, and live while a shown error is fixed
   • Inline errors: icon + text, aria-invalid, aria-describedby
   • On submit: preventDefault, "Please fix N errors" in an aria-live
     region, focus moves to the first invalid field
   • On success: styled confirmation panel with a summary, focus moves to it
   • Live character counter on the job description (minimum 20)
   • Preferred date cannot be in the past (min = today)
   • ?category=Plumbing in the URL pre-selects the service category
   ========================================================================== */
(function () {
    "use strict";

    var form = document.getElementById("np-request-form");
    if (!form) {
        return;
    }

    var SVG_NS = "http://www.w3.org/2000/svg";
    var MIN_DESC = 20;
    var MAX_DESC = 500;

    var status = document.getElementById("form-status");
    var confirmPanel = document.getElementById("np-confirm");
    var summary = document.getElementById("np-summary");
    var newBtn = document.getElementById("np-new-request");
    var desc = document.getElementById("description");
    var counter = document.getElementById("description-count");
    var dateInput = document.getElementById("date");
    var radios = Array.prototype.slice.call(form.querySelectorAll("input[name='urgency']"));

    var submitted = false; // after the first submit, every blur re-validates

    form.noValidate = true;

    /* ---------------------------------------------------------------
       Helpers
       --------------------------------------------------------------- */

    // Today's date as YYYY-MM-DD in the visitor's own time zone
    function todayISO() {
        var d = new Date();
        var m = String(d.getMonth() + 1).padStart(2, "0");
        var day = String(d.getDate()).padStart(2, "0");
        return d.getFullYear() + "-" + m + "-" + day;
    }

    function value(id) {
        return document.getElementById(id).value.trim();
    }

    function checkedUrgency() {
        for (var i = 0; i < radios.length; i++) {
            if (radios[i].checked) {
                return radios[i].value;
            }
        }
        return "";
    }

    /* ---------------------------------------------------------------
       Rules: each returns an error message, or "" when valid
       --------------------------------------------------------------- */
    var rules = {
        fullname: function () {
            var v = value("fullname");
            if (!v) { return "Please enter your full name."; }
            if (v.length < 2) { return "Your name needs at least 2 characters."; }
            return "";
        },
        email: function () {
            var v = value("email");
            if (!v) { return "Please enter your email address."; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { return "Enter an email like name@example.com."; }
            return "";
        },
        phone: function () {
            var v = value("phone");
            var digits = v.replace(/\D/g, "").length;
            if (!v) { return "Please enter a phone number."; }
            if (!/^[0-9+()\-\s]+$/.test(v)) { return "Use only digits, spaces, +, ( ) and -."; }
            if (digits < 8 || v.length > 20) { return "Enter a phone number with 8 to 20 digits."; }
            return "";
        },
        category: function () {
            return value("category") ? "" : "Please choose a service category.";
        },
        suburb: function () {
            var v = value("suburb");
            if (!v) { return "Please enter your suburb or postcode."; }
            if (v.length < 2) { return "Your suburb or postcode needs at least 2 characters."; }
            return "";
        },
        description: function () {
            var n = value("description").length;
            if (n === 0) { return "Please describe the job."; }
            if (n < MIN_DESC) { return "Add " + (MIN_DESC - n) + " more character" + (MIN_DESC - n === 1 ? "" : "s") + " (minimum " + MIN_DESC + ")."; }
            if (n > MAX_DESC) { return "Keep the description under " + MAX_DESC + " characters."; }
            return "";
        },
        date: function () {
            var v = dateInput.value;
            if (!v) { return "Please choose a preferred date."; }
            if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { return "Enter a valid date."; }
            if (v < todayISO()) { return "The date cannot be in the past."; }
            return "";
        },
        time: function () {
            return value("time") ? "" : "Please choose a preferred time.";
        },
        urgency: function () {
            return checkedUrgency() ? "" : "Please choose how urgent the job is.";
        },
        consent: function () {
            return document.getElementById("consent").checked ? "" : "Please tick the box to continue.";
        }
    };

    // Order matters: it decides which field receives focus first
    var order = ["fullname", "email", "phone", "category", "suburb", "description", "date", "time", "urgency", "consent"];

    // The control(s) that carry aria-invalid for each rule
    function controlsFor(name) {
        return name === "urgency" ? radios : [document.getElementById(name)];
    }

    /* ---------------------------------------------------------------
       Showing and clearing errors
       --------------------------------------------------------------- */
    function addDescribedBy(node, id) {
        var ids = (node.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
        if (ids.indexOf(id) === -1) {
            ids.push(id);
        }
        node.setAttribute("aria-describedby", ids.join(" "));
    }

    function removeDescribedBy(node, id) {
        var ids = (node.getAttribute("aria-describedby") || "").split(/\s+/).filter(function (x) {
            return x && x !== id;
        });
        if (ids.length) {
            node.setAttribute("aria-describedby", ids.join(" "));
        } else {
            node.removeAttribute("aria-describedby");
        }
    }

    function setError(name, message) {
        var errorId = name + "-error";
        var errorEl = document.getElementById(errorId);
        errorEl.textContent = "";

        controlsFor(name).forEach(function (control) {
            if (message) {
                control.setAttribute("aria-invalid", "true");
                addDescribedBy(control, errorId);
            } else {
                control.removeAttribute("aria-invalid");
                removeDescribedBy(control, errorId);
            }
        });

        if (message) {
            // Icon (decorative) + text, so the error is not shown by colour alone
            var svg = document.createElementNS(SVG_NS, "svg");
            var use = document.createElementNS(SVG_NS, "use");
            use.setAttribute("href", "#i-alert");
            svg.setAttribute("aria-hidden", "true");
            svg.setAttribute("focusable", "false");
            svg.appendChild(use);
            errorEl.appendChild(svg);
            var text = document.createElement("span");
            text.textContent = message;
            errorEl.appendChild(text);
        }
    }

    function validate(name) {
        var message = rules[name]();
        setError(name, message);
        return message === "";
    }

    function isShowingError(name) {
        return controlsFor(name)[0].getAttribute("aria-invalid") === "true";
    }

    /* ---------------------------------------------------------------
       Live character counter
       --------------------------------------------------------------- */
    function updateCounter() {
        var n = desc.value.trim().length;
        var text = n + " of " + MAX_DESC + " characters";
        text += n < MIN_DESC ? " (" + (MIN_DESC - n) + " more needed)" : " (minimum reached)";
        counter.textContent = text;
        counter.classList.toggle("is-ok", n >= MIN_DESC);
    }

    /* ---------------------------------------------------------------
       Events: blur, input/change, submit
       --------------------------------------------------------------- */
    order.forEach(function (name) {
        controlsFor(name).forEach(function (control) {
            var isChoice = control.type === "radio" || control.type === "checkbox" || control.tagName === "SELECT";

            // Validate on blur once the visitor has typed something (or after a submit)
            control.addEventListener("blur", function () {
                if (name === "urgency") {
                    // Wait until focus has really left the radio group
                    window.setTimeout(function () {
                        if (radios.indexOf(document.activeElement) === -1 && (submitted || checkedUrgency())) {
                            validate(name);
                        }
                    }, 0);
                    return;
                }
                // Skip untouched, empty fields so tabbing through the form
                // does not fill it with errors before the visitor starts
                var hasValue = control.type === "checkbox" ? control.checked : control.value.trim() !== "";
                if (submitted || hasValue) {
                    validate(name);
                }
            });

            // While an error is showing, re-check as the visitor fixes it
            control.addEventListener(isChoice ? "change" : "input", function () {
                if (isShowingError(name) || (isChoice && submitted)) {
                    validate(name);
                }
            });
        });
    });

    desc.addEventListener("input", updateCounter);

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // nothing is ever sent
        submitted = true;

        var invalid = order.filter(function (name) {
            return !validate(name);
        });

        if (invalid.length) {
            var msg = "Please fix " + invalid.length + " error" + (invalid.length === 1 ? "" : "s") + " in the form.";
            // Clear first so the same message is announced again on a repeat submit
            status.textContent = "";
            window.setTimeout(function () {
                status.textContent = msg;
            }, 50);
            controlsFor(invalid[0])[0].focus();
            return;
        }

        status.textContent = "";
        showConfirmation();
    });

    /* ---------------------------------------------------------------
       Confirmation panel
       --------------------------------------------------------------- */
    function formatDate(iso) {
        var parts = iso.split("-");
        var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return d.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }

    function showConfirmation() {
        var rows = [
            ["Name", value("fullname")],
            ["Email", value("email")],
            ["Phone", value("phone")],
            ["Service", value("category")],
            ["Suburb", value("suburb")],
            ["Job", value("description")],
            ["Date", formatDate(dateInput.value)],
            ["Time", value("time")],
            ["Urgency", checkedUrgency()]
        ];

        summary.textContent = "";
        rows.forEach(function (row) {
            var dt = document.createElement("dt");
            var dd = document.createElement("dd");
            dt.textContent = row[0];
            dd.textContent = row[1]; // textContent: typed text is never parsed as HTML
            summary.appendChild(dt);
            summary.appendChild(dd);
        });

        form.hidden = true;
        confirmPanel.hidden = false;
        confirmPanel.focus();
    }

    newBtn.addEventListener("click", function () {
        form.reset();
        submitted = false;
        order.forEach(function (name) {
            setError(name, "");
        });
        summary.textContent = "";
        updateCounter();
        confirmPanel.hidden = true;
        form.hidden = false;
        document.getElementById("fullname").focus();
    });

    /* ---------------------------------------------------------------
       Initial setup
       --------------------------------------------------------------- */
    dateInput.min = todayISO();

    // Pre-select the category from a "Request a quote" link
    var fromUrl = new URLSearchParams(window.location.search).get("category");
    var select = document.getElementById("category");
    if (fromUrl) {
        for (var i = 0; i < select.options.length; i++) {
            if (select.options[i].value.toLowerCase() === fromUrl.toLowerCase()) {
                select.selectedIndex = i;
                break;
            }
        }
    }

    updateCounter();
}());
