#!/usr/bin/env bash
# Lightweight content and reference checks for the static Cebu Adventure site.
set -euo pipefail

cd "$(dirname "$0")/.."

python3 - <<'PY'
from pathlib import Path
import re
import sys

root = Path.cwd()
html = (root / "index.html").read_text(encoding="utf-8")
errors = []
checks = 0

required = [
    "Our Cebu Adventure",
    "Cebu Adventure 2026",
    "December 18–20, 2026",
    "The trip at a glance",
    "Two adventure days, one family",
    "The Adventure Begins!",
    "Into the Wild!",
    "Fun Before We Go!",
    "Let's Make Memories!",
    "Travel logistics",
    "Tickets &amp; reminders",
    "Things to Bring",
    "Jerik &amp; Dhebie",
    "Bantilan-Beltran Family",
    "Main attraction",
    "Optional",
    "homewear/loungewear",
    "blanket for the boat",
    "Charger / Power bank",
    "Sto. Niño Church",
    "eat together at SM Seaside",
    "eat together at the park or at SM",
    "7:30 PM",
    "Cebu Fun Park",
    "cook at the accommodation",
    "Go to Sto. Niño Church to pray",
    "Comfortable walking shoes",
    "Night ferry arrives in Cebu",
    "We're already in Baybay",
    "transfer, not a journey",
    "Ferry transfer",
    "Cebu–Baybay Return Ferry",
    "9:00 PM",
    "Baybay Pier Call Time",
    "2 days' worth of clothes for Laag + extra clothes.",
    "1 day's worth of clothes for homewear/loungewear.",
    "Jacket / blanket for the boat.",
    "Cap, umbrella, or raincoat for the kids.",
    "Toiletries (soap, shampoo, toothbrush, etc.).",
    "Confirm van bookings.",
    "Confirm accommodation booking.",
    "Prepare ferry tickets and IDs.",
    "Prepare Cebu Safari tickets.",
    "Prepare Day 1 breakfast.",
    "4:00–5:00 AM",
    "Night Ferry Arrival",
    "6:00 AM",
    "Van Pickup to Cebu Safari",
    "8:00–9:00 AM",
    "Cebu Safari Arrival",
    "Bring food for the group's breakfast.",
    "10:00 AM",
    "Cebu Safari Tour Starts",
    "12:00 NN",
    "Food will be purchased inside the safari.",
    "4:00 PM",
    "End of Tour",
    "The tour ends and the group travels to the accommodation.",
    "6:00 PM",
    "Accommodation Check-in",
    "7:00 PM",
    "Prepare for Dinner",
    "Dinner will be cooked at the accommodation.",
    "9:00 PM",
    "Happy Hour / Rest",
    "Optional: visit IT Park, or rest at the accommodation.",
    "7:00 AM",
    "Cook breakfast at the accommodation.",
    "10:00 AM",
    "Van Pickup / Accommodation Check-out",
    "Travel to SM Seaside and check out of the accommodation.",
    "11:00 AM",
    "Sto. Niño Church",
    "Arrive at SM Seaside and eat together.",
    "2:00–6:00 PM",
    "Cebu Fun Park",
    "Eat together at the park or at SM.",
    "7:30 PM",
    "Travel to Pier",
    "10:00 PM",
    "Cebu–Baybay Return Ferry",
    "not yet supplied",
    "Ferry operator, vessel, booking reference, and exact terminal details",
    "Van provider, driver, contact number, and pickup location",
    "Townhouse 10 La Guardia Townhouse, Saint Anthony Street, Cebu City",
    "Room details and contact number",
    "exact ticket inclusions or admission conditions",
    "exact attraction names, ticket inclusions, and operating hours",
    "exact restaurant or food outlet names",
    "exact venue or reservation",
    "Informational lists only — not interactive checklists.",
    "Representative images only.",
]

for text in required:
    checks += 1
    if text not in html:
        errors.append(f"missing required text: {text!r}")

# Local asset references must resolve.
src_values = re.findall(r'(?:src|href)="([^"]+)"', html)
for value in src_values:
    if value.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:")):
        continue
    checks += 1
    local_path = value.split("?", 1)[0]
    if not (root / local_path).exists():
        errors.append(f"local reference does not exist: {value}")

# Internal anchors must have matching ids.
for target in set(re.findall(r'href="#([^"]+)"', html)):
    checks += 1
    if not re.search(rf'id="{re.escape(target)}"', html):
        errors.append(f"internal anchor has no target: #{target}")

# The site must not introduce interactive checklist or progress UI.
for forbidden in ("<input", "<progress", 'type="checkbox"', "progress bar"):
    checks += 1
    if forbidden in html.lower():
        errors.append(f"forbidden checklist/progress markup found: {forbidden}")

# No external scripts or stylesheets; all assets should be local.
for forbidden in ('<script src="http', "<link rel=\"stylesheet\" href=\"http"):
    checks += 1
    if forbidden in html:
        errors.append(f"external dependency found: {forbidden}")

# Absolute asset paths break under a GitHub Pages project base path.
for forbidden in ('src="/assets', 'href="/assets'):
    checks += 1
    if forbidden in html:
        errors.append(f"absolute asset path found: {forbidden}")

# Print support and the print-only header must be present.
checks += 1
if "@media print" not in html and "@media print" not in (root / "assets/css/styles.css").read_text(encoding="utf-8"):
    errors.append("print stylesheet is missing")

checks += 1
if 'class="print-only print-header"' not in html:
    errors.append("print-only header is missing")

# Images and the favicon must exist and be non-trivial.
images = [
    "assets/img/hero.jpg",
    "assets/img/day-0-port.jpg",
    "assets/img/day-1-safari.jpg",
    "assets/img/day-1-wildlife.jpg",
    "assets/img/day-2-seaside.jpg",
    "assets/img/itpark.jpg",
    "assets/img/favicon.svg",
]
for image in images:
    checks += 1
    path = root / image
    if not path.exists():
        errors.append(f"missing image: {image}")
    elif not image.endswith(".svg") and path.stat().st_size < 1000:
        errors.append(f"image is too small: {image}")

if errors:
    print("FAIL")
    for error in errors:
        print(f" - {error}")
    sys.exit(1)

print(f"OK — {checks} checks passed")
PY