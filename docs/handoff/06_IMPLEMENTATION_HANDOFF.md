# Implementation Handoff — Instructions for the AI Coding Agent

## 1. Your role

Act as the implementation engineer responsible for turning the approved Cebu Adventure 2026 requirements and UI/UX direction into a working, responsive static website suitable for GitHub Pages.

Do not treat the documents as a request to build a checklist application. This is a visual travel itinerary and family-trip experience.

## 2. Mandatory reading order

Read the documents in this order before implementation:

1. `README.md` — understand the package and source-of-truth rules.
2. `01_PROJECT_BRIEF.md` — understand the objective, audience, and scope.
3. `02_FUNCTIONAL_REQUIREMENTS.md` — understand required capabilities.
4. `03_NON_FUNCTIONAL_REQUIREMENTS.md` — understand quality and hosting constraints.
5. `04_UI_UX_DESIGN_GUIDELINES.md` — understand the expected experience and visual system.
6. `05_CONTENT_AND_ASSET_GUIDE.md` — use the correct itinerary and asset guidance.
7. `06_IMPLEMENTATION_HANDOFF.md` — follow the execution and review process.

## 3. Execution workflow

### Phase 1 — Inspect and understand

Before changing files:

- Inspect the existing repository structure.
- Identify the current framework, package manager, scripts, and deployment configuration.
- Check whether the repository already contains a website or reusable components.
- Identify the GitHub Pages deployment approach and whether a project-site base path is required.
- Review existing project instructions such as `AGENTS.md`, `CLAUDE.md`, or equivalent files if present.
- Do not delete or replace existing project files without understanding their purpose.

**Deliverable:** A concise repository assessment describing the existing setup, relevant files, deployment considerations, and any blockers.

### Phase 2 — Requirements and design plan

Prepare an implementation plan that maps the requirements to the proposed pages and components.

The plan should identify:

- Page/section structure.
- Primary navigation behavior on desktop and mobile.
- Homepage and hero composition.
- Daily timeline structure.
- Destination preview presentation.
- Travel Essentials content structure.
- Image assets needed and their proposed sources.
- Responsive behavior.
- Print behavior.
- Build and GitHub Pages verification approach.

Call out any ambiguity or missing information. Do not invent travel details to fill gaps.

**Human review gate:** Present the plan and any significant visual or structural decisions for approval before broad implementation. If the user has already explicitly approved the same decisions in the active conversation, do not ask them to approve them again.

### Phase 3 — Implement the MVP

After the plan is approved:

- Implement the site using the existing repository conventions where practical.
- Build the four primary navigation sections: Home, Itinerary, Destinations, and Travel Essentials.
- Implement the daily schedule as a chronological vertical timeline.
- Use the supplied dates, times, and arrangements exactly.
- Use grouped informational lists for preparation content.
- Do not add checkboxes, completion indicators, progress bars, task states, or checklist synchronization.
- Use reusable components and maintainable content structures.
- Implement responsive layouts.
- Add print-friendly styling and a print action.
- Add suitable image assets with verified usage rights, or use clearly intentional visual fallbacks.
- Keep dependencies minimal.

### Phase 4 — Validate

Run the repository's available checks, such as:

- Install dependencies using the repository's documented package manager, if needed.
- Run linting and type checks if configured.
- Run the production build.
- Preview the site locally.
- Check the site at narrow mobile, tablet, and desktop widths.
- Test all navigation links and itinerary anchors.
- Verify the schedule against `05_CONTENT_AND_ASSET_GUIDE.md`.
- Check that no checklist/task-management UI has been introduced.
- Test print output.
- Verify image loading and fallback behavior.
- Verify GitHub Pages asset paths and project-site base path.

Do not claim a check passed unless it was actually run.

### Phase 5 — Report and prepare deployment

Provide a concise implementation report containing:

- What was implemented.
- Important files added or changed.
- Build and test commands run, with results.
- Any known limitations or missing assets.
- How to run locally.
- How GitHub Pages deployment is configured.
- Any remaining manual steps.

Do not publish, change repository settings, or push commits unless the user has explicitly authorized those actions.

## 4. Human involvement

The human owner is responsible for approving material product and visual decisions and confirming travel details that were not supplied.

Ask for human input when:

- A missing travel detail would otherwise require invention.
- A proposed change alters the itinerary, scope, or user experience.
- A required asset has licensing or authenticity uncertainty.
- A repository or deployment change could affect existing project behavior.
- A decision has meaningful trade-offs that cannot be resolved from the documents.

Do not interrupt the user for routine implementation details that can be safely decided from the requirements.

## 5. Definition of done

The MVP is ready for owner review when:

- The website builds successfully.
- The public-facing pages and navigation are implemented.
- All three itinerary days contain the correct supplied schedule.
- Preparation information is presented as informational lists, not interactive checklists.
- The visual direction follows the Tropical Family Adventure guidelines.
- Mobile, tablet, and desktop layouts are usable.
- Print output is readable.
- GitHub Pages deployment configuration is documented and verified as far as the available environment allows.
- The implementation report identifies any remaining work.

## 6. Guardrails

- Do not reinterpret the project as a checklist application.
- Do not add backend services, databases, authentication, or user tracking.
- Do not invent bookings, addresses, times, attractions, or travel arrangements.
- Do not replace the repository's framework without a demonstrated need and owner approval.
- Do not remove existing project instructions or unrelated files.
- Do not claim GitHub Pages deployment is live unless it has been verified.
- Preserve the requirements and report any conflicts rather than silently ignoring them.
