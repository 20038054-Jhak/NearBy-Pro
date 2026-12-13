/* ==========================================================================
   NearbyPro: services.js (services.html only)
   --------------------------------------------------------------------------
   1. Reads ?q=, ?category=, ?suburb= and ?sort= from the URL
      (the home page search and category tiles link here with them).
      If ?q= is exactly a category name (e.g. "plumbing"), that category
      is selected instead of running a text search.
   2. Filters (text, suburb, category) and sorts (rating, price) the
      providers from js/providers.js.
   3. Renders provider cards with safe DOM methods (no innerHTML for data).
   4. Announces the result count in an aria-live region and shows a
      friendly "no results" message.
   5. Keeps the URL in sync (history.replaceState) so a filtered view
      can be bookmarked or shared.
   ========================================================================== */
(function () {
    "use strict";

    var data = window.NearbyPro && window.NearbyPro.providers;
    var categories = window.NearbyPro && window.NearbyPro.categories;
    var list = document.getElementById("np-results");
    if (!data || !categories || !list) {
        return; // Not on the directory page, or data missing
    }

    var form = document.getElementById("np-filters");
    var qInput = document.getElementById("filter-q");
    var suburbInput = document.getElementById("filter-suburb");
    var catSelect = document.getElementById("filter-category");
    var sortSelect = document.getElementById("filter-sort");
    var countEl = document.getElementById("np-results-count");
    var emptyEl = document.getElementById("np-empty");
    var resetBtn = document.getElementById("np-reset");

    var SVG_NS = "http://www.w3.org/2000/svg";
    var SORTS = ["rating", "price-asc", "price-desc"];
    var debounceTimer = null;

    /* ---------------------------------------------------------------
       Helpers
       --------------------------------------------------------------- */

    // Case-insensitive match against the official category names
    function findCategory(value) {
        var v = String(value || "").trim().toLowerCase();
        for (var i = 0; i < categories.length; i++) {
            if (categories[i].toLowerCase() === v) {
                return categories[i];
            }
        }
        return null;
    }

    // Small element factory: el("p", "class-name", "text")
    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text !== undefined) {
            node.textContent = text;
        }
        return node;
    }

    // <svg><use href="#id"></use></svg> for sprite icons (decorative)
    function icon(id, className) {
        var svg = document.createElementNS(SVG_NS, "svg");
        var use = document.createElementNS(SVG_NS, "use");
        use.setAttribute("href", "#" + id);
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        if (className) {
            svg.setAttribute("class", className);
        }
        svg.appendChild(use);
        return svg;
    }

    // "4.6" becomes 5 filled stars, "4.3" becomes 4 filled + 1 empty
    function stars(rating) {
        var full = Math.round(rating);
        return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
    }

    /* ---------------------------------------------------------------
       Card template (matches the featured cards on index.html)
       --------------------------------------------------------------- */
    function buildCard(p, index) {
        var li = el("li");
        var article = el("article", "np-provider");
        article.setAttribute("aria-labelledby", "prov-" + p.id);

        // Photo, or a gradient panel with the category icon
        var figure = el("figure", "np-provider__media");
        if (p.img) {
            var img = el("img", "np-provider__img");
            img.src = p.img;
            img.alt = p.alt;
            img.width = 600;
            img.height = 400;
            img.loading = "lazy";
            figure.appendChild(img);
        } else {
            figure.className += " np-provider__media--icon" + (index % 2 ? " np-provider__media--coral" : "");
            figure.appendChild(icon(p.icon, "np-provider__big-icon"));
        }
        figure.appendChild(el("figcaption", "np-provider__cat", p.category));
        article.appendChild(figure);

        var body = el("div", "np-provider__body");
        var name = el("h3", "np-provider__name", p.name);
        name.id = "prov-" + p.id;
        body.appendChild(name);

        var suburb = el("p", "np-provider__suburb");
        suburb.appendChild(icon("i-pin"));
        suburb.appendChild(document.createTextNode(" " + p.suburb));
        body.appendChild(suburb);

        body.appendChild(el("p", "np-provider__desc", p.desc));

        var foot = el("div", "np-provider__foot");

        // Rating: stars and number hidden from screen readers, sentence read instead
        var rating = el("p", "np-rating");
        var starSpan = el("span", "np-rating__stars", stars(p.rating));
        starSpan.setAttribute("aria-hidden", "true");
        var num = el("span", "", p.rating.toFixed(1));
        num.setAttribute("aria-hidden", "true");
        rating.appendChild(starSpan);
        rating.appendChild(num);
        rating.appendChild(el("span", "np-sr", "Rated " + p.rating.toFixed(1) + " out of 5"));
        rating.appendChild(el("span", "np-rating__count", "(" + p.reviews + " reviews)"));
        foot.appendChild(rating);

        var price = el("p", "np-price");
        price.appendChild(document.createTextNode("From "));
        price.appendChild(el("strong", "", "$" + p.price));
        price.appendChild(document.createTextNode("/" + p.unit));
        foot.appendChild(price);

        body.appendChild(foot);

        // Request link pre-selects the category on the contact form
        var link = el("a", "np-arrow-link np-provider__cta", "Request a quote");
        link.href = "contact.html?category=" + encodeURIComponent(p.category);
        link.setAttribute("aria-label", "Request a quote from " + p.name);
        body.appendChild(link);

        article.appendChild(body);
        li.appendChild(article);
        return li;
    }

    /* ---------------------------------------------------------------
       Filter, sort and render
       --------------------------------------------------------------- */
    function getState() {
        return {
            q: qInput.value.trim(),
            suburb: suburbInput.value.trim(),
            category: catSelect.value,
            sort: sortSelect.value
        };
    }

    function matches(p, state) {
        var q = state.q.toLowerCase();
        var sub = state.suburb.toLowerCase();
        if (state.category !== "All" && p.category !== state.category) {
            return false;
        }
        if (sub && p.suburb.toLowerCase().indexOf(sub) === -1) {
            return false;
        }
        if (q) {
            var haystack = (p.name + " " + p.category + " " + p.suburb + " " + p.desc).toLowerCase();
            // Every word typed must appear somewhere ("clean maple" works)
            var words = q.split(/\s+/);
            for (var i = 0; i < words.length; i++) {
                if (haystack.indexOf(words[i]) === -1) {
                    return false;
                }
            }
        }
        return true;
    }

    function compare(sort) {
        return function (a, b) {
            if (sort === "price-asc") {
                return a.price - b.price || b.rating - a.rating;
            }
            if (sort === "price-desc") {
                return b.price - a.price || b.rating - a.rating;
            }
            // Default: highest rating first, then most reviews
            return b.rating - a.rating || b.reviews - a.reviews;
        };
    }

    function describe(state, shown) {
        var total = data.length;
        if (shown === 0) {
            return "No providers found. Try changing your search.";
        }
        var parts = [];
        if (state.category !== "All") {
            parts.push("in " + state.category);
        }
        if (state.suburb) {
            parts.push("near “" + state.suburb + "”");
        }
        if (state.q) {
            parts.push("matching “" + state.q + "”");
        }
        if (shown === total && parts.length === 0) {
            return "Showing all " + total + " providers";
        }
        return "Showing " + shown + " of " + total + " providers" + (parts.length ? " " + parts.join(", ") : "");
    }

    function syncUrl(state) {
        if (!window.history || !window.history.replaceState) {
            return;
        }
        var params = new URLSearchParams();
        if (state.q) { params.set("q", state.q); }
        if (state.suburb) { params.set("suburb", state.suburb); }
        if (state.category !== "All") { params.set("category", state.category); }
        if (state.sort !== "rating") { params.set("sort", state.sort); }
        var query = params.toString();
        try {
            window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : ""));
        } catch (e) {
            // Some browsers block replaceState on file:// pages; filtering still works
        }
    }

    function render() {
        var state = getState();
        var results = data.filter(function (p) {
            return matches(p, state);
        }).sort(compare(state.sort));

        // Build all cards off-DOM, then insert once
        var frag = document.createDocumentFragment();
        results.forEach(function (p, i) {
            frag.appendChild(buildCard(p, i));
        });
        list.textContent = "";
        list.appendChild(frag);

        list.hidden = results.length === 0;
        emptyEl.hidden = results.length !== 0;
        countEl.textContent = describe(state, results.length);
        syncUrl(state);
    }

    // Text inputs wait 250 ms after typing stops, so the live region
    // is not flooded with announcements on every keystroke
    function renderSoon() {
        window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(render, 250);
    }

    /* ---------------------------------------------------------------
       Initial state from the URL
       --------------------------------------------------------------- */
    function readUrl() {
        var params = new URLSearchParams(window.location.search);
        var q = (params.get("q") || "").trim();
        var category = findCategory(params.get("category"));
        var sort = params.get("sort");

        // "q=plumbing" from the home search means the Plumbing category
        if (!category && findCategory(q)) {
            category = findCategory(q);
            q = "";
        }

        qInput.value = q;
        suburbInput.value = (params.get("suburb") || "").trim();
        catSelect.value = category || "All";
        sortSelect.value = SORTS.indexOf(sort) !== -1 ? sort : "rating";
    }

    /* ---------------------------------------------------------------
       Events
       --------------------------------------------------------------- */
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Enter in a search box filters instantly
        window.clearTimeout(debounceTimer);
        render();
    });
    qInput.addEventListener("input", renderSoon);
    suburbInput.addEventListener("input", renderSoon);
    catSelect.addEventListener("change", render);
    sortSelect.addEventListener("change", render);

    resetBtn.addEventListener("click", function () {
        qInput.value = "";
        suburbInput.value = "";
        catSelect.value = "All";
        sortSelect.value = "rating";
        render();
        qInput.focus();
    });

    readUrl();
    render();
}());
