# FolioForge

FolioForge is a campus portfolio network designed to connect students, faculty, and recruiters. Students showcase live projects and skills, faculty verify and endorse student work, and recruiters filter candidates by branch, college, and tech stack. Separating the prototype into distinct files mirrors a real multi-page web application, improves maintainability, reduces clutter, and allows clean URL navigation between user flows.
## Preview

Open `index.html` in a browser to view the login screen and navigate between the prototype pages.

## Pages

| Page | Description |
| :--- | :--- |
| `index.html` | Login screen and entry point |
| `choose-role.html` | Student, faculty, and recruiter role options |
| `onboarding-student.html` | Student education, skills, and preferences |
| `onboarding-faculty.html` | Faculty designation, department, and expertise |
| `onboarding-recruiter.html` | Recruiter company and hiring details |
| `profile.html` | Example profile with projects, skills, and endorsements |
| `discover.html` | Example people search, filters, and result cards |
| `style.css` | Shared responsive styling and page layouts |

## Tech Stack

* **HTML5**
* **CSS3** (including Grid and Flexbox)
* Zero frameworks, build tools, or external dependencies

## Run Locally

No installation or build step is required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/CryingRGB/FolioForge.git
   cd FolioForge
   ```

2. **Launch the project:**
   Open `index.html` directly in your browser, or start a local static server:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Project Status

This is a **front-end prototype**. Pages are static, and forms use basic browser navigation. Authentication, saved profiles, live search and filtering, verification, messaging, and other interactive actions shown in the interface are not connected to a backend.
