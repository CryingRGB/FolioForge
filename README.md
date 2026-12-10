# Folio Forge

**Folio Forge** is an interactive, scroll-driven student portfolio and talent discovery platform designed to replace static, one-page text résumés with dynamic, verifiable digital profiles and one-click infographic PDF resumes.

Built with vanilla HTML5, CSS3, ES6+ JavaScript, and Bootstrap 5, Folio Forge requires no build tools, bundlers, or backend servers—running directly in any modern browser while persisting state locally via `localStorage`.

---

## Table of Contents

1. [Key Features](#key-features)
2. [Role-Based Workspaces](#role-based-workspaces)
3. [Project Architecture](#project-architecture)
4. [Pages & Modules Breakdown](#pages--modules-breakdown)
5. [Infographic Resume Engine](#infographic-resume-engine)
6. [Data Model & State Persistence](#data-model--state-persistence)
7. [Getting Started](#getting-started)
8. [Dependencies](#dependencies)
9. [Browser Compatibility](#browser-compatibility)

---

## Key Features

- **Scroll-Driven Story Hero:** An interactive 3D card-flipping experience on the home page that morphs a plain text résumé into a rich digital portfolio with animated conic-gradient skill rings as the user scrolls.
- **Role-Based Experience:** Tailored workflows for **Students**, **Recruiters**, **Faculty**, and **Organizations**—ensuring each user sees tools relevant to their goals rather than a one-size-fits-all interface.
- **Skill Island Tagging System:** Typing skills or interests separated by commas (`,`) or pressing `Enter` automatically converts entries into interactive pill islands with individual proficiency selectors (**Beginner**, **Intermediate**, **Expert**) and one-click removal.
- **Forge Score & Skill Rings:** Dynamically calculates an overall **Forge Score** (out of 99) based on skill proficiency levels, completed projects, and career milestones, paired with interactive peer endorsement toggles.
- **3D Interactive Project Flip Deck:** Students can showcase projects with titles, outcomes, and clickable **GitHub repository links** on tactile, swipeable, keyboard-accessible 3D flip cards.
- **Talent Discovery & Match Scoring:** Real-time search across student names, colleges, headlines, and skills, complete with category filtering (`Design`, `Web`, `AI`, `Mobile`), match percentage ranking, and direct resume previews.
- **Opportunities Board with Official Portals:** Filterable feed of hackathons, competitions, jobs, internships, and fellowships linked directly to their official external application websites, plus live posting tools for recruiters, faculty, and organizations.
- **Pixel-Accurate Infographic PDF Resume Generator:** A custom HTML5 Canvas 2D + `jsPDF` rendering pipeline that transforms any student profile into a two-column A4 infographic PDF resume with custom profile photo support, timeline graphics, skill bars, course medallions, and language star ratings.
- **Notification Center & Toast Alerts:** Real-time notification bell with unread badges, alert history drawer, and non-intrusive toast feedback.

---

## Role-Based Workspaces

Folio Forge adapts its UI and capabilities depending on the selected account role:

| Role | Primary Workspace | Capabilities |
| :--- | :--- | :--- |
| **Student** | **Interactive Portfolio + Resume Builder** | Build a public profile with skill rings, 3D project cards (with GitHub links), education, work experience, courses/certifications, languages, and milestones; generate and download an infographic A4 PDF resume; apply to opportunities with match scores. |
| **Recruiter** | **Recruiter Hub** | Define required hiring skills as skill islands to calculate automatic match percentages across student profiles; shortlist candidates; message talent; post new **Jobs** and **Internships** with official application URLs. |
| **Faculty** | **Faculty Hub** | Specify research areas; discover and shortlist high-potential students for labs or competitions; publish **Fellowships** and **Research Internships** to the opportunities board. |
| **Organization** | **Organization Hub** | Highlight program focus areas; publish **Hackathons**, **Competitions**, and **Fellowships** directly to matched students; manage active listings. |

---

## Project Architecture

The codebase is modularized into **18 standalone files** with clean separation of concerns—each HTML page loads shared core assets (`common.css`, `common.js`) alongside its own dedicated stylesheet and script:

```text
folio-forge/
├── index.html          # Home page (scroll-driven story, role tabs, platform stats)
├── home.css            # Sticky scroll stage, 3D flip card, aurora gradients
├── home.js             # Scroll progress math, role switcher, animated counters
│
├── discover.html       # Talent search & student resume browser
├── discover.css        # Student profile card hover & layout styles
├── discover.js         # Live search, category filters, match sorting, resume modal triggers
│
├── jobs.html           # Opportunities board & posting modal
├── jobs.css            # Opportunity row & match badge styles
├── jobs.js             # Type filtering, external portal links, apply state, new listing form
│
├── profile.html        # Dynamic workspace (Student Portfolio OR Recruiter/Faculty/Org Hub)
├── profile.css         # Hero spotlight, Forge score ring, skill rings, 3D project deck
├── profile.js          # Full CRUD for student portfolio sections & role hub management
│
├── signup.html         # Role selection & account onboarding page
├── signup.css          # Role selection cards & form container styling
├── signup.js           # Role switching, skill island initialization, profile creation
│
├── common.css          # CSS custom properties (light/dark theme), navbar, pills, skill islands, toasts
├── common.js           # Seed data (students, opportunities), state store, auth/nav/bell utilities
├── resume.js           # High-resolution Canvas 2D A4 infographic renderer & jsPDF exporter
└── README.md           # Project documentation
```

---

## Pages & Modules Breakdown

### 1. Home (`index.html`, `home.css`, `home.js`)
- **Scroll Story (`#story`):** Uses a `360vh` scroll container with a `sticky` viewport stage. As the user scrolls, CSS custom properties (`--r`, `--s`, `--tx`, `--k`, `--g`) interpolate smoothly to rotate a plain paper résumé `180deg` on the Y-axis into a dark-mode digital portfolio card while keeping the headlines centered above the card without overlap.
- **Role Explorer (`#tabs`, `#rb`):** Interactive switcher previewing value propositions for Students, Faculty, Recruiters, and Organizations, pre-selecting that role if the user clicks through to sign up.
- **Animated Metrics (`.stats`):** Uses `IntersectionObserver` to count up portfolio, organization, and opportunity totals when scrolled into view.

### 2. Discover (`discover.html`, `discover.css`, `discover.js`)
- **Search & Filter:** Filters pre-seeded and user-created student profiles by name, college, headline, skill name, or domain (`All`, `Design`, `Web`, `AI`, `Mobile`).
- **Match Ranking:** When signed in as a Recruiter, Faculty, or Organization with target skills/interests configured, candidates are scored and sortable by **Best match**.
- **Direct Resume Access:** Every student card includes a **View Resume** button that opens their full infographic resume in a preview modal with one-click PDF download and print options.

### 3. Opportunities (`jobs.html`, `jobs.css`, `jobs.js`)
- **Verified External Links:** Each opportunity includes a direct `url` to its real portal (e.g., Smart India Hackathon, Google Summer of Code, Microsoft Careers, Adobe Careers, AI4Bharat, PMRF, Atlassian).
- **Skill Match Scores:** Compares opportunity tags against the logged-in user's skills or hiring interests to compute a match percentage (`35%–98%`).
- **Post Opportunity Modal:** Recruiters, Faculty, and Organizations can publish custom listings with title, category, organization, deadline, official URL, and comma-separated skill tags.

### 4. Profile & Role Hubs (`profile.html`, `profile.css`, `profile.js`)
- **Viewing Other Students (`profile.html?id=p1`):** Displays the student's Forge Score, interactive skill rings (click to endorse), 3D swipeable/keyboard-navigable project flip deck with GitHub links, milestones, **View Resume**, **Connect**, **Save to Shortlist**, and **Message** modal.
- **Student Self-View (`profile.html`):** Unlocks inline editors to:
  - Upload and auto-compress a circular profile photo (`FileReader` + `<canvas>` resize).
  - Edit personal metadata (name, headline, college, age, phone, email, website/GitHub, city, country, and bio summary).
  - Add/remove skills with explicit **Beginner**, **Intermediate**, or **Expert** levels.
  - Add/remove projects with achievement summaries and GitHub URLs.
  - Add/remove **Work Experience**, **Education**, **Courses & Certifications**, **Languages** (with star proficiency), and **Milestones**.
- **Recruiter / Faculty / Organization Hub (`profile.html`):** Renders a dedicated management dashboard displaying hiring/research skill islands, shortlisted students (with quick links to their profiles and resumes), and a button to post new opportunities.

### 5. Sign Up (`signup.html`, `signup.css`, `signup.js`)
- Allows users to pick their role (`Student`, `Faculty`, `Recruiter`, `Organization`) and enter their details.
- For **Students**, each skill island added in the comma-separated input renders an inline level selector (`Beginner`, `Intermediate`, `Expert`) prior to account creation.

---

## Infographic Resume Engine

The resume generator (`resume.js`) avoids unreliable DOM-to-canvas screenshot libraries (`html2canvas`) in favor of a dedicated **HTML5 Canvas 2D vector drawing pipeline** paired with **jsPDF**:

1. **High-DPI Canvas Rendering:** Draws onto a crisp `1240 × 1754` pixel canvas (exact A4 aspect ratio at 150 DPI) and scales cleanly into a `210mm × 297mm` PDF document.
2. **Visual Structure:**
   - **Header Banner:** Deep navy (`#081d42`) and cyan (`#1da1dc`) geometric diagonal ribbons, `"CV"` watermark label, circular white-bordered portrait (photo or gradient initials), bold name, and role subtitle.
   - **Contact & Metadata Grid:** Two-row circular icon badges for Phone, Website/Email, Age, City, and Country.
   - **Profile Summary:** Full-width cyan pill header with icon and word-wrapped summary text.
   - **Left Column:**
     - **Education:** Vertical timeline rail with circular nodes, year ranges, degrees, institutions, and descriptions.
     - **Skills:** 5-segment horizontal pill progress bars mapped directly from proficiency levels (`Beginner` = 2/5, `Intermediate` = 4/5, `Expert` = 5/5).
   - **Right Column:**
     - **Work Experience & Projects:** Bulleted entries with right-aligned date ranges/GitHub indicators and wrapped descriptions.
     - **Courses & Certifications:** Circular double-ring vector medallions arranged in a clean grid.
     - **Languages:** 5-star vector rating rows (`Native` = 5★, `Fluent` = 4★, `Conversational` = 3★, `Basic` = 2★).
3. **Preview, Download & Print:** Users can inspect the rendered resume in a modal, download `<Candidate_Name>_Resume.pdf`, or open a clean print window.

---

## Data Model & State Persistence

All application state is stored under the `ff` key in `localStorage` (`common.js`):

```javascript
{
  user: {
    name: "Riya Sharma",
    head: "Product designer who prototypes in code",
    org: "IIIT Lucknow",
    role: "Student", // "Student" | "Faculty" | "Recruiter" | "Organization"
    age: "21",
    phone: "+91 98765 43210",
    email: "riya@example.com",
    website: "https://github.com/riyasharma",
    city: "Lucknow",
    country: "India",
    photo: "data:image/jpeg;base64,...",
    bio: "...",
    skills: [["Figma", 95, "Expert"], ["React", 75, "Intermediate"]],
    projects: [["Metro Wayfinder", "Cut task time by 40%...", "https://github.com/..."]],
    experience: [{ role: "...", company: "...", period: "...", desc: "..." }],
    education: [{ period: "...", degree: "...", school: "...", desc: "..." }],
    courses: ["Google UX Certificate"],
    languages: [{ name: "English", level: "Fluent", stars: 4 }],
    tl: [["2026", "Won campus design sprint"]],
    looking: [] // Used by Recruiter, Faculty, and Organization roles
  },
  role: "Student",
  applied: [0, 2],       // Indices of applied opportunities
  customOpps: [],        // User-posted opportunities
  notes: [],             // Notification feed items
  cn: { p1: true },      // Connection requests sent
  sv: { p2: true },      // Shortlisted student IDs
  endm: { "p1|Figma": true } // Skill endorsements
}
```

---

## Getting Started

No installation, Node.js, or build step is required.

1. **Clone or extract** the project folder so all 18 files reside in the same directory:
   ```bash
   unzip folio-forge-v5.zip -d folio-forge
   cd folio-forge
   ```
2. **Open `index.html`** directly in your browser, or serve it with any static local server for best results:
   ```bash
   # Using Python
   python3 -m http.server 8080

   # Or using VS Code Live Server / npx serve
   npx serve .
   ```
3. Navigate to `http://localhost:8080` to explore the scroll story, browse student resumes in **Discover**, check live portals in **Opportunities**, or create an account in **Sign up**.

---

## Dependencies

All third-party libraries are loaded via CDN—zero local `node_modules` needed:

- **[Bootstrap 5.3.3](https://getbootstrap.com/):** Responsive grid system, utility classes, forms, and modals.
- **[Inter Font (Google Fonts)](https://fonts.google.com/specimen/Inter):** Clean geometric typography paired with system SF Pro fallbacks.
- **[jsPDF 2.5.1](https://github.com/parallax/jsPDF):** Client-side A4 PDF document generation on `discover.html` and `profile.html`.

---

## Browser Compatibility

- **Chrome / Edge / Brave** (v90+)
- **Safari** (v15.4+ — supports `@property` conic-gradient ring animations and `color-mix()`)
- **Firefox** (v128+)
- Automatically respects system **Light Mode** and **Dark Mode** preferences via `prefers-color-scheme`.
