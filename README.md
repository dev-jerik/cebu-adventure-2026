# Cebu Adventure 2026

A public, responsive travel-itinerary website for the family's Cebu trip,
**December 18–20, 2026**. It is a static site: no backend, no accounts, no
build step, and no third-party scripts.

The experience is a warm, destination-led travel invitation — not a checklist
or task app. Preparation items are informational lists only.

## What is included

- **Brochure** — a 10-screen full-screen slideshow: welcome, overview, Day 0, Day 1, Day 2, pack & bookings, meals & stay, travel logistics, tickets & reminders, and closing. Navigate with swipe, Previous/Next, clickable dot indicators, or keyboard arrows; the counter and progress show the current slide. No vertical scrolling on supported desktop, mobile portrait, or mobile landscape viewports.
- **Day content** — Day 0 is preparation and the night transfer (we're already in Baybay); Day 1 and Day 2 are the two adventure days, using the supplied schedules with important/optional markers.
- **Travel information** — ferry, transport, accommodation, safari tickets, reminders, and open details, with missing items marked "not yet supplied" rather than invented.
- **Details and print** — the full chronological itinerary remains in the details/print fallback; print keeps the schedules and notes while hiding the brochure chrome.
- **Responsive behavior** — layouts adapt for desktop, tablet, mobile portrait, and mobile landscape; reduced-motion preferences disable smooth scrolling and decorative transitions.

All times and arrangements come from `docs/handoff/05_CONTENT_AND_ASSET_GUIDE.md`.
Missing details are marked **not yet supplied**; the site does not invent
booking references, addresses, phone numbers, ticket details, or accommodation
names.

## Project structure

```
.
├── index.html                 # the complete single-page site
├── assets/
│   ├── css/styles.css         # visual design, responsive rules, print styles
│   ├── js/main.js             # print action, active-section navigation, and brochure slide/dot navigation
│   └── img/                   # local, optimized images + CREDITS.md + favicon
├── docs/handoff/              # the supplied specification package
├── scripts/verify.sh          # lightweight content and reference checks
└── README.md
```

## Run locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/>. A local server is recommended so asset paths and
anchors are tested the same way they will be on GitHub Pages.

There is no `npm install`, build, or test dependency. The site uses plain
HTML, CSS, and JavaScript.

## Edit the content

The itinerary lives in `index.html`. Keep the supplied times, dates, and
arrangements exactly; presentation copy may be made clearer, but the actual
plans must not change.

To add a day or destination:

1. Add a new `<article class="slide">` to `.brochure-track` and a matching
   dot, overview card, or button for direct navigation.
2. Add a matching section in `.details` if it should appear in print.
3. Keep the schedule as a list or grid. Use `schedule-item--important` or
   `schedule-item--optional` for emphasis, and include the word "Important" or
   "Optional" so the label is not conveyed by color alone.
4. For missing information, use "not yet supplied" rather than a placeholder
   value that looks real.

Preparation lists remain informational `<ul>` lists. Do not add checkboxes,
completion states, progress bars, or task synchronization.

## Images

Images are local and optimized. Replace or re-crop them as needed, and update
`assets/img/CREDITS.md` plus the footer credits whenever the source, author, or
license changes. Keep representative-image wording: the photos are not proof
of a booking or a guarantee of a specific attraction.

## Deploy to GitHub Pages

This is a static site with no build output, so branch-based Pages from the
repository root is the simplest deployment.

### GitHub UI

1. Push the project to a public repository (free GitHub Pages requires a
   public repository).
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)`. Save.
5. Wait for the Pages deployment, then open
   `https://<github-username>.github.io/<repo-name>/`.

The site uses relative paths, so it works under the project-site base path
(`/<repo-name>/`) without changes.

### Command line

```bash
gh repo create cebu-adventure-2026 --public
git init
git add .
git commit -m "Build Cebu Adventure 2026 site"
git branch -M main
git remote add origin https://github.com/<github-username>/cebu-adventure-2026.git
git push -u origin main

gh api -X POST repos/<github-username>/cebu-adventure-2026/pages \
  -f build_type=legacy \
  -f 'source[branch]=main' \
  -f 'source[path]=/'
```

Then poll the live URL until it returns HTTP 200. A 404 may mean Pages is
still building; a wrong branch or folder is the other common cause.

The repository includes an empty `.nojekyll` file so GitHub Pages serves the
files exactly as committed.

## Verify

```bash
./scripts/verify.sh
```

The script checks the required schedule text, key preparation lists, local
asset and anchor references, and confirms that no checkbox/progress UI has
been introduced. It does not replace a browser check: also test phone, tablet,
and desktop widths, all navigation links, image loading, and the printed output.

## Notes and limitations

- The site is intentionally static; there is no admin interface or content
  management system.
- Missing travel details are listed as "not yet supplied." Update the page when
  the family confirms them.
- The site does not collect visitor data, track visitors, or use analytics.
- The handoff documents are included in `docs/handoff/` for reference; they are
  part of the public repository, so keep any future private notes out of the
  published tree.