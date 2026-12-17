# Cebu Adventure 2026

A public, responsive travel-itinerary website for the family's Cebu trip,
**December 18–20, 2026**. It is a static site: no backend, no accounts, no
build step, and no third-party scripts.

The experience is a warm, destination-led travel invitation — not a checklist
or task app. Preparation items are informational lists only.

## What is included

- **Home** — trip title, dates, a short introduction, a five-photo hero slideshow with pause and slide controls, and a three-day overview.
- **Itinerary** — Day 0 (preparation and the 9:00 PM Baybay Pier call time),
  Day 1 (Cebu Safari), and Day 2 (SM Seaside / Fun Park), each as a
  chronological timeline.
- **Destinations** — Cebu Safari and Adventure Park, SM Seaside City Cebu /
  Fun Park, the Cebu ferry port, and the optional IT Park stop.
- **Before you go** — packing and preparation, booking and ticket
  preparations, family responsibilities, meal arrangements, ferry/transport
  notes, accommodation notes, and an open-details list.
- **Print** — a print action and print stylesheet that keeps the schedules and
  preparation/travel notes while hiding navigation and decorative imagery.
- **Responsive navigation** — horizontal navigation on desktop, a compact
  bottom navigation on mobile, with an active-section indication.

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
│   ├── js/main.js             # print action and active-section navigation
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

1. Add a new `<article class="day-block">` with a stable `id` (for example
   `id="day-3"`), or a new card in `.dest-grid`.
2. Add the matching anchor link in the overview day cards and/or navigation if
   the section should be a primary destination.
3. Keep the chronological `<ol class="timeline">` structure. Use
   `timeline-item--featured` for main activities and
   `timeline-item--important` for key departure/check-in events.
4. Use `tag--optional` for optional items. Always include the word "Optional"
   so the label is not conveyed by color alone.
5. For missing information, use "not yet supplied" rather than a placeholder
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