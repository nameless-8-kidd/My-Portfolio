Shaun Khalira --- Software Developer Portfolio
A responsive personal portfolio presenting Shaun Khalira's selected
software-development work, project case studies, technical interests and
contact information.
What's included
- A homepage introducing the developer and highlighting selected
  projects.
- Three dedicated project case-study pages.
- A featured-project layout for Ticket Forge, with Next Up and Trust
  Bank presented as supporting projects.
- Shared colour-theme controls across the portfolio.
- Responsive navigation and layouts for desktop, tablet and mobile
  screen sizes.
- Screenshot galleries with keyboard-accessible lightbox interactions.
- A downloadable CV and source-code archives.
- Search and social-sharing metadata, plus GitHub Pages deployment
  preparation.
Featured projects
1. Ticket Forge
A Java Swing desktop ticket-booking and management application for
events, movies and transport, accompanied by a customer-facing website.

Technologies: Java 17, Java Swing, JavaScript, HTML and CSS.

The portfolio highlights the administrator dashboard, login and
seat-selection screens. The supplied desktop version uses an in-memory
demonstration store, so records do not persist after the application
closes. Payment and wallet operations are simulated. The desktop
application cannot run inside a standard browser iframe.
2. Next Up
A student academic planner and productivity web application with a local
browser preview.

Technologies: HTML, CSS, JavaScript, Node.js, Progressive Web App
features, IndexedDB and browser storage.

The project is presented with an embedded preview and illustrative cover
artwork. The cover is not an application screenshot. Some optional
AI-assisted functionality requires a separately configured server and
private API key; do not publish secret keys in client-side files.
3. Trust Bank
A Java console-based banking management assignment demonstrating account
and transaction workflows.

Technologies: Java, object-oriented programming, NetBeans IDE and
Apache Ant.

The project is a learning/demo application, not a real banking service.
Its current screenshot evidence is limited and does not demonstrate
every workflow.
Run the portfolio locally
No build step is required for the static portfolio pages.
1. Extract the ZIP archive.
2. Open the WEB DEVELOPMENT PORTFOLIO ASSIGNMENT folder.
3. Open index.html in a modern browser.
For a more reliable local preview, serve the folder through a local
static web server. For example, if Python is installed, open a terminal
in the project folder and run:
python -m http.server 8000
Then visit http://localhost:8000.

The Next Up preview is located at previews/next-up/. It can be opened
through the local server at http://localhost:8000/previews/next-up/.
Main files and folders
WEB DEVELOPMENT PORTFOLIO ASSIGNMENT/
├── index.html                 # Portfolio homepage
├── index.js                   # Homepage interactions
├── style.css                  # Shared visual styling
├── shared-theme.js            # Shared theme controller
├── portfolio-interactions.js  # Project-page interactions
├── next-up.html               # Next Up case study
├── ticket-forge.html          # Ticket Forge case study
├── trust-bank.html            # Trust Bank case study
├── images/                    # Portfolio artwork and screenshots
├── previews/next-up/          # Local Next Up browser preview
├── downloads/                 # CV and project source archives
├── .github/workflows/         # GitHub Pages deployment workflow
├── robots.txt                 # Crawler guidance
├── sitemap.xml.template       # Sitemap template; requires a real site URL
├── DEPLOYMENT-GUIDE.md        # Hosting instructions
└── PORTFOLIO-AUDIT-GROUP*.md  # Iteration and audit notes
Project-section redesign --- Group 15
The homepage Projects section was reorganised into a clearer showcase:
- Ticket Forge is the featured project, with its genuine
  administrator-dashboard capture and a concise list of capabilities.
- Next Up and Trust Bank appear as supporting project cards.
- Project descriptions, platform labels, technology tags and
  case-study links follow a consistent hierarchy.
- The previous horizontally clipped project presentation was replaced
  with a responsive layout.
- Tablet/mobile layout rules and reduced-motion handling were
  included.
The redesign uses existing assets. Illustrative covers are labelled as
artwork and are not represented as genuine software screenshots.
Accessibility and usability
The portfolio includes a skip-to-content link, responsive navigation,
visible keyboard focus styling, descriptive image alternatives, and
keyboard support for the project screenshot lightbox. Reduced-motion
preferences are considered in the styling and interactions.
Deployment
A GitHub Pages workflow is included under .github/workflows/. Follow
DEPLOYMENT-GUIDE.md before publishing. The workflow is deployment
preparation; a successful public deployment has not been confirmed by
this archive.

Before launch:
- Configure GitHub Pages and verify the workflow on the intended
  repository.
- Replace placeholder sitemap values with the final public website
  address.
- Add canonical and social-sharing image URLs only after the public
  domain and hosted images are known.
- Test every page, download, external link, theme control and gallery
  on desktop and mobile.
- Do not commit API keys, passwords or private user data.
Validation status
The Group 15 audit records JavaScript syntax checks, HTML parsing, local
asset/internal-link checks and ZIP integrity checks as passed. Browser
rendering and physical-device testing were not performed as part of that
audit. A static check does not guarantee that every interaction works in
every browser.

See PORTFOLIO-AUDIT-GROUP15.md for the specific changes and
limitations recorded for this iteration.
Contact
Shaun Khalira Phiri
Email: shaunkhalira74@gmail.com
GitHub: https://github.com/nameless-8-kidd\
LinkedIn: https://www.linkedin.com/in/shaun-khalira-2a2879404
© Shaun Khalira. Portfolio project and source materials are provided for
demonstration and review.
