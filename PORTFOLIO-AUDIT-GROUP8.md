# Group 8 — Final portfolio quality audit

## Scope
Reviewed the homepage (`index.html`), all three project case-study pages, shared styles and scripts, local project previews, source-download paths, and the portfolio README. This is a source-level audit; it is not a claim of browser, device-lab, Lighthouse, or live-host testing.

## Improvements in this group
- Added consistent social-sharing card metadata to the homepage and each project case-study page.
- Added page-specific Open Graph titles and descriptions for Next Up, Ticket Forge, and Trust Bank so shared project links describe the correct project.
- Kept social image and canonical URL fields unset because no permanent public domain or hosted image URL has been provided. Placeholder URLs would produce broken previews and misleading canonical signals.
- Preserved the existing truthful project limitations, genuine screenshots, local Next Up preview, source archives, theme system, responsive styling, and accessibility interactions.

## Content and accuracy checks
- Next Up is presented as a browser-based student planner. Its AI capability is not represented as active in the static preview and requires its optional server and private API key.
- Ticket Forge is described as a Java Swing desktop project; its browser page is a case study, not an executable desktop preview. Payment/wallet actions and in-memory storage limitations remain disclosed.
- Trust Bank is described as an educational console assignment, not a real banking service.
- Project artwork is distinguished from genuine application screenshots in the README.

## Deployment checklist — still required
1. Choose and configure the permanent public domain and HTTPS hosting.
2. Add canonical URLs for the homepage and three project pages using that real domain.
3. Add a real, publicly hosted social preview image and then set `og:image` / `twitter:image` with its absolute URL.
4. Add `sitemap.xml` with the real public page URLs and update `robots.txt` with the real sitemap URL.
5. Verify the deployed pages with browser testing at mobile, tablet and desktop widths; test keyboard-only navigation, theme persistence, screenshot dialog, contact copy action, source downloads and Next Up preview.
6. Run Lighthouse or equivalent performance/accessibility checks on the deployed site and address measured findings.
7. Confirm all external profile links and contact details before publishing.

## Validation status
- HTML documents parsed and local file references checked after the Group 8 changes.
- JavaScript syntax checks run for `index.js`, `shared-theme.js`, and `portfolio-interactions.js`.
- Browser rendering, real-device behaviour, live SEO indexing, social crawler previews, and performance scores have not been verified in this environment.
