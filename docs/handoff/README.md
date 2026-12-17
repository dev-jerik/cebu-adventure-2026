# Cebu Adventure 2026 — Website Handoff Package

## Purpose

This package defines the requirements, design direction, content, and implementation handoff instructions for a public, responsive Cebu family-itinerary website hosted on GitHub Pages.

The website is an **experience-oriented travel itinerary**, not a checklist application or task-management tool. Its purpose is to build excitement before the trip and help family members understand the schedule while travelling.

## Package contents

| File | Purpose | Primary audience |
|---|---|---|
| `01_PROJECT_BRIEF.md` | Project purpose, scope, audience, and boundaries | Human + AI agent |
| `02_FUNCTIONAL_REQUIREMENTS.md` | Observable website capabilities | AI agent + reviewer |
| `03_NON_FUNCTIONAL_REQUIREMENTS.md` | Quality, compatibility, accessibility, and hosting expectations | AI agent + reviewer |
| `04_UI_UX_DESIGN_GUIDELINES.md` | Visual direction, page structure, navigation, and responsive behavior | Designer + AI agent |
| `05_CONTENT_AND_ASSET_GUIDE.md` | Approved itinerary content and image/content guidance | AI agent |
| `06_IMPLEMENTATION_HANDOFF.md` | Required reading order, execution phases, review gates, and acceptance workflow | AI agent |
| `07_DISCORD_HANDOFF_MESSAGE.md` | Ready-to-send message for the Discord implementation channel | User |

## Source of truth and precedence

1. The supplied itinerary in `05_CONTENT_AND_ASSET_GUIDE.md` is the source of truth for dates, times, activities, and arrangements.
2. `02_FUNCTIONAL_REQUIREMENTS.md` defines what the website must do.
3. `03_NON_FUNCTIONAL_REQUIREMENTS.md` defines how well it must work.
4. `04_UI_UX_DESIGN_GUIDELINES.md` defines the intended experience and visual direction.
5. `06_IMPLEMENTATION_HANDOFF.md` defines how the AI agent should execute the work.

If a design suggestion conflicts with the actual itinerary, preserve the itinerary. If a technical choice is not specified, inspect the existing repository and choose the simplest maintainable approach compatible with GitHub Pages.

## Important product decisions

- Public website; no login or account creation.
- Static hosting through GitHub Pages.
- Responsive desktop, tablet, and mobile layouts.
- Travel-story / destination-led presentation.
- The primary navigation is **Home, Itinerary, Destinations, Travel Essentials**.
- Daily schedules use a chronological vertical timeline.
- Preparation information is presented as readable grouped lists, **not interactive checkboxes**.
- No completion percentages, task tracking, checklist state, or shared task synchronization.
- No backend or database for the MVP.
- “Our Memories” may be considered a future enhancement, but is not part of the MVP unless explicitly approved.

## How to use this package

Upload the ZIP to the appropriate Discord channel. Then send the message in `07_DISCORD_HANDOFF_MESSAGE.md`. The AI agent should read the documents in the order defined in `06_IMPLEMENTATION_HANDOFF.md`, inspect the repository, and report its proposed implementation plan before making broad changes.
