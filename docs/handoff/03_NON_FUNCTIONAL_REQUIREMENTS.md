# Non-Functional Requirements — Cebu Adventure 2026

## NFR-01 — Responsive design

- The website shall support mobile phones, tablets, laptops, and desktop screens.
- Layouts shall adapt to viewport size without requiring horizontal scrolling under normal conditions.
- Text, images, navigation, and activity cards shall resize or reflow appropriately.
- Touch targets shall be comfortable to use on mobile devices.
- The mobile experience shall be treated as a first-class layout, not merely a compressed desktop layout.

## NFR-02 — Usability and experience

- The website shall be understandable to visitors with limited technical experience.
- The trip dates, day titles, activity times, and important travel events shall be easy to locate.
- Content shall use a clear visual hierarchy and concise descriptions.
- Decorative elements shall not compete with schedule readability.
- The website shall feel welcoming, exciting, and family-oriented without becoming visually cluttered.
- The detailed itinerary shall remain practical to use while travelling.

## NFR-03 — Accessibility

- Text and interface elements shall have sufficient color contrast.
- Images shall have meaningful alternative text when they convey information.
- Decorative images shall use appropriate empty alternative text.
- Interactive controls and navigation shall be keyboard accessible.
- Focus indicators shall be visible.
- Semantic headings and landmarks shall be used appropriately.
- Information shall not be communicated by color alone.

## NFR-04 — Performance

- Pages shall load efficiently on typical mobile connections.
- Images shall be optimized and appropriately sized for their display dimensions.
- The implementation shall avoid unnecessary scripts, large libraries, and third-party dependencies.
- Content shall remain readable if non-essential images fail to load.
- Navigation and page interactions shall respond promptly.

## NFR-05 — Browser compatibility

- The website shall support current versions of Chrome, Safari, Firefox, and Microsoft Edge.
- Layout and core navigation shall behave consistently across supported browsers.
- The implementation shall use broadly supported web platform capabilities or provide graceful fallbacks.

## NFR-06 — GitHub Pages compatibility

- The website shall be deployable to GitHub Pages as a static website.
- The implementation shall account for the GitHub Pages project-site base path where applicable.
- Internal links and asset paths shall work when deployed under a repository subpath, not only at the domain root.
- The site shall use HTTPS through GitHub Pages.
- The deployment process shall be documented in the repository.

## NFR-07 — Reliability

- Direct navigation to supported pages or sections shall work after refresh.
- Missing optional content shall not break page rendering.
- Broken or unavailable images shall not make the itinerary unusable.
- The website shall not depend on a backend service to display the itinerary.

## NFR-08 — Privacy and security

- The website shall not collect visitor personal information in the MVP.
- No authentication, visitor tracking, or analytics shall be introduced unless separately approved.
- Secrets, API keys, booking credentials, and private identifiers shall never be committed to the public repository.
- External resources shall be limited to reputable sources and used only when necessary.

## NFR-09 — Maintainability

- Code and content shall be organized into understandable, focused modules or files.
- Repeated UI patterns shall be reusable where appropriate.
- Styling shall be consistent and maintainable.
- The project shall include concise instructions for local development, build, and GitHub Pages deployment.
- Avoid overengineering for a small static itinerary website.

## NFR-10 — Print quality

- Printed pages shall use readable typography and spacing.
- Backgrounds and decorative imagery shall not consume excessive ink.
- Navigation and non-essential controls shall be hidden in print output.
- Daily schedules shall remain in a sensible reading order.
