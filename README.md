# Toriqul Islam — Developer Portfolio

Personal software engineering portfolio of **Toriqul Islam**, Computer Science & Engineering undergraduate at **American International University-Bangladesh (AIUB)**, majoring in **Software Engineering** with a minor in **AI/Data Science**.

- **Repository:** [github.com/tro1q/Toriquls_portfolio](https://github.com/tro1q/Toriquls_portfolio)
- **Live Site (GitHub Pages):** `https://tro1q.github.io/Toriquls_portfolio/` *(once GitHub Pages is enabled in repository settings)*
- **Resume:** [assets/resume/Toriqul-Islam-Resume.pdf](assets/resume/Toriqul-Islam-Resume.pdf)

---

## Key Features

- **Light & Dark Theme Toggle:** Respects system `prefers-color-scheme`, persists preference safely in `localStorage`, and initializes before first paint to prevent theme flash.
- **Responsive Multi-Section Layout:** Clean navigation across **Home**, **About**, **Education**, **Skills**, **Projects**, **Experience**, and **Contact**, with a collapsible mobile navigation drawer and scroll-spy active section highlighting.
- **Interactive Project Showcase:** Category filters (`All Projects`, `Full-Stack & Web`, `AI & Backend Systems`, `Desktop & Database`), 6 featured engineering projects, 3 foundational JavaScript/frontend builds, and an accessible `<dialog>` details modal.
- **Static-Safe Contact Workflow:** One-click email copy (`toriqul6812@gmail.com`), direct social links, and a client-side validated `mailto:` message composer (no fake submission toasts or insecure third-party form scripts).
- **Zero-Dependency Performance:** Pure semantic HTML5, modular CSS, and Vanilla JavaScript—no build step, runtime framework overhead, or external CDN dependencies.

---

## Highlighted Projects

### Featured Engineering Projects

| Project | Stack | Context |
| --- | --- | --- |
| **AI-Powered Interview Preparation Platform** | React, Vite, Node.js, Express.js, MongoDB, AI/LLM Integration | Full-stack web application generating tailored interview reports and resume summaries |
| **Night Watch — Stateful Transaction Decision Engine** | Node.js, JavaScript, HTTP, Deterministic Rule Engine, Automated Testing | RUET CSE Fest 2K27 Byte City AI Hackathon (Mission 01) |
| **ClubKit — University Club Management System** | HTML, CSS, Vanilla JavaScript | Role-based university club workflows (member, executive, coordinator, treasurer) |
| **GridWise — Campus Microgrid Optimizer** | Python, AI/LLM Integration, Optimization | BUP CSE Fest 2026 Hackathon 24-hour energy dispatch optimizer |
| **Gym Management System** | C#/.NET, SQL, OOP | Database-driven desktop app for members, billing, attendance, and staff records |
| **Shop Management System** | Java, Java Swing, OOP | Desktop inventory and sales app with automatic profit/loss calculation and stock alerts |

### Foundational Web & JavaScript Projects

| Project | Stack | Focus |
| --- | --- | --- |
| **Tic-Tac-Toe Game** | JavaScript, DOM, HTML5, CSS3 | Turn state management and win/draw detection |
| **Rock Paper Scissors** | HTML5, CSS3, JavaScript | Event-driven interaction and live score tracking |
| **Amazon Homepage UI Clone** | HTML5, CSS3, Flexbox | Multi-column responsive e-commerce layout practice |

---

## Architecture & SADP Principles

The codebase applies Software Architecture and Design Principles (SADP) in a lightweight static structure:

```text
Toriquls_portfolio/
├── index.html                          # Semantic markup, SEO & Open Graph tags, strict CSP
├── README.md                           # Project documentation and deployment guide
├── .nojekyll                           # Disables Jekyll processing on GitHub Pages
├── .gitignore                          # Excludes local archive/ and OS metadata files
├── css/
│   ├── tokens.css                      # Light & dark theme design tokens, typography, spacing
│   ├── base.css                        # CSS reset, focus rings, skip link, reduced-motion rules
│   ├── components.css                  # Header, nav drawer, buttons, tags, cards, modal, forms
│   └── sections.css                    # Section grids and desktop/tablet/mobile breakpoints
├── js/
│   ├── theme-init.js                   # Synchronous <head> theme initialization
│   ├── data/
│   │   └── portfolioData.js            # Deeply frozen structured skills and project catalog
│   ├── utils/
│   │   └── dom.js                      # Safe DOM builders (textContent only, HTTPS validation)
│   ├── components/
│   │   ├── themeManager.js             # Theme toggle & system preference listener
│   │   ├── navigation.js               # Mobile menu drawer & IntersectionObserver scroll-spy
│   │   ├── skillsRenderer.js           # Categorized skills renderer
│   │   ├── projectRenderer.js          # Project cards, category filter, and <dialog> modal
│   │   ├── contactForm.js              # Input sanitization, validation, mailto composer, copy email
│   │   └── revealObserver.js           # Scroll reveal respecting prefers-reduced-motion
│   └── main.js                         # Application bootstrapper
└── assets/
    ├── images/                         # Optimized portrait, campus/workshop photos, screenshots, SVG diagrams, favicon
    └── resume/
        └── Toriqul-Islam-Resume.pdf    # Downloadable CV
```

- **Separation of Concerns:** Structure (`index.html`), presentation (`css/`), frozen data (`js/data/portfolioData.js`), DOM utilities (`js/utils/dom.js`), and UI modules (`js/components/`) are cleanly separated.
- **Single Responsibility & Modularity:** Each JavaScript module handles one specific responsibility.
- **DRY Styling:** Shared design tokens in `css/tokens.css` and reusable UI primitives in `css/components.css` keep light and dark themes consistent without duplicated styles.

---

## Security & Accessibility Highlights

- **Strict Content Security Policy (CSP):** `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:;` — zero inline scripts, zero inline event handlers, and zero inline `style="..."` attributes.
- **XSS-Safe DOM Manipulation:** All dynamic nodes are built via `document.createElement` and `textContent` (`innerHTML` is never used).
- **Safe Links & Inputs:** External links enforce HTTPS with `rel="noopener noreferrer"`, `<meta name="referrer" content="strict-origin-when-cross-origin">` is configured, and form fields sanitize control characters and validate input formats before opening `mailto:`.
- **Accessibility & Performance:** Skip-to-content link, semantic heading hierarchy, `:focus-visible` keyboard outlines, `prefers-reduced-motion` support, explicit image dimensions, and `loading="lazy"` for below-the-fold media.

---

## Local Preview

Start a local static web server from the repository root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/` in your browser (or open `index.html` with the **Live Server** extension in VS Code).

---

## Deploying on GitHub Pages

1. Open the repository on GitHub: [`tro1q/Toriquls_portfolio`](https://github.com/tro1q/Toriquls_portfolio).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/ (root)`
4. Click **Save**.
5. After ~1–2 minutes, GitHub Pages will publish the live site at `https://tro1q.github.io/Toriquls_portfolio/`.

---

## Contact

- **Email:** [toriqul6812@gmail.com](mailto:toriqul6812@gmail.com)
- **GitHub:** [github.com/tro1q](https://github.com/tro1q)
- **LinkedIn:** [linkedin.com/in/toriqul-islam-8915072bb](https://www.linkedin.com/in/toriqul-islam-8915072bb/)
- **Instagram:** [instagram.com/toriq_islm](https://www.instagram.com/toriq_islm/)
