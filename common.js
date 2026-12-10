const SKILL_LEVELS = {
  Beginner: { pct: 35, short: 'BEG', pts: 55, bars: 2 },
  Intermediate: { pct: 68, short: 'INT', pts: 78, bars: 4 },
  Expert: { pct: 95, short: 'EXP', pts: 95, bars: 5 }
};

function normalizeSkill(skill) {
  const name = skill[0];
  const raw = skill[1];
  if (typeof raw === 'string' && SKILL_LEVELS[raw]) return [name, raw];
  const n = Number(raw) || 0;
  if (n >= 85) return [name, 'Expert'];
  if (n >= 75) return [name, 'Intermediate'];
  return [name, 'Beginner'];
}

function normalizeUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  return /^https?:\/\//i.test(val) ? val : `https://${val}`;
}

const PEOPLE = [
  {
    id: 'p1',
    role: 'Student',
    name: 'Riya Sharma',
    head: 'Product designer who prototypes in code',
    bio: 'Final-year B.Tech student specializing in human-computer interaction, design systems, and interactive front-end prototyping.',
    college: 'IIIT Lucknow',
    cat: 'Design',
    email: 'riya.sharma@iiitl.ac.in',
    phone: '+91 98112 44019',
    age: '21',
    city: 'Lucknow',
    country: 'India',
    website: 'github.com/riyasharma',
    skills: [['Figma', 'Expert'], ['UI Motion', 'Expert'], ['React', 'Beginner'], ['User Research', 'Intermediate']],
    projects: [
      ['Metro Wayfinder', 'Redesigned a metro navigation app. Cut task completion time by 40% in usability tests with 25 riders.', 'https://github.com/riyasharma/metro-wayfinder'],
      ['Campus Pulse', 'Campus event discovery platform with live RSVP feeds. 1,200 students signed up in the first week.', 'https://github.com/riyasharma/campus-pulse']
    ],
    exp: [
      ['Product Design Intern', 'Kiteworks Studio', 'May 2025 – Jul 2025', 'Built modular Figma component tokens and interactive React prototypes for mobile onboarding.']
    ],
    edu: [
      ['B.Tech in Computer Science & Design', 'IIIT Lucknow', '2022 – 2026', 'CGPA: 9.1 / 10']
    ],
    courses: [
      ['Google UX Design Certificate', '2025'],
      ['Motion Design Systems', '2025']
    ],
    langs: [['English', 'Fluent'], ['Hindi', 'Native']],
    tl: [['2026', 'Won campus design sprint'], ['2025', 'Design lead for 3 student clubs']]
  },
  {
    id: 'p2',
    role: 'Student',
    name: 'Arjun Mehta',
    head: 'Builds ML tools that explain themselves',
    bio: 'Machine learning researcher focused on computer vision, interpretable AI models, and edge deployment for agriculture and healthcare.',
    college: 'IIIT Lucknow',
    cat: 'AI',
    email: 'arjun.mehta@iiitl.ac.in',
    phone: '+91 98765 31042',
    age: '22',
    city: 'Lucknow',
    country: 'India',
    website: 'github.com/arjunmehta',
    skills: [['Python', 'Expert'], ['PyTorch', 'Intermediate'], ['Data Viz', 'Intermediate'], ['SQL', 'Intermediate']],
    projects: [
      ['CropSense', 'On-device leaf disease classifier achieving 93% accuracy across 5 staple crops.', 'https://github.com/arjunmehta/cropsense'],
      ['Explainer Lab', 'Interactive SHAP & Grad-CAM dashboard showing why a neural model made each prediction.', 'https://github.com/arjunmehta/explainer-lab']
    ],
    exp: [
      ['Undergraduate Vision Research Intern', 'IIIT Vision Lab', 'Jan 2025 – Dec 2025', 'Trained lightweight vision transformers and published benchmark results on agricultural datasets.']
    ],
    edu: [
      ['B.Tech in Artificial Intelligence', 'IIIT Lucknow', '2022 – 2026', 'CGPA: 9.3 / 10']
    ],
    courses: [
      ['Deep Learning Specialization', '2025'],
      ['Applied ML Systems', '2024']
    ],
    langs: [['English', 'Fluent'], ['Hindi', 'Native'], ['Gujarati', 'Conversational']],
    tl: [['2026', 'Top 10 in national AI hackathon'], ['2025', 'Research intern, vision lab']]
  },
  {
    id: 'p3',
    role: 'Student',
    name: 'Sana Qureshi',
    head: 'Full-stack developer who loves tiny, fast sites',
    bio: 'Full-stack software engineer building resilient web applications, real-time messaging backends, and zero-bloat user interfaces.',
    college: 'IIIT Lucknow',
    cat: 'Web',
    email: 'sana.qureshi@iiitl.ac.in',
    phone: '+91 97170 28411',
    age: '21',
    city: 'Lucknow',
    country: 'India',
    website: 'github.com/sanaqureshi',
    skills: [['JavaScript', 'Expert'], ['Node.js', 'Intermediate'], ['CSS', 'Expert'], ['MySQL', 'Beginner']],
    projects: [
      ['Thrift Hub', 'Peer-to-peer campus resale marketplace with instant WebSocket chat and seller ratings.', 'https://github.com/sanaqureshi/thrift-hub'],
      ['Notes Relay', 'Collaborative lecture notes index with sub-50ms full-text search.', 'https://github.com/sanaqureshi/notes-relay']
    ],
    exp: [
      ['Full-Stack Engineering Intern', 'StackPulse Labs', 'Jun 2025 – Aug 2025', 'Reduced API latency by 38% and built automated CI checks for Node.js microservices.']
    ],
    edu: [
      ['B.Tech in Information Technology', 'IIIT Lucknow', '2022 – 2026', 'CGPA: 8.9 / 10']
    ],
    courses: [
      ['Full-Stack Open', '2025'],
      ['Database Internals', '2024']
    ],
    langs: [['English', 'Fluent'], ['Hindi', 'Native'], ['Urdu', 'Native']],
    tl: [['2026', 'Built a portal used by 600 students'], ['2025', 'Open-source contributor']]
  },
  {
    id: 'p4',
    role: 'Student',
    name: 'Dev Patel',
    head: 'Android developer focused on performance',
    bio: 'Mobile software developer specializing in Kotlin, Jetpack Compose, offline-first sync architectures, and low-memory optimization.',
    college: 'NIT Trichy',
    cat: 'Mobile',
    email: 'dev.patel@nitt.edu',
    phone: '+91 98250 77318',
    age: '22',
    city: 'Tiruchirappalli',
    country: 'India',
    website: 'github.com/devpatel',
    skills: [['Kotlin', 'Expert'], ['Flutter', 'Intermediate'], ['Firebase', 'Intermediate'], ['Testing', 'Beginner']],
    projects: [
      ['RideShare Lite', 'Campus carpool Android app engineered to run smoothly at 60fps on 2GB RAM phones.', 'https://github.com/devpatel/rideshare-lite'],
      ['MedMinder', 'Medication schedule and prescription reminder app with encrypted offline storage.', 'https://github.com/devpatel/medminder']
    ],
    exp: [
      ['Android Developer Intern', 'MoveSwift Mobility', 'May 2025 – Jul 2025', 'Cut cold app startup time by 32% and wrote Espresso UI test suites.']
    ],
    edu: [
      ['B.Tech in Computer Science & Engineering', 'NIT Trichy', '2022 – 2026', 'CGPA: 8.8 / 10']
    ],
    courses: [
      ['Android Jetpack Compose', '2025'],
      ['Mobile Performance Engineering', '2024']
    ],
    langs: [['English', 'Fluent'], ['Hindi', 'Fluent'], ['Gujarati', 'Native']],
    tl: [['2026', 'Published 2 apps, 8k+ installs'], ['2025', 'Mobile lead, college app team']]
  },
  {
    id: 'p5',
    role: 'Student',
    name: 'Ishita Rao',
    head: 'Turns messy data into stories people act on',
    bio: 'Data scientist and quantitative analyst turning public policy and financial telemetry into clear, actionable visual narratives.',
    college: 'BITS Pilani',
    cat: 'AI',
    email: 'ishita.rao@pilani.bits-pilani.ac.in',
    phone: '+91 99001 65290',
    age: '21',
    city: 'Pilani',
    country: 'India',
    website: 'github.com/ishitarao',
    skills: [['Pandas', 'Expert'], ['Tableau', 'Expert'], ['Statistics', 'Expert'], ['Python', 'Expert']],
    projects: [
      ['Air Quality Atlas', 'Interactive geospatial dashboard tracking PM2.5 trends across 40 Indian cities.', 'https://github.com/ishitarao/air-quality-atlas'],
      ['Budget Whisperer', 'Personal cash-flow forecasting model for students with behavioral spending nudges.', 'https://github.com/ishitarao/budget-whisperer']
    ],
    exp: [
      ['Data Analytics Intern', 'FinSight Capital', 'Jan 2025 – Jun 2025', 'Automated daily risk cohort reporting in Python and Tableau for 12 portfolio managers.']
    ],
    edu: [
      ['B.E. in Computer Science & Economics', 'BITS Pilani', '2022 – 2026', 'CGPA: 9.4 / 10']
    ],
    courses: [
      ['Statistical Learning & Inference', '2025'],
      ['Visual Analytics with Tableau', '2024']
    ],
    langs: [['English', 'Fluent'], ['Hindi', 'Native'], ['Kannada', 'Native']],
    tl: [['2026', 'National Datathon winner'], ['2025', 'Analytics intern at a fintech']]
  },
  {
    id: 'p6',
    role: 'Student',
    name: 'Kabir Singh',
    head: 'Game and graphics programmer',
    bio: 'Real-time rendering and systems programmer exploring WebGL shaders, rigid-body physics engines, and interactive 3D web experiences.',
    college: 'IIIT Hyderabad',
    cat: 'Web',
    email: 'kabir.singh@students.iiit.ac.in',
    phone: '+91 98188 50914',
    age: '22',
    city: 'Hyderabad',
    country: 'India',
    website: 'github.com/kabirsingh',
    skills: [['Three.js', 'Expert'], ['C++', 'Expert'], ['GLSL', 'Beginner'], ['JavaScript', 'Intermediate']],
    projects: [
      ['Orbit Runner', 'Browser-based orbital mechanics game with custom 60fps rigid-body physics.', 'https://github.com/kabirsingh/orbit-runner'],
      ['Shader Garden', 'Interactive gallery of procedural GLSL fragment shaders with live uniform controls.', 'https://github.com/kabirsingh/shader-garden']
    ],
    exp: [
      ['Graphics Engineering Intern', 'PixelForge Interactive', 'May 2025 – Jul 2025', 'Optimized WebGL draw calls and implemented post-processing bloom pipelines.']
    ],
    edu: [
      ['B.Tech in Computer Science', 'IIIT Hyderabad', '2022 – 2026', 'CGPA: 9.0 / 10']
    ],
    courses: [
      ['Real-Time Computer Graphics', '2025'],
      ['C++ Systems Programming', '2024']
    ],
    langs: [['English', 'Fluent'], ['Hindi', 'Native'], ['Punjabi', 'Native']],
    tl: [['2026', 'National Game Jam finalist'], ['2025', 'Built a custom 2D/3D physics engine']]
  }
];

const DEFAULT_OPPS = [
  {
    type: 'Competition',
    title: 'Smart India Hackathon (SIH)',
    org: 'Ministry of Education Innovation Cell',
    deadline: '12 Jan',
    tags: ['AI', 'Web', 'Python'],
    url: 'https://www.sih.gov.in'
  },
  {
    type: 'Internship',
    title: 'AI4Bharat Research Internship',
    org: 'AI4Bharat, IIT Madras',
    deadline: '20 Dec',
    tags: ['Python', 'PyTorch', 'Statistics'],
    url: 'https://ai4bharat.iitm.ac.in'
  },
  {
    type: 'Hackathon',
    title: 'Google Summer of Code (GSoC)',
    org: 'Google Open Source',
    deadline: '02 Apr',
    tags: ['JavaScript', 'Python', 'C++'],
    url: 'https://summerofcode.withgoogle.com'
  },
  {
    type: 'Internship',
    title: 'Software Engineering & Explore Internship',
    org: 'Microsoft',
    deadline: '30 Dec',
    tags: ['React', 'JavaScript', 'C++'],
    url: 'https://careers.microsoft.com'
  },
  {
    type: 'Competition',
    title: 'Adobe India Design & Product Challenge',
    org: 'Adobe',
    deadline: '05 Jan',
    tags: ['Figma', 'UI Motion', 'User Research'],
    url: 'https://www.adobe.com/in/careers.html'
  },
  {
    type: 'Job',
    title: 'Full-Stack & Data Engineering Roles',
    org: 'Zerodha',
    deadline: '18 Jan',
    tags: ['Python', 'SQL', 'JavaScript'],
    url: 'https://zerodha.com/careers'
  },
  {
    type: 'Fellowship',
    title: "Prime Minister's Research Fellowship (PMRF)",
    org: 'Ministry of Education, Govt. of India',
    deadline: '15 Feb',
    tags: ['Python', 'Statistics', 'PyTorch'],
    url: 'https://www.pmrf.in'
  },
  {
    type: 'Job',
    title: 'Graduate & Mobile Software Engineer',
    org: 'Atlassian',
    deadline: '10 Jan',
    tags: ['Kotlin', 'React', 'Testing'],
    url: 'https://www.atlassian.com/company/careers'
  }
];

const PUSH = [
  'Smart India Hackathon registrations are open on sih.gov.in',
  '3 recruiters viewed student portfolios this week',
  'Reminder: AI4Bharat Research Internship closes soon',
  'A recruiter saved a portfolio to their shortlist'
];

const ROLES = {
  Student: [
    'Show the work, not the list.',
    'Build an interactive portfolio with skill rings, flipping project cards, and a one-click infographic PDF resume.',
    ['Interactive skill rings & endorsements', 'Flipping project tiles with GitHub links', 'Auto-generated infographic PDF resume']
  ],
  Faculty: [
    'Spot research talent early.',
    'Discover students by domain, review their portfolios and resumes, mentor projects, and publish lab fellowships.',
    ['Search & shortlist students by domain', 'Review student portfolios & resumes', 'Publish research & fellowship openings']
  ],
  Recruiter: [
    'Hire on proof, not guesswork.',
    'Match candidates against your required skills, preview their infographic resumes in one click, and build a shortlist.',
    ['Automatic candidate match scores', 'Instant student resume viewer & PDF download', 'Direct job posting & shortlist management']
  ],
  Organization: [
    'Reach the builders you want.',
    'Publish hackathons, competitions, and graduate roles with direct links to your official portal.',
    ['Publish opportunities with official links', 'Targeted visibility to matching students', 'Track applicants & engagement']
  ]
};

const PALETTES = [
  ['#2997ff', '#bf5af2'],
  ['#ff375f', '#ff9f0a'],
  ['#30d158', '#64d2ff'],
  ['#ff9f0a', '#ff453a'],
  ['#bf5af2', '#5e5ce6'],
  ['#64d2ff', '#30d158']
];

let state = {
  user: null,
  applied: [],
  notes: [],
  role: 'Student',
  cn: {},
  sv: {},
  endm: {},
  customOpps: []
};

try {
  const saved = JSON.parse(localStorage.getItem('ff') || 'null');
  if (saved) Object.assign(state, saved);
  if (state.user && Array.isArray(state.user.skills)) {
    state.user.skills = state.user.skills.map(normalizeSkill);
  }
  if (!Array.isArray(state.customOpps)) state.customOpps = [];
} catch (e) {}

function getAllOpps() {
  return [...state.customOpps, ...DEFAULT_OPPS];
}

function saveState() {
  try {
    localStorage.setItem('ff', JSON.stringify(state));
  } catch (e) {
    showToast('Storage limit reached — try a smaller photo');
  }
}

function esc(text) {
  return String(text ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function ini(name) {
  return name.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'FF';
}

function sty(person) {
  let i = PEOPLE.findIndex(x => x.id === person.id);
  if (i < 0) i = (person.name || '').length;
  const pair = PALETTES[i % PALETTES.length];
  return `--a1:${pair[0]};--a2:${pair[1]}`;
}

function tags(list) {
  return `<div class="d-flex flex-wrap gap-2 mt-3">${list.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2600);
}

function addNote(msg) {
  state.notes.unshift({ m: msg, fresh: true });
  state.notes = state.notes.slice(0, 12);
  saveState();
  renderBell();
}

function renderBell() {
  const badge = document.getElementById('badge');
  const panel = document.getElementById('panel');
  if (!badge || !panel) return;
  const count = state.notes.filter(x => x.fresh).length;
  badge.textContent = count;
  badge.style.display = count ? 'block' : 'none';
  panel.innerHTML = state.notes.length
    ? state.notes.map(x => `<p class="mb-1 p-2 px-3 rounded-3 ${x.fresh ? 'new' : ''}">${esc(x.m)}</p>`).join('')
    : '<p class="mb-0 p-2 px-3">No alerts yet. Sign up to get matched alerts.</p>';
}

function initShell(activePage) {
  const nav = document.getElementById('nav');
  const cta = document.getElementById('cta');
  const bell = document.getElementById('bell');
  const panel = document.getElementById('panel');

  const profileLabel = !state.user
    ? 'My profile'
    : state.user.role === 'Student'
      ? 'My portfolio'
      : state.user.role === 'Faculty'
        ? 'Faculty hub'
        : state.user.role === 'Recruiter'
          ? 'Recruiter hub'
          : 'Org hub';

  if (nav) {
    const pages = [
      ['home', 'index.html', 'Home'],
      ['discover', 'discover.html', 'Discover'],
      ['jobs', 'jobs.html', 'Opportunities'],
      ['profile', 'profile.html', profileLabel]
    ];
    nav.innerHTML = pages
      .map(([id, href, label]) => `<a href="${href}" class="nav-link ${activePage === id ? 'on' : ''}">${label}</a>`)
      .join('');
  }

  if (cta) {
    if (state.user) {
      cta.outerHTML = `<span class="role-pill-nav d-none d-md-inline-block">${esc(state.user.role)}</span>`;
    }
  }

  if (bell && panel) {
    bell.onclick = e => {
      e.stopPropagation();
      if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        state.notes.forEach(x => { x.fresh = false; });
        saveState();
        renderBell();
      } else {
        panel.classList.add('open');
      }
    };

    document.addEventListener('click', e => {
      if (panel.classList.contains('open') && !panel.contains(e.target)) {
        panel.classList.remove('open');
        state.notes.forEach(x => { x.fresh = false; });
        saveState();
        renderBell();
      }
    });
  }

  renderBell();
}

function initSkillIslands(boxId, listId, inputId, defaultLevelId, onEmptyEnter) {
  const box = document.getElementById(boxId);
  const list = document.getElementById(listId);
  const input = document.getElementById(inputId);
  const levelSelect = defaultLevelId ? document.getElementById(defaultLevelId) : null;
  if (!box || !list || !input) return () => [];

  let items = [];
  const hasLevels = Boolean(levelSelect);

  const getDefaultLevel = () => (levelSelect && SKILL_LEVELS[levelSelect.value]) ? levelSelect.value : 'Intermediate';

  function draw() {
    list.innerHTML = items
      .map(([name, level], i) => `
        <span class="skill-island">
          <span>${esc(name)}</span>
          ${hasLevels ? `
            <select data-lvl="${i}" aria-label="Level for ${esc(name)}">
              ${Object.keys(SKILL_LEVELS).map(l => `<option value="${l}" ${l === level ? 'selected' : ''}>${l}</option>`).join('')}
            </select>` : ''}
          <button type="button" data-i="${i}" aria-label="Remove ${esc(name)}">&times;</button>
        </span>`)
      .join('');

    list.querySelectorAll('select').forEach(sel => {
      sel.onclick = e => e.stopPropagation();
      sel.onchange = e => {
        e.stopPropagation();
        items[+sel.dataset.lvl][1] = sel.value;
      };
    });

    list.querySelectorAll('button').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        items.splice(+btn.dataset.i, 1);
        draw();
        input.focus();
      };
    });
  }

  function push(raw) {
    const clean = raw.trim();
    if (clean && !items.some(x => x[0].toLowerCase() === clean.toLowerCase())) {
      items.push([clean, getDefaultLevel()]);
    }
  }

  box.onclick = e => {
    if (e.target === box || e.target === list) input.focus();
  };

  input.oninput = () => {
    if (input.value.includes(',')) {
      const parts = input.value.split(',');
      input.value = parts.pop().trimStart();
      parts.forEach(push);
      draw();
    }
  };

  input.onkeydown = e => {
    if (e.key === 'Enter') {
      if (input.value.trim()) {
        e.preventDefault();
        input.value.split(',').forEach(push);
        input.value = '';
        draw();
      } else if (onEmptyEnter) {
        e.preventDefault();
        onEmptyEnter();
      }
    } else if (e.key === 'Backspace' && !input.value && items.length) {
      items.pop();
      draw();
    }
  };

  return () => {
    const all = items.map(x => [...x]);
    const def = getDefaultLevel();
    input.value.split(',').map(x => x.trim()).filter(Boolean).forEach(x => {
      if (!all.some(y => y[0].toLowerCase() === x.toLowerCase())) all.push([x, def]);
    });
    return all;
  };
}

setInterval(() => {
  if (state.user) {
    const msg = PUSH[Math.floor(Math.random() * PUSH.length)];
    addNote(msg);
    showToast(msg);
  }
}, 45000);
