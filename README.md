# NearbyPro — Find trusted local help, fast.

A static, client-side website for **NearbyPro**, a fictional local service finder for homeowners, renters and busy families.
Built from scratch with plain HTML5, CSS3 and vanilla JavaScript: no frameworks, libraries, templates or server-side code.

> **Sample content notice:** every provider, review, price, rating, figure, address and phone number on this site is fictional sample data.

Service categories (used everywhere, in this order): Electrical, Auto Repair, Plumbing, Cleaning, Gardening, Moving, Tutoring, Painting, Barber, Roofing.

---

## Project structure

```
index.html              Home (hero search, category tiles, featured, how it works, trust strip)
services.html           Directory, search, filter, sort, comparison table, "checked for" list
how-it-works.html       Customer + provider steps, explainer video, FAQ, "Join as a provider" prototype
reviews.html            6 sample reviews and "Tips" blog prototype (3 articles)
gallery.html            All 10 photos and the lightbox markup
contact.html            Contact details, social links and the service request form
css/style.css           Mobile-first base styles (stylesheet 1 of 2)
css/responsive.css      Media queries and reduced motion (stylesheet 2 of 2)
js/main.js              Shared: hamburger menu, footer year (IIFE)
js/providers.js         The 15 fictional providers (array) and the 10 categories (IIFE)
js/services.js          Directory: renders cards, search/filter/sort, URL parameters, live count (IIFE)
js/gallery.js           Lightbox: dialog, focus trap, arrows/Esc/backdrop, scroll lock (IIFE)
js/contact.js           Request form: validation, inline errors, live counter, confirmation (IIFE)
assets/                 favicon.svg
assets/video/           nearbypro-intro.mp4, nearbypro-poster.webp, captions-en.vtt
assets/optimized/       WebP copies: thumb-NN.webp and gallery-NN.webp, manifest.json
scripts/optimize-images.py  Pillow script that builds assets/optimized/
```

---

## Home page intro: word count

> NearbyPro helps homeowners, renters and busy families find trusted local help, fast. Search ten everyday services, compare checked providers side by side, read honest reviews and send a free request in minutes, all from one simple, friendly directory.

**38 words** (requirement: 20–50).

---

## Colour palette and contrast ratios (WCAG 2.1)

| Token | Hex | Use |
|---|---|---|
| `--np-ink` | `#222B33` | Charcoal: body text, dark sections |
| `--np-paper` | `#FFF8F1` | Warm white page background |
| `--np-coral` | `#FF6B57` | Coral fills (buttons, pins), always with charcoal text |
| `--np-coral-dark` | `#B0381F` | Coral text and links on light backgrounds |
| `--np-coral-soft` | `#FF8F7E` | Coral text on charcoal |
| `--np-mint` | `#8EE3C8` | Mint accent fills; text and links on charcoal |
| `--np-mint-dark` | `#16705A` | Mint text on light backgrounds |
| `--np-mint-soft` | `#E3F7F0` | Pale mint panels |
| `--np-sand` | `#F6E9DC` | Warm section background |
| `--np-muted` | `#55606A` | Secondary text |

| Foreground | Background | Ratio | AA normal text (4.5:1) | AA large text (3:1) |
|---|---|---|---|---|
| Charcoal `#222B33` | Warm white `#FFF8F1` | **13.65:1** | Pass | Pass |
| Charcoal `#222B33` | White `#FFFFFF` | **14.37:1** | Pass | Pass |
| Muted `#55606A` | Warm white `#FFF8F1` | **6.11:1** | Pass | Pass |
| Muted `#55606A` | Sand `#F6E9DC` | **5.39:1** | Pass | Pass |
| Coral dark `#B0381F` | Warm white `#FFF8F1` | **5.81:1** | Pass | Pass |
| Coral dark `#B0381F` | Sand `#F6E9DC` | **5.13:1** | Pass | Pass |
| Mint dark `#16705A` | Warm white `#FFF8F1` | **5.70:1** | Pass | Pass |
| Mint dark `#16705A` | Pale mint `#E3F7F0` | **5.38:1** | Pass | Pass |
| Charcoal `#222B33` | Coral `#FF6B57` (buttons) | **5.13:1** | Pass | Pass |
| Charcoal `#222B33` | Mint `#8EE3C8` | **9.56:1** | Pass | Pass |
| Charcoal `#222B33` | Pale mint `#E3F7F0` | **12.88:1** | Pass | Pass |
| Warm white `#FFF8F1` | Charcoal `#222B33` (footer) | **13.65:1** | Pass | Pass |
| Mint `#8EE3C8` | Charcoal `#222B33` (footer links) | **9.56:1** | Pass | Pass |
| Coral soft `#FF8F7E` | Charcoal `#222B33` | **6.49:1** | Pass | Pass |
| Mint `#8EE3C8` | Raised charcoal `#2E3943` | **7.84:1** | Pass | Pass |

Input borders use `#8A949D` on white (3.2:1), which meets the 3:1 non-text contrast rule (WCAG 1.4.11).
Ratios were calculated with the WCAG relative-luminance formula.

---

## Media

The original JPGs are untouched. They are about 23 MB, so they are kept **outside** the website folder in `../local_service_provider_originals/` to keep the deliverable zip small (the site never loads them). The optimised WebP copies were generated with `python scripts/optimize-images.py` (Pillow). Thumbnails are centre-cropped to 3:2 for tidy grids. Gallery images keep their original aspect ratio.

| # | Original file | Category | Thumb (600px wide) | Gallery (1600px longest side) | Alt text | Caption |
|---|---|---|---|---|---|---|
| 01 | raze-solar-GXLPLG3_Vf4-unsplash.jpg (5600×3150) | Electrical | thumb-01.webp, 600×400, 51.7 KB | gallery-01.webp, 1600×900, 191.0 KB | Electrician in a hi-vis shirt using a screwdriver on the breakers inside an outdoor electrical panel | Switchboard and wiring checks |
| 02 | dextar-studio-XP8o9_Arwqg-unsplash.jpg (7008×4672) | Auto Repair | thumb-02.webp, 600×400, 57.4 KB | gallery-02.webp, 1600×1067, 197.1 KB | Mechanic in dark overalls leaning into the open engine bay of a car in a bright workshop | Servicing under the bonnet |
| 03 | timur-shakerzianov-c314Gh8dXAo-unsplash.jpg (5108×3831) | Plumbing | thumb-03.webp, 600×400, 26.2 KB* | gallery-03.webp, 1600×1200, 122.4 KB | Plumber's hand tightening white drain pipes under a kitchen sink | Fixing leaks under the sink |
| 04 | vitaly-gariev-2NcTLdFHpH8-unsplash.jpg (3800×2138) | Cleaning | thumb-04.webp, 600×400, 24.4 KB* | gallery-04.webp, 1600×900, 91.3 KB* | Cleaner in yellow gloves mopping the floor of a bright, tidy bedroom | A spotless, fresh home |
| 05 | crystal-jo-PKcTuA_CRAo-unsplash.jpg (5184×3456) | Gardening | thumb-05.webp, 600×400, 59.3 KB | gallery-05.webp, 1600×1067, 199.3 KB | Gardener in work gloves pruning a green conifer shrub with secateurs | Pruning and hedge care |
| 06 | robinson-greig-HrnAxAUwle8-unsplash.jpg (5057×3365) | Moving | thumb-06.webp, 600×400, 59.0 KB | gallery-06.webp, 1600×1065, 194.5 KB | Removalists loading a large wooden crate into the back of a moving truck on a city street | Careful loading on moving day |
| 07 | vitaly-gariev-0eNgbGtsXd0-unsplash.jpg (3840×2160) | Tutoring | thumb-07.webp, 600×400, 46.7 KB | gallery-07.webp, 1600×900, 158.1 KB | Father and young son smiling while doing homework together at a table with a laptop | Homework help at home |
| 08 | allef-vinicius-IvQeAVeJULw-unsplash.jpg (4858×3239) | Barber | thumb-08.webp, 600×400, 15.5 KB* | gallery-08.webp, 1600×1067, 101.2 KB* | Barber trimming a reclining client's grey beard with scissors | Beard trims and fades |
| 09 | sergej-zWL_sYw10gs-unsplash.jpg (6000×4000) | Roofing | thumb-09.webp, 600×400, 58.8 KB | gallery-09.webp, 1600×1067, 195.7 KB | Two roofers laying dark roof tiles on the timber battens of a new house roof | New roof tiles going on |
| 10 | josh-olalde-X1P1_EDNnok-unsplash.jpg (3649×2433) | Roofing (see note) | thumb-10.webp, 600×400, 38.2 KB | gallery-10.webp, 1600×1067, 188.6 KB | Builder in a hard hat walking along the top of a timber house frame against a blue sky | Timber frame before the roof goes on |

\* Below the size target even at WebP quality 92: these photos have little fine detail (dark barber shot, plain white cleaning room), so they compress very well. Raising quality further would add bytes with no visible gain.

**Photo notes**
- 10 photos were found, as expected.
- **Painting has no photo.** The Painting tile and cards use an SVG icon instead.
- **Photo 10 (josh-olalde) shows timber house framing**, which does not clearly match any of the 10 categories. It is captioned as Roofing (structural work before a roof goes on). Replace it with a painting photo to cover all 10 categories.

**Where photos are used**

| Page | Photos |
|---|---|
| index.html | Hero: gallery-04 (not lazy, `fetchpriority="high"`). Featured: thumb-01, 03, 05, 08. How it works: thumb-07 |
| services.html | thumb-01 to thumb-10 on the provider cards (5 providers without a photo show their category icon) |
| how-it-works.html | thumb-06, thumb-02 |
| reviews.html | Tips articles: thumb-09, thumb-01, thumb-05 |
| gallery.html | All 10: thumb-NN in the grid, gallery-NN in the lightbox |

The category tiles use SVG icons (one per category), so no photo repeats on the home page.

### Video (optional)
how-it-works.html plays a 10.8-second silent explainer, labelled "Sample video". It was made for this site from the photos above (intro, Search, Compare, Book, end card) in the site's colours.

| File | Details |
|---|---|
| assets/video/nearbypro-intro.mp4 | 1280×720, H.264, 30 fps, 10.8 s, no audio, 1.3 MB, `faststart` (seekable) |
| assets/video/nearbypro-poster.webp | 1280×720 poster (intro frame), 14 KB |
| assets/video/captions-en.vtt | English captions describing the on-screen text, shown by default |

The `<video>` has `controls`, `poster`, `playsinline`, `preload="metadata"`, a `<track kind="captions">` and fallback text with a download link. To swap in your own video, replace these three files using the same names.

---

## JavaScript behaviour

| Feature | Where | How it works |
|---|---|---|
| Home search | index.html | Plain GET form to `services.html?q=…&suburb=…`, so it works without JavaScript |
| URL filters | services.js | Reads `?q=`, `?category=`, `?suburb=`, `?sort=`. If `q` is a category name ("plumbing"), that category is selected. Category tiles link with `?category=` |
| Search / filter / sort | services.js | Text (every word must match), suburb, category (All + 10), sort by rating or price. Typing is debounced (250 ms) |
| Result count | services.js | `aria-live="polite"` region, e.g. "Showing 2 of 15 providers in Plumbing". Friendly empty state when nothing matches |
| Lightbox | gallery.js | Opens with click / Enter / Space, `role="dialog"` + `aria-modal`, rest of page `inert`, Tab trapped, Esc / close / backdrop to close, arrows loop through all 10, "3 of 10" counter, focus returns to the thumbnail, scroll locked, fade + scale disabled for reduced motion |
| Request form | contact.js | `novalidate` + JS rules, validation on blur, inline errors with icon + text, `aria-invalid` + `aria-describedby`, "Please fix N errors" (aria-live), focus on first invalid field, date not in the past, live counter (min 20), confirmation panel with summary that receives focus. **Nothing is sent or stored** |

---

## Sample data

`js/providers.js` holds 15 fictional providers: Electrical 2, Auto Repair 1, Plumbing 2, Cleaning 2, Gardening 1, Moving 1, Tutoring 2, Painting 1, Barber 1, Roofing 2. The comparison table on services.html shows the same values. All suburbs (Hillcrest, Riverside, Oakvale, Maple Grove, Elm Park, Harbourview) are invented.

---

## Photo credits

| Photo | Photographer | Source URL | Licence |
|---|---|---|---|
| 01 | | | |
| 02 | | | |
| 03 | | | |
| 04 | | | |
| 05 | | | |
| 06 | | | |
| 07 | | | |
| 08 | | | |
| 09 | | | |
| 10 | | | |

---

## Delivery size

| Part | Size |
|---|---|
| HTML, CSS, JS, README | about 0.3 MB |
| assets/optimized (20 WebP images) | about 2.0 MB |
| assets/video | about 1.3 MB |
| **Website folder total** | **about 3.6 MB** (zip is smaller) |

The original photos (about 23 MB) are not part of the website and live in `../local_service_provider_originals/`.

---

## Deploy

### GitHub Pages
1. Create a new public repository on GitHub, for example `nearbypro`.
2. Upload every file and folder, keeping the structure (`index.html` must be in the repository root).
   With Git: `git init`, `git add .`, `git commit -m "NearbyPro site"`, `git branch -M main`, `git remote add origin https://github.com/<your-username>/nearbypro.git`, `git push -u origin main`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, then **Save**.
5. After a minute or two the site is live at `https://<your-username>.github.io/nearbypro/`. All paths are relative, so it works from that sub-folder.

### Netlify
1. Sign in at netlify.com and choose **Add new site → Deploy manually**.
2. Drag the whole project folder (the one containing `index.html`) onto the upload area.
3. Netlify publishes it immediately at a random `*.netlify.app` address. Rename it under **Site configuration → Change site name**.
4. Or connect the GitHub repository with **Import an existing project**. Leave the build command empty and set the publish directory to `/`.

---

## Regenerating the images

```
pip install Pillow
python scripts/optimize-images.py
```

**Manual alternative (no Python):** open each photo in squoosh.app.
- **Thumb:** crop to 3:2, resize to 600×400, export WebP at quality 80–90 (aim for 30–60 KB), save as `assets/optimized/thumb-NN.webp`.
- **Gallery:** resize the longest side to 1600px, export WebP at quality 75–90 (aim for 120–200 KB), save as `gallery-NN.webp`.

---

## Customisation log

| Date | Page / file | What AI generated | What I changed |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
