# UI/UX Design Guidelines — Cebu Adventure 2026

## 1. Design concept

**Concept name: Tropical Family Adventure**

The website should feel like a polished digital travel invitation or travel editorial—not an admin dashboard, task manager, or checklist application.

The experience should create anticipation before the trip and make the itinerary enjoyable to explore. It must still prioritize schedule clarity and practical use.

### Desired emotional qualities

- Exciting and adventurous.
- Warm and family-oriented.
- Welcoming and optimistic.
- Visual and immersive.
- Clear, calm, and easy to navigate.

## 2. Visual identity

### Suggested color palette

| Token | Suggested value | Use |
|---|---|---|
| Forest green | `#174D3A` | Primary brand color, hero sections, headings |
| Warm cream | `#F7F5EC` | Main page background |
| Sage green | `#8BAF91` | Secondary accents and supporting surfaces |
| Sunset orange | `#E99A61` | Small highlights and attention accents |
| Charcoal | `#303A32` | Main body text |
| White | `#FFFFFF` | Cards and contrast surfaces |

The values are design starting points. The implementation may refine them while preserving the overall character and contrast.

### Typography

- Use a distinctive but readable heading typeface.
- Use a highly legible body typeface for times and schedule descriptions.
- Establish a consistent type scale.
- Avoid overly decorative fonts for schedule details.
- Ensure time labels remain easy to scan on small screens.

### Shapes and surfaces

- Use rounded cards and image corners consistently.
- Use subtle shadows or borders rather than heavy effects.
- Use generous whitespace.
- Use restrained transitions and micro-interactions.
- Avoid excessive gradients, glass effects, animation, or decorative clutter.

## 3. Information architecture and primary navigation

The primary navigation shall be:

1. **Home** — trip introduction and overview.
2. **Itinerary** — daily schedules for Day 0, Day 1, and Day 2.
3. **Destinations** — visual previews of Cebu Safari and SM Seaside.
4. **Travel Essentials** — preparation lists and available travel arrangements.

### Responsive navigation

- Desktop: use a clear top navigation bar.
- Mobile: use a compact navigation pattern that is easy to reach. A bottom navigation may be used if it remains unobtrusive and does not cover content; otherwise use a compact menu.
- Indicate the active section.
- Ensure navigation controls have accessible labels and visible focus states.

Do not add a separate checklist navigation item. Do not add a Memories section to the MVP; it may be considered later.

## 4. Home page

### Purpose

Create an immediate sense of excitement and make the trip easy to understand at a glance.

### Recommended content order

1. Header and primary navigation.
2. Large destination-led hero section.
3. Trip title: **Cebu Adventure 2026** or **Our Cebu Adventure**.
4. Trip dates: **December 18–20, 2026**.
5. Short family-oriented introduction.
6. Three-day journey preview:
   - Day 0 — The Adventure Begins.
   - Day 1 — Into the Wild! / Cebu Safari Tour.
   - Day 2 — Fun Before We Go! / SM Seaside Fun Park.
7. Clear call to action to explore the itinerary.
8. Compact travel essentials teaser.

### Hero guidance

- Use a strong Cebu/tropical destination image.
- Keep the title and trip dates readable over or beside the image.
- Use a subtle overlay if text sits on photography.
- Avoid a countdown unless it can be implemented accurately and its value is clear. A countdown is optional, not required for the MVP.

## 5. Itinerary experience

### Daily introduction

Each day should begin with:

- Day number and date.
- A memorable but accurate title.
- A short introduction.
- A destination image when relevant.

Suggested day titles:

| Day | Date | Title |
|---|---|---|
| Day 0 | December 18 | The Adventure Begins! |
| Day 1 | December 19 | Into the Wild! |
| Day 2 | December 20 | Fun Before We Go! |

### Timeline layout

Use a chronological vertical timeline for the detailed schedule.

Each timeline item should contain:

- Clearly visible time.
- Activity name.
- Short explanation or arrangement.
- Optional category icon (transport, meal, activity, accommodation, ferry).
- Optional label for important or optional events.

### Visual hierarchy

- Give main activities larger or featured cards.
- Use normal timeline entries for routine transitions and meals.
- Give ferry departure and major travel events strong emphasis.
- Mark optional activities with a clear “Optional” label.
- Do not make every activity look equally prominent.

### Content fidelity

Engaging titles and short descriptions may be added, but do not change actual times, arrangements, or meaning. Do not invent missing details.

## 6. Destination previews

Create visually appealing destination sections or cards for:

### Cebu Safari
- Use a representative image of the safari park or wildlife.
- Explain that this is the main Day 1 activity.
- Do not imply that specific animal encounters, shows, rides, or inclusions are guaranteed unless confirmed.

### SM Seaside Fun Park
- Use a representative image of SM Seaside or the relevant Fun Park area.
- Explain that this is the main Day 2 activity.
- Do not invent attraction names or operating details.

Destination cards should be visual and concise, with a clear link to the relevant itinerary day.

## 7. Travel Essentials

Present practical information in organized, readable groups:

- What to bring.
- Booking and ticket preparations.
- Family responsibilities.
- Ferry and transportation schedule.
- Accommodation-related arrangements.
- Meal arrangements.

These are informational lists, not interactive checklists. Do not display checkboxes, task completion states, progress bars, or completion percentages.

If details are not available, show only the supplied information or omit the field. Do not use fabricated booking details or placeholder values that could be mistaken for real information.

## 8. Imagery and media

- Use high-quality, relevant Cebu and destination imagery.
- Prefer landscape photography for hero and destination banners.
- Use consistent image ratios for cards.
- Optimize images for mobile loading.
- Provide descriptive alt text for meaningful images.
- Use a fallback treatment if an image is unavailable.
- Verify that selected assets are suitable for public website use and have appropriate usage rights.
- Do not use images that falsely suggest a confirmed booking, exact accommodation, or guaranteed attraction.

## 9. Responsive behavior

### Mobile

- Single-column layout.
- Compact header and easy-to-reach navigation.
- Full-width hero and destination imagery.
- Timeline optimized for narrow screens.
- Time labels and activity descriptions must remain readable.
- Avoid tiny controls, dense multi-column layouts, and horizontal scrolling.

### Tablet

- Use available width without stretching text excessively.
- Keep cards and timeline entries comfortably spaced.
- Navigation may remain horizontal if it fits.

### Desktop

- Center the content within a readable maximum width.
- Use a spacious hero section.
- Use horizontal top navigation.
- Use a wider timeline layout with strong alignment between time and activity.
- Use multi-column destination previews where appropriate.

## 10. Motion and interaction

- Use subtle hover and focus feedback.
- Use restrained entrance transitions where they improve the experience.
- Respect reduced-motion preferences.
- Do not use distracting continuous animations.
- Ensure all content is accessible without requiring animation.

## 11. Print experience

- Provide a print action.
- Hide site navigation and decorative controls when printing.
- Keep all itinerary days in chronological order.
- Use ink-conscious styling.
- Preserve readable text and avoid splitting activity cards where practical.

## 12. Avoid

- Checklist or task-management dashboards.
- Checkboxes and completion percentages.
- Admin-dashboard visual language.
- Excessive decorative animations.
- Overcrowded cards.
- Long paragraphs where short schedule notes would work.
- Unverified destination claims or fabricated travel details.
- Navigation that is difficult to use on mobile.
