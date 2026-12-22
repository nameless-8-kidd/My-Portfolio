# Portfolio Audit — Group 14

## Scope
Prepared the portfolio for public hosting and the final URL-dependent SEO work, preserving the Group 13 site and its project evidence.

## Improvements
- Added a GitHub Pages Actions workflow that publishes the portfolio folder on pushes to `main` and supports manual deployment.
- Added `.gitignore` for local/editor output, dependency folders, logs and environment files.
- Added `.nojekyll` for static-site publishing compatibility.
- Documented the public website structure and the four entry pages.
- Added `sitemap.xml.template` with clearly marked placeholder URLs; it must not be published unchanged.
- Added a deployment guide with repository setup, Pages configuration, post-deployment checks and URL-dependent SEO steps.
- Kept canonical URLs and sitemap URLs unassigned until a permanent public URL is verified.

## Validation and limitations
- Workflow YAML and paths were inspected for consistency with the archive layout.
- The portfolio folder is the configured upload artifact path.
- Live GitHub Actions deployment, repository permissions, public URL, custom-domain DNS, Google indexing and real-device checks have not been run or verified.
- No live URL, canonical URL, sitemap host or social preview image URL has been invented.
