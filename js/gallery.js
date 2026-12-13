/* ==========================================================================
   NearbyPro: gallery.js (gallery.html only)
   --------------------------------------------------------------------------
   Accessible lightbox for the photo grid.
   • Opens from a thumbnail button (click, Enter or Space)
   • role="dialog" + aria-modal; the rest of the page is made inert
   • Close: close button, Esc, or a click on the backdrop
   • Previous / Next buttons and Left / Right arrow keys loop through ALL photos
   • Shows the category, a caption and a counter ("3 of 10")
   • Focus moves into the dialog, is trapped there, and returns to the
     thumbnail that opened it
   • Page scroll is locked while open
   • Fade + scale transition in CSS, switched off for prefers-reduced-motion
   ========================================================================== */
(function () {
    "use strict";

    var box = document.getElementById("np-lightbox");
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".np-thumb__btn"));
    if (!box || buttons.length === 0) {
        return;
    }

    var dialog = box.querySelector(".np-lightbox__dialog");
    var backdrop = box.querySelector("[data-lightbox-close]");
    var img = document.getElementById("np-lightbox-img");
    var catEl = document.getElementById("np-lightbox-cat");
    var textEl = document.getElementById("np-lightbox-text");
    var counterEl = document.getElementById("np-lightbox-counter");
    var prevBtn = document.getElementById("np-lightbox-prev");
    var nextBtn = document.getElementById("np-lightbox-next");
    var closeBtn = document.getElementById("np-lightbox-close");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    var current = 0;
    var opener = null;     // thumbnail button to return focus to
    var closeTimer = null;

    // Move the lightbox to be a direct child of <body>, so header, main and
    // footer can be made inert while it is open without hiding it too
    document.body.appendChild(box);
    var background = [
        document.querySelector(".np-header"),
        document.getElementById("main"),
        document.querySelector(".np-footer"),
        document.querySelector(".np-skip")
    ].filter(Boolean);

    /* Read one photo's details from its thumbnail button's data-* attributes */
    function photo(index) {
        var btn = buttons[index];
        var thumb = btn.querySelector("img");
        return {
            src: btn.getAttribute("data-full"),
            width: btn.getAttribute("data-width"),
            height: btn.getAttribute("data-height"),
            category: btn.getAttribute("data-category"),
            caption: btn.getAttribute("data-caption"),
            alt: thumb ? thumb.alt : ""
        };
    }

    /* Loop index into range 0..length-1 (so "next" after the last is the first) */
    function wrap(index) {
        var n = buttons.length;
        return (index % n + n) % n;
    }

    function show(index) {
        current = wrap(index);
        var p = photo(current);
        img.loading = "eager";
        img.src = p.src;
        img.width = Number(p.width);
        img.height = Number(p.height);
        img.alt = p.alt;
        catEl.textContent = p.category;
        textEl.textContent = p.caption;
        counterEl.textContent = (current + 1) + " of " + buttons.length;

        // Warm the cache for the neighbours so arrowing feels instant
        [wrap(current + 1), wrap(current - 1)].forEach(function (i) {
            var pre = new Image();
            pre.src = photo(i).src;
        });
    }

    function setBackgroundInert(on) {
        background.forEach(function (node) {
            if (on) {
                node.setAttribute("inert", "");
                node.setAttribute("aria-hidden", "true"); // for browsers without inert
            } else {
                node.removeAttribute("inert");
                node.removeAttribute("aria-hidden");
            }
        });
    }

    function open(index, trigger) {
        window.clearTimeout(closeTimer);
        opener = trigger || null;
        show(index);

        box.hidden = false;
        document.documentElement.classList.add("np-scroll-lock");
        document.body.classList.add("np-scroll-lock");
        setBackgroundInert(true);

        // Next frame: add the class that runs the fade/scale transition
        window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
                box.classList.add("is-open");
            });
        });

        closeBtn.focus();
        document.addEventListener("keydown", onKeydown);
    }

    function close() {
        if (box.hidden) {
            return;
        }
        box.classList.remove("is-open");
        document.removeEventListener("keydown", onKeydown);
        setBackgroundInert(false);
        document.documentElement.classList.remove("np-scroll-lock");
        document.body.classList.remove("np-scroll-lock");

        // Wait for the fade-out (unless motion is reduced), then hide
        var delay = reduceMotion.matches ? 0 : 260;
        closeTimer = window.setTimeout(function () {
            box.hidden = true;
        }, delay);

        if (opener) {
            opener.focus();
        }
    }

    /* Keyboard: Esc, arrows, and a Tab focus trap inside the dialog */
    function onKeydown(event) {
        switch (event.key) {
        case "Escape":
        case "Esc":
            event.preventDefault();
            close();
            break;
        case "ArrowRight":
        case "Right":
            event.preventDefault();
            show(current + 1);
            break;
        case "ArrowLeft":
        case "Left":
            event.preventDefault();
            show(current - 1);
            break;
        case "Tab":
            trapFocus(event);
            break;
        default:
            break;
        }
    }

    function trapFocus(event) {
        var focusable = Array.prototype.slice.call(
            dialog.querySelectorAll("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])") // a[href]: not svg <use href>
        );
        if (focusable.length === 0) {
            event.preventDefault();
            return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        var active = document.activeElement;

        if (event.shiftKey && (active === first || !dialog.contains(active))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
            event.preventDefault();
            first.focus();
        }
    }

    /* ---------------------------------------------------------------
       Wire up events
       Thumbnails are <button>s, so Enter and Space trigger "click" natively.
       --------------------------------------------------------------- */
    buttons.forEach(function (btn, index) {
        btn.addEventListener("click", function () {
            open(index, btn);
        });
    });

    prevBtn.addEventListener("click", function () {
        show(current - 1);
    });
    nextBtn.addEventListener("click", function () {
        show(current + 1);
    });
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
}());
