# GitHub Pages deployment and public SEO setup

## Current publishing layout

The website is a static HTML/CSS/JavaScript portfolio. The four public entry pages are:

- `index.html` — homepage
- `next-up.html` — Next Up case study
- `ticket-forge.html` — Ticket Forge case study
- `trust-bank.html` — Trust Bank case study

The GitHub Actions workflow at `.github/workflows/deploy-pages.yml` publishes this portfolio folder from the repository when code is pushed to `main`, or when the workflow is manually started.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio. A repository named `nameless-8-kidd.github.io` can support a user-site URL if that exact GitHub username is the account owner; otherwise use a normal repository and its project-site URL.
2. Put the supplied portfolio folder at the repository path `group3_work/WEB DEVELOPMENT PORTFOLIO ASSIGNMENT/`. Keep the `.github/workflows/deploy-pages.yml` file at the repository root (move/copy it there if the folder is being uploaded into an existing repository).
3. Commit and push the files to the `main` branch.
4. In the repository settings, open **Pages** and set the build/deployment source to **GitHub Actions**.
5. Open the **Actions** tab and check that “Deploy portfolio to GitHub Pages” completes successfully.
6. Open the published URL shown by the deployment job. Check the homepage and each project page, downloads, screenshots, theme selector, lightbox, and Next Up preview.
7. Record the exact public URL and confirm it loads in a private/incognito browser window before adding canonical URLs or sitemap entries.

If the workflow is moved to repository root and the portfolio folder is moved to a different path, update the `path` value in the workflow to match the actual location.

## Public URL and SEO finalisation

A permanent public domain has not yet been supplied or verified. Therefore canonical links, `og:url`, `og:image`, and a production sitemap have intentionally not been invented.

After deployment:

1. Replace `example.invalid` in `sitemap.xml.template` with the exact HTTPS public site URL and save as `sitemap.xml`.
2. Add the sitemap URL to `robots.txt` using the exact public URL, for example `Sitemap: https://YOUR-VERIFIED-DOMAIN/sitemap.xml`.
3. Add a canonical link and matching `og:url` to each of the four HTML pages using their exact deployed URLs.
4. Only add `og:image` / `twitter:image` after selecting a stable, publicly accessible image URL and checking it loads without authentication.
5. Submit the verified sitemap in Google Search Console if desired. Submission does not guarantee indexing or ranking.

## Launch verification checklist

- [ ] HTTPS public URL loads successfully.
- [ ] Homepage, Next Up, Ticket Forge and Trust Bank pages load directly.
- [ ] Internal navigation and browser back/forward work.
- [ ] All images, CSS, JavaScript, fonts and downloadable files load.
- [ ] Theme switching and persistence work across pages.
- [ ] Screenshot lightbox opens, closes, and supports keyboard controls.
- [ ] Next Up preview and standalone preview link work on the deployed host.
- [ ] Ticket Forge and Trust Bank are described as desktop/console projects, not browser apps.
- [ ] No private keys, credentials, `.env` files or personal sensitive data are committed.
- [ ] Mobile and tablet layouts are checked on real devices or browser emulation.
- [ ] Sitemap uses only the verified public URLs and returns valid XML.
- [ ] `robots.txt` references the deployed sitemap.
- [ ] Canonical and social metadata use the exact public URLs.
- [ ] CV and project source downloads work.

## Important limitations

The GitHub Pages workflow is prepared but has not been run against a live repository. Deployment, domain ownership, external links, search indexing and real-device behaviour are not claimed as verified. The optional Next Up AI server is not hosted by this static portfolio deployment and requires separate server hosting and private key configuration.
