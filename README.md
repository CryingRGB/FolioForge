# Folio Forge

**Folio Forge** is an interactive, zero-backend student portfolio, talent discovery, and infographic resume platform built with semantic HTML5, modular CSS3, Bootstrap 5.3, Vanilla ES6+ JavaScript, HTML5 Canvas 2D, and jsPDF.

It transforms static text résumés into living, interactive portfolios with animated skill proficiency rings, 3D flipping project cards, real-time candidate match scoring, live opportunity links, and one-click high-resolution infographic PDF resume generation—styled in an editorial **Editorial Charcoal, Carmine & Burnished Sandstone** dark theme.

---

## Key Features

### 1. Scroll-Driven Story Hero (`index.html`)
- Sticky 3D perspective stage that flips a traditional paper résumé into an interactive Folio Forge profile card as the user scrolls.
- Dynamic conic-gradient skill rings (`@property --k`), ambient radial lighting, role-switcher preview tabs, and intersection-observed animated platform counters.

### 2. Distinct Role-Based Workspaces (`signup.js`, `profile.js`)
Every role unlocks a dedicated experience tailored to its workflow:
- **Student (`My portfolio`):**
  - Interactive **Forge Score** calculated from skill proficiency levels and portfolio completeness.
  - **Skill Rings** (`Beginner`, `Intermediate`, `Expert`) with live endorsement counters and dynamic skill island tag input.
  - **3D Flipping Project Cards** with touch/pointer swipe gestures, shuffle navigation, and clickable GitHub links.
  - Full **Experience**, **Education**, **Courses & Certifications** medallion badges, **Languages** (5-star ratings), and **Milestones** sections.
  - **One-Click Infographic PDF Resume Studio** (`resume.js`) rendered at 1240×1754+ px via HTML5 Canvas 2D and exported directly to A4 PDF via jsPDF.
- **Recruiter (`Recruiter hub`):**
  - Configure target hiring skills; every student in **Discover** is automatically scored with a `% match`.
  - Inspect and download any student's infographic PDF resume, shortlist candidates, and post jobs/internships.
- **Faculty (`Faculty hub`):**
  - Manage research domains, shortlist students for academic labs, inspect student resumes, and publish fellowships or research internships.
- **Organization (`Org hub`):**
  - Publish hackathons, competitions, and graduate programs with direct links to official application websites.

### 3. Student Discovery & Resume Viewer (`discover.html`, `discover.js`)
- Search students by name, college, headline, or skill; filter by domain (`All`, `Design`, `Web`, `AI`, `Mobile`); sort alphabetically or by **Best match**.
- Every student card includes **View Resume** (opens the high-resolution infographic resume modal with **Download PDF** and **Print**), **Portfolio**, and **Shortlist**.

### 4. Opportunities Board (`jobs.html`, `jobs.js`)
- Filterable listings (`Competition`, `Job`, `Internship`, `Hackathon`, `Fellowship`) with skill match percentages.
- Every listing links directly to its real, official portal (e.g., `sih.gov.in`, `ai4bharat.iitm.ac.in`, `summerofcode.withgoogle.com`, `careers.microsoft.com`, `zerodha.com/careers`, `pmrf.in`, `atlassian.com/company/careers`) and lets Recruiters, Faculty, and Organizations publish new opportunities.

---

## Editorial Dark Color Palette

| Token / Role | Hex | Usage |
| :--- | :--- | :--- |
| `--bg` | `#141314` | Primary warm charcoal-ink canvas |
| `--bg2` | `#1c1a1b` | Elevated warm graphite cards and section panels |
| `--card` | `#252224` | Warm taupe-charcoal modals, forms, and interactive containers |
| `--line` | `#363134` | Subtle warm pewter borders and dividers |
| `--tx` | `#f4f0ec` | Warm chalk-ivory primary typography |
| `--mut` | `#a39b9e` | Muted pewter-stone secondary labels |
| `--accent` (`--a1`) | `#c84b4b` | Editorial carmine / oxblood primary brand accent |
| `--accent2` (`--a2`) | `#c88a55` | Warm burnished sandstone secondary gradient stop |
| `--sage` | `#7ea18a` | Muted lichen-celadon for candidate & job match scores |

---

## Project Structure

```text
folio-forge/
├── index.html       # Landing page with 3D scroll-flip story & role tabs
├── home.css         # Scroll animation, perspective flip & warm dark styles
├── home.js          # Scroll progress math, role tabs & counter animations
├── discover.html    # Student discovery grid & resume preview modal
├── discover.css     # Student profile card & shortlist action styles
├── discover.js      # Search, domain filters, match scoring & resume triggers
├── jobs.html        # Opportunities board & publish-opportunity drawer
├── jobs.css         # Opportunity row & external link styles
├── jobs.js          # Live URL linking, application tracking & posting
├── profile.html     # Student portfolio / Recruiter-Faculty-Org workspace
├── profile.css      # Hero spotlight, skill rings, 3D card deck & hub tiles
├── profile.js       # Role-based rendering, inline editors & photo compression
├── signup.html      # Role-first onboarding page
├── signup.css       # Role selection cards & form container styles
├── signup.js        # Dynamic role form configuration & account creation
├── common.css       # Dark theme CSS variables, navbar, pills, tags & islands
├── common.js        # Shared state (localStorage), seed data & notification bell
├── resume.js        # HTML5 Canvas 2D infographic resume renderer & jsPDF export
└── README.md        # Project documentation
```

---

## Running Locally

No build tools or package installations are required:

1. Extract the ZIP archive into a folder.
2. Open `index.html` directly in any modern browser (or serve via VS Code Live Server / `python3 -m http.server 8080`).
3. Choose a role on **Sign up** (`Student`, `Faculty`, `Recruiter`, or `Organization`) to explore its workspace. All edits persist automatically in `localStorage` under the `ff` key.
