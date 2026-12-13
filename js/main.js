/* ==========================================================================
   NearbyPro: main.js (loaded on every page)
   --------------------------------------------------------------------------
   1. Flags that JavaScript is running (lets CSS collapse the menu)
   2. Hamburger menu: aria-expanded, Esc to close, closes on desktop resize
   3. Footer copyright year
   Everything is wrapped in an IIFE so no globals leak onto window.
   ========================================================================== */
(function () {
    "use strict";

    var root = document.documentElement;
    root.classList.add("np-js");

    /* ---------------------------------------------------------------
       2. Hamburger menu
       --------------------------------------------------------------- */
    var toggle = document.querySelector(".np-menu-toggle");
    var nav = document.getElementById("np-nav");
    var desktopQuery = window.matchMedia("(min-width: 960px)");

    function setMenu(open) {
        if (!toggle || !nav) {
            return;
        }
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        nav.classList.toggle("is-open", open);
        var label = toggle.querySelector(".np-menu-toggle__text");
        if (label) {
            label.textContent = open ? "Close" : "Menu";
        }
    }

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var isOpen = toggle.getAttribute("aria-expanded") === "true";
            setMenu(!isOpen);
            if (!isOpen) {
                // Move focus to the first link so keyboard users land in the menu
                var firstLink = nav.querySelector("a");
                if (firstLink) {
                    firstLink.focus();
                }
            }
        });

        // Esc closes the menu and returns focus to the button
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true" && !desktopQuery.matches) {
                setMenu(false);
                toggle.focus();
            }
        });

        // Reset the menu state when the layout switches to desktop
        var onQueryChange = function (event) {
            if (event.matches) {
                setMenu(false);
            }
        };
        if (desktopQuery.addEventListener) {
            desktopQuery.addEventListener("change", onQueryChange);
        } else if (desktopQuery.addListener) {
            desktopQuery.addListener(onQueryChange); // older Safari
        }
    }

    /* ---------------------------------------------------------------
       3. Copyright year (static fallback text is already in the HTML)
       --------------------------------------------------------------- */
    var year = document.getElementById("np-year");
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }
}());
