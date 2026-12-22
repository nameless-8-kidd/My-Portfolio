# Shaun Khalira — Software Developer Portfolio

This portfolio presents three software projects and their current implementation evidence:

1. **Next Up** — a student academic planner with an interactive browser preview.
2. **Ticket Forge** — a Java Swing desktop ticket-booking and management application for events, movies and transport.
3. **Trust Bank** — an educational, console-based Java banking management assignment.

The portfolio includes project case studies, selected application captures, source-archive downloads, a CV download, responsive layouts and a shared colour-theme system.

## Opening the portfolio

Open `index.html` in a modern browser. For the most reliable local experience, start a static web server from the portfolio folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project previews and evidence

### Next Up

The `next-up.html` case study contains an embedded browser preview of the supplied frontend and a link to open the preview separately. The project artwork is an illustration, not a screenshot of the running application. **No genuine Next Up application screenshots are currently included.** The browser preview demonstrates the supplied frontend only; AI-assisted functionality requires the optional Node.js server and a privately configured API key.

The sign-in/registration flow is a local demonstration gate, not secure multi-user authentication.

### Ticket Forge

Ticket Forge is a Java Swing desktop application and cannot run inside a standard browser iframe. Its case-study gallery currently contains three distinct application views:

- Login screen (`images/screenshots/ticket-forge-login.png`).
- Administrator dashboard (`images/screenshots/ticket-forge-admin-dashboard.png`).
- Seat-selection screen (`images/screenshots/ticket-forge-seat-selection.png`).

The homepage project card also uses the administrator-dashboard capture. The additional `ticket-forge-live.png` file is retained in the screenshot assets; the case-study gallery focuses on the three views listed above. Further genuine captures of listing management, venue configuration and digital tickets would broaden the evidence.

The supplied version describes an in-memory demonstration store, so records do not persist after the application closes. Payment and wallet operations are simulated.

### Trust Bank

Trust Bank is a console-based Java assignment and has no browser live preview. The case-study hero and homepage card now use clearly labelled illustrative project artwork so the same opening-menu screenshot is not repeated as decorative imagery. The genuine evidence gallery contains the supplied opening-menu and invalid-menu-choice captures:

- `images/screenshots/trust-bank-console.png` — supplied opening-menu capture, retained as an asset but not repeated as the hero/card artwork.
- `images/screenshots/trust-bank-clean.png` — supplied opening-menu capture, retained as an asset but not repeated as the hero/card artwork.
- `images/screenshots/trust-bank-live_001.png` — invalid-menu-choice feedback.

The current gallery still needs distinct genuine captures of account registration/login, balance enquiry, deposits, withdrawals, transfers and transaction history. The project uses demonstration data and in-memory assignment logic; it is not a real banking service.

## Project artwork and screenshots

The `project-nextup.svg`, `project-ticketforge.svg` and `project-banking.svg` files are portfolio illustrations, not application screenshots. The `images/screenshots/` folder contains the supplied application captures. Screenshots are not generated or presented as evidence of functionality that has not been demonstrated.

## Source downloads

The `downloads/` folder contains the supplied source archives for Next Up, Ticket Forge and the Banking System assignment, together with the portfolio CV document.

## Shared colour themes

The homepage theme selector and the compact selectors on the project pages use the same four palettes and shared `portfolioTheme` browser-storage preference. A theme selected on one page is reused on the other portfolio pages in the same browser. Open tabs also synchronise when the saved preference changes.

## Development history

### Group 1 — Professional homepage and branding

Introduced the professional developer identity, initials-based profile panel, clear project/CV/contact calls to action, profile facts, updated metadata and responsive homepage styling. The initials-based panel is not presented as a personal photograph.

### Group 2 — Project case studies

Expanded the Ticket Forge and Trust Bank pages with project context, approach, workflows, engineering focus and implementation scope. Preserved the supplied authentic screenshots and source downloads.

### Group 3 — Centralised theme system

Standardised the four colour palettes, shared saved preference, validation and fallback behaviour, selected-state accessibility feedback, cross-tab synchronisation and theme-control focus/hover/reduced-motion states.

### Group 4 — Responsive refinement

Refined tablet and mobile layouts, navigation wrapping, project heroes, information and workflow layouts, screenshot sizing, previews and narrow-screen text/control behaviour.

### Group 5 — Interaction and accessibility

Added the project screenshot lightbox, keyboard navigation, close controls, full-size screenshot fallbacks, skip-to-content links and dialog/focus/reduced-motion refinements.

### Group 6 — Professional finishing

Added previous/next project navigation and an accessible copy-email action, with refinements to project switching and mobile presentation.

### Group 7 — Performance and search visibility

Added crawler directives, factual Person structured data, asynchronous image decoding and appropriate image loading priorities. A canonical URL, public social-sharing image URL and sitemap were not added because a permanent public domain and hosted image URL have not been supplied.

### Group 8 — Sharing metadata and quality audit

Added project-specific Open Graph and Twitter summary metadata and homepage Twitter summary metadata. Recorded the audit scope and deployment checklist without inventing public URLs or performance results.

### Group 9 — Project-section refinement

Reworked homepage project cards with consistent project numbering, descriptions, technology tags and platform labels. Promoted the Ticket Forge administrator-dashboard capture and clarified browser, desktop and console project formats.

### Group 10 — Project screenshot evidence

Refined screenshot selection and presentation, removed repeated hero/gallery captures, retained distinct Ticket Forge evidence, clarified the Next Up preview/artwork distinction and documented the remaining screenshot gaps. See `PORTFOLIO-AUDIT-GROUP10.md`.

### Group 11 — Documentation accuracy cleanup

Replaced conflicting legacy screenshot descriptions with one current evidence inventory for each project. Clarified which visuals are illustrations, which are genuine application captures, where the homepage reuses a project screenshot, and which project workflows still need genuine evidence. No application functionality or screenshot evidence was fabricated as part of this documentation-only update.

## Validation and limitations

Previous group audits record JavaScript syntax checks, HTML parsing and local asset/reference checks. These checks do not prove that every interaction works in a browser or on every device. Browser rendering, real-device responsive testing, live external-link verification, Lighthouse scoring, public search indexing and social-crawler previews have not been confirmed in this environment. Refer to the individual `PORTFOLIO-AUDIT-GROUP*.md` files for the scope and limitations of each audit.


### Group 12 — Screenshot evidence presentation refinement

The Trust Bank homepage card and case-study hero now use the labelled illustrative project cover instead of repeating near-identical opening-menu screenshots. The actual supplied console captures remain identified as evidence, and the documentation explicitly records which workflows still need genuine captures. No screenshots were generated or altered to imply unverified application behaviour.


## Group 13 — Responsive and interaction quality pass

- Added defensive media sizing so images, videos and embedded previews cannot exceed their containing layout.
- Improved narrow-screen screenshot gallery spacing, caption sizing and technology-tag wrapping.
- Added safer wrapping for long code, project links and technology labels.
- Improved scroll positioning and reduced-motion handling.
- Preserved the existing visual direction, theme system and project content.
- Validation was static; actual browser/device rendering and Lighthouse measurements were not available in this run.

## Public hosting and deployment preparation (Group 14)

The portfolio is prepared for GitHub Pages through `.github/workflows/deploy-pages.yml`. See `DEPLOYMENT-GUIDE.md` for repository setup, deployment steps and launch checks. The workflow is prepared but has not been executed against a live repository. `sitemap.xml.template` is a template only: replace its placeholder URLs with the verified public URL and save it as `sitemap.xml` only after deployment. Canonical URLs and production sitemap references remain pending a confirmed permanent domain.
