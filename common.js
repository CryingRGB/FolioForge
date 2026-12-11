const SKILL_LEVELS = {
  Beginner: { pct: 35, short: 'BEG', pts: 55, bars: 2 },
  Intermediate: { pct: 68, short: 'INT', pts: 78, bars: 4 },
  Expert: { pct: 95, short: 'EXP', pts: 95, bars: 5 }
};

function normalizeSkill(skill) {
  const skillName = skill[0];
  const levelOrScore = skill[1];

  if (SKILL_LEVELS[levelOrScore]) {
    return [skillName, levelOrScore];
  }

  const score = Number(levelOrScore) || 0;

  if (score >= 85) {
    return [skillName, 'Expert'];
  }
  if (score >= 75) {
    return [skillName, 'Intermediate'];
  }
  return [skillName, 'Beginner'];
}

function normalizeUrl(rawUrl) {
  const url = String(rawUrl || '').trim();

  if (!url) {
    return '';
  }

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  return `https://${url}`;
}

function createPerson(data) {
  return {
    id: data.id,
    role: data.role || 'Student',
    name: data.name,
    head: data.head,
    bio: data.bio,
    college: data.college,
    cat: data.cat,
    email: data.email,
    phone: data.phone,
    age: data.age,
    city: data.city,
    country: data.country || 'India',
    website: `https://github.com/${data.github}`,
    skills: data.skills,
    projects: data.projects.map(project => [
      project.title,
      project.desc,
      `https://github.com/${data.github}/${project.repo}`
    ]),
    exp: data.exp,
    edu: data.edu,
    courses: data.courses,
    langs: data.langs,
    tl: data.tl
  };
}

const PEOPLE = [
  createPerson({
    id: 'p1',
    name: 'Riya Sharma',
    github: 'riyasharma',
    head: 'Product designer who prototypes in code',
    bio: 'Final-year B.Tech student specializing in human-computer interaction, design systems, and interactive front-end prototyping.',
    college: 'IIIT Lucknow',
    cat: 'Design',
    email: 'riya.sharma@iiitl.ac.in',
    phone: '+91 98112 44019',
    age: '21',
    city: 'Lucknow',
    skills: [
      ['Figma', 'Expert'],
      ['UI Motion', 'Expert'],
      ['React', 'Beginner'],
      ['User Research', 'Intermediate']
    ],
    projects: [
      {
        title: 'Metro Wayfinder',
        desc: 'Redesigned a metro navigation app. Cut task completion time by 40% in usability tests with 25 riders.',
        repo: 'metro-wayfinder'
      },
      {
        title: 'Campus Pulse',
        desc: 'Campus event discovery platform with live RSVP feeds. 1,200 students signed up in the first week.',
        repo: 'campus-pulse'
      }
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
    langs: [
      ['English', 'Fluent'],
      ['Hindi', 'Native']
    ],
    tl: [
      ['2026', 'Won campus design sprint'],
      ['2025', 'Design lead for 3 student clubs']
    ]
  }),

  createPerson({
    id: 'p2',
    name: 'Arjun Mehta',
    github: 'arjunmehta',
    head: 'Builds ML tools that explain themselves',
    bio: 'Machine learning researcher focused on computer vision, interpretable AI models, and edge deployment for agriculture and healthcare.',
    college: 'IIIT Lucknow',
    cat: 'AI',
    email: 'arjun.mehta@iiitl.ac.in',
    phone: '+91 98765 31042',
    age: '22',
    city: 'Lucknow',
    skills: [
      ['Python', 'Expert'],
      ['PyTorch', 'Intermediate'],
      ['Data Viz', 'Intermediate'],
      ['SQL', 'Intermediate']
    ],
    projects: [
      {
        title: 'CropSense',
        desc: 'On-device leaf disease classifier achieving 93% accuracy across 5 staple crops.',
        repo: 'cropsense'
      },
      {
        title: 'Explainer Lab',
        desc: 'Interactive SHAP & Grad-CAM dashboard showing why a neural model made each prediction.',
        repo: 'explainer-lab'
      }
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
    langs: [
      ['English', 'Fluent'],
      ['Hindi', 'Native'],
      ['Gujarati', 'Conversational']
    ],
    tl: [
      ['2026', 'Top 10 in national AI hackathon'],
      ['2025', 'Research intern, vision lab']
    ]
  }),

  createPerson({
    id: 'p3',
    name: 'Sana Qureshi',
    github: 'sanaqureshi',
    head: 'Full-stack developer who loves tiny, fast sites',
    bio: 'Full-stack software engineer building resilient web applications, real-time messaging backends, and zero-bloat user interfaces.',
    college: 'IIIT Lucknow',
    cat: 'Web',
    email: 'sana.qureshi@iiitl.ac.in',
    phone: '+91 97170 28411',
    age: '21',
    city: 'Lucknow',
    skills: [
      ['JavaScript', 'Expert'],
      ['Node.js', 'Intermediate'],
      ['CSS', 'Expert'],
      ['MySQL', 'Beginner']
    ],
    projects: [
      {
        title: 'Thrift Hub',
        desc: 'Peer-to-peer campus resale marketplace with instant WebSocket chat and seller ratings.',
        repo: 'thrift-hub'
      },
      {
        title: 'Notes Relay',
        desc: 'Collaborative lecture notes index with sub-50ms full-text search.',
        repo: 'notes-relay'
      }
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
    langs: [
      ['English', 'Fluent'],
      ['Hindi', 'Native'],
      ['Urdu', 'Native']
    ],
    tl: [
      ['2026', 'Built a portal used by 600 students'],
      ['2025', 'Open-source contributor']
    ]
  }),

  createPerson({
    id: 'p4',
    name: 'Dev Patel',
    github: 'devpatel',
    head: 'Android developer focused on performance',
    bio: 'Mobile software developer specializing in Kotlin, Jetpack Compose, offline-first sync architectures, and low-memory optimization.',
    college: 'NIT Trichy',
    cat: 'Mobile',
    email: 'dev.patel@nitt.edu',
    phone: '+91 98250 77318',
    age: '22',
    city: 'Tiruchirappalli',
    skills: [
      ['Kotlin', 'Expert'],
      ['Flutter', 'Intermediate'],
      ['Firebase', 'Intermediate'],
      ['Testing', 'Beginner']
    ],
    projects: [
      {
        title: 'RideShare Lite',
        desc: 'Campus carpool Android app engineered to run smoothly at 60fps on 2GB RAM phones.',
        repo: 'rideshare-lite'
      },
      {
        title: 'MedMinder',
        desc: 'Medication schedule and prescription reminder app with encrypted offline storage.',
        repo: 'medminder'
      }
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
    langs: [
      ['English', 'Fluent'],
      ['Hindi', 'Fluent'],
      ['Gujarati', 'Native']
    ],
    tl: [
      ['2026', 'Published 2 apps, 8k+ installs'],
      ['2025', 'Mobile lead, college app team']
    ]
  }),

  createPerson({
    id: 'p5',
    name: 'Ishita Rao',
    github: 'ishitarao',
    head: 'Turns messy data into stories people act on',
    bio: 'Data scientist and quantitative analyst turning public policy and financial telemetry into clear, actionable visual narratives.',
    college: 'BITS Pilani',
    cat: 'AI',
    email: 'ishita.rao@pilani.bits-pilani.ac.in',
    phone: '+91 99001 65290',
    age: '21',
    city: 'Pilani',
    skills: [
      ['Pandas', 'Expert'],
      ['Tableau', 'Expert'],
      ['Statistics', 'Expert'],
      ['Python', 'Expert']
    ],
    projects: [
      {
        title: 'Air Quality Atlas',
        desc: 'Interactive geospatial dashboard tracking PM2.5 trends across 40 Indian cities.',
        repo: 'air-quality-atlas'
      },
      {
        title: 'Budget Whisperer',
        desc: 'Personal cash-flow forecasting model for students with behavioral spending nudges.',
        repo: 'budget-whisperer'
      }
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
    langs: [
      ['English', 'Fluent'],
      ['Hindi', 'Native'],
      ['Kannada', 'Native']
    ],
    tl: [
      ['2026', 'National Datathon winner'],
      ['2025', 'Analytics intern at a fintech']
    ]
  }),

  createPerson({
    id: 'p6',
    name: 'Kabir Singh',
    github: 'kabirsingh',
    head: 'Game and graphics programmer',
    bio: 'Real-time rendering and systems programmer exploring WebGL shaders, rigid-body physics engines, and interactive 3D web experiences.',
    college: 'IIIT Hyderabad',
    cat: 'Web',
    email: 'kabir.singh@students.iiit.ac.in',
    phone: '+91 98188 50914',
    age: '22',
    city: 'Hyderabad',
    skills: [
      ['Three.js', 'Expert'],
      ['C++', 'Expert'],
      ['GLSL', 'Beginner'],
      ['JavaScript', 'Intermediate']
    ],
    projects: [
      {
        title: 'Orbit Runner',
        desc: 'Browser-based orbital mechanics game with custom 60fps rigid-body physics.',
        repo: 'orbit-runner'
      },
      {
        title: 'Shader Garden',
        desc: 'Interactive gallery of procedural GLSL fragment shaders with live uniform controls.',
        repo: 'shader-garden'
      }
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
    langs: [
      ['English', 'Fluent'],
      ['Hindi', 'Native'],
      ['Punjabi', 'Native']
    ],
    tl: [
      ['2026', 'National Game Jam finalist'],
      ['2025', 'Built a custom 2D/3D physics engine']
    ]
  })
];

const DEFAULT_OPPS = [
  {
    type: 'Competition',
    title: 'Smart India Hackathon (SIH)',
    org: 'Ministry of Education Innovation Cell',
    deadline: '12 Jan',
    tags: ['AI', 'Web', 'Python'],
    url: 'sih.gov.in'
  },
  {
    type: 'Internship',
    title: 'AI4Bharat Research Internship',
    org: 'AI4Bharat, IIT Madras',
    deadline: '20 Dec',
    tags: ['Python', 'PyTorch', 'Statistics'],
    url: 'iitm.ac.in'
  },
  {
    type: 'Hackathon',
    title: 'Google Summer of Code (GSoC)',
    org: 'Google Open Source',
    deadline: '02 Apr',
    tags: ['JavaScript', 'Python', 'C++'],
    url: 'withgoogle.com'
  },
  {
    type: 'Internship',
    title: 'Software Engineering & Explore Internship',
    org: 'Microsoft',
    deadline: '30 Dec',
    tags: ['React', 'JavaScript', 'C++'],
    url: 'microsoft.com'
  },
  {
    type: 'Competition',
    title: 'Adobe India Design & Product Challenge',
    org: 'Adobe',
    deadline: '05 Jan',
    tags: ['Figma', 'UI Motion', 'User Research'],
    url: 'adobe.com'
  },
  {
    type: 'Job',
    title: 'Full-Stack & Data Engineering Roles',
    org: 'Zerodha',
    deadline: '18 Jan',
    tags: ['Python', 'SQL', 'JavaScript'],
    url: 'zerodha.com'
  },
  {
    type: 'Fellowship',
    title: "Prime Minister's Research Fellowship (PMRF)",
    org: 'Ministry of Education, Govt. of India',
    deadline: '15 Feb',
    tags: ['Python', 'Statistics', 'PyTorch'],
    url: 'pmrf.in'
  },
  {
    type: 'Job',
    title: 'Graduate & Mobile Software Engineer',
    org: 'Atlassian',
    deadline: '10 Jan',
    tags: ['Kotlin', 'React', 'Testing'],
    url: 'atlassian.com'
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
  ['#c84b4b', '#c88a55'],
  ['#4a5568', '#2d3748'],
  ['#8c5a3c', '#b88463'],
  ['#5c7365', '#3f5247'],
  ['#7a5464', '#543844'],
  ['#9e7b4f', '#735735']
];

const state = {
  user: null,
  applied: [],
  notes: [],
  role: 'Student',
  cn: {},
  sv: {},
  endm: {},
  customOpps: []
};

function loadState() {
  try {
    const savedText = localStorage.getItem('ff');
    if (!savedText) {
      return;
    }
    const saved = JSON.parse(savedText);
    Object.assign(state, saved);
    if (state.user && Array.isArray(state.user.skills)) {
      state.user.skills = state.user.skills.map(normalizeSkill);
    }
    if (!Array.isArray(state.customOpps)) {
      state.customOpps = [];
    }
  } catch (error) {
    state.customOpps = [];
  }
}

loadState();

function getAllOpps() {
  return [...state.customOpps, ...DEFAULT_OPPS];
}

function saveState() {
  try {
    localStorage.setItem('ff', JSON.stringify(state));
  } catch (error) {
    showToast('Storage limit reached — try a smaller photo');
  }
}

function esc(text) {
  const safeMap = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return String(text ?? '').replace(/[&<>"']/g, char => safeMap[char]);
}

function ini(name) {
  const words = name.split(' ').filter(Boolean);
  const initials = words.map(word => word[0]).slice(0, 2).join('').toUpperCase();
  return initials || 'FF';
}

function sty(person) {
  let index = PEOPLE.findIndex(item => item.id === person.id);
  if (index < 0) {
    index = (person.name || '').length;
  }
  const palette = PALETTES[index % PALETTES.length];
  return `--a1:${palette[0]};--a2:${palette[1]};`;
}

function tags(list) {
  const tagItems = list.map(tag => `<span class="tag">${esc(tag)}</span>`).join('');
  return `<div class="d-flex flex-wrap gap-2 mt-3">${tagItems}</div>`;
}

let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) {
    return;
  }
  toastEl.textContent = message;
  toastEl.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('on');
  }, 2600);
}

function addNote(message) {
  state.notes.unshift({ m: message, fresh: true });
  state.notes = state.notes.slice(0, 12);
  saveState();
  renderBell();
}

function renderBell() {
  const badge = document.getElementById('badge');
  const panel = document.getElementById('panel');
  if (!badge || !panel) {
    return;
  }

  const unreadCount = state.notes.filter(note => note.fresh).length;
  badge.textContent = unreadCount;
  badge.style.display = unreadCount ? 'block' : 'none';

  if (state.notes.length === 0) {
    panel.innerHTML = 'No alerts yet. Sign up to get matched alerts.';
    return;
  }

  panel.innerHTML = state.notes
    .map(note => {
      const freshClass = note.fresh ? 'new' : '';
      return `<p class="mb-1 p-2 px-3 rounded-3 ${freshClass}">${esc(note.m)}</p>`;
    })
    .join('');
}

function getProfileLabel() {
  if (!state.user) {
    return 'My profile';
  }
  if (state.user.role === 'Student') {
    return 'My portfolio';
  }
  if (state.user.role === 'Faculty') {
    return 'Faculty hub';
  }
  if (state.user.role === 'Recruiter') {
    return 'Recruiter hub';
  }
  return 'Org hub';
}

function markNotesAsRead() {
  state.notes.forEach(note => {
    note.fresh = false;
  });
  saveState();
  renderBell();
}

function initShell(activePage) {
  const nav = document.getElementById('nav');
  const cta = document.getElementById('cta');
  const bell = document.getElementById('bell');
  const panel = document.getElementById('panel');

  if (nav) {
    const pages = [
      ['home', 'index.html', 'Home'],
      ['discover', 'discover.html', 'Discover'],
      ['jobs', 'jobs.html', 'Opportunities'],
      ['profile', 'profile.html', getProfileLabel()]
    ];
    nav.innerHTML = pages
      .map(([id, href, label]) => {
        const activeClass = activePage === id ? 'on' : '';
        return `<a href="${href}" class="nav-link ${activeClass}">${label}</a>`;
      })
      .join('');
  }

  if (cta && state.user) {
    cta.outerHTML = `<span class="role-pill-nav d-none d-md-inline-block">${esc(state.user.role)}</span>`;
  }

  if (bell && panel) {
    bell.onclick = event => {
      event.stopPropagation();
      if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        markNotesAsRead();
      } else {
        panel.classList.add('open');
      }
    };

    document.addEventListener('click', event => {
      const clickedOutside = !panel.contains(event.target);
      if (panel.classList.contains('open') && clickedOutside) {
        panel.classList.remove('open');
        markNotesAsRead();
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

  if (!box || !list || !input) {
    return () => [];
  }

  const items = [];
  const hasLevels = Boolean(levelSelect);

  function getDefaultLevel() {
    if (levelSelect && SKILL_LEVELS[levelSelect.value]) {
      return levelSelect.value;
    }
    return 'Intermediate';
  }

  function renderSkillLevelDropdown(index, currentLevel) {
    if (!hasLevels) {
      return '';
    }
    const options = Object.keys(SKILL_LEVELS)
      .map(level => {
        const selected = level === currentLevel ? 'selected' : '';
        return `<option value="${level}" ${selected}>${level}</option>`;
      })
      .join('');
    return `<select data-lvl="${index}" aria-label="Level">${options}</select>`;
  }

  function draw() {
    list.innerHTML = items
      .map(([name, level], index) => {
        return `<span class="skill-island"> <span>${esc(name)}</span> ${renderSkillLevelDropdown(index, level)} <button type="button" data-i="${index}" aria-label="Remove ${esc(name)}">&times;</button> </span>`;
      })
      .join('');

    list.querySelectorAll('select').forEach(select => {
      select.onclick = event => event.stopPropagation();
      select.onchange = event => {
        event.stopPropagation();
        const itemIndex = Number(select.dataset.lvl);
        items[itemIndex][1] = select.value;
      };
    });

    list.querySelectorAll('button').forEach(button => {
      button.onclick = event => {
        event.stopPropagation();
        const itemIndex = Number(button.dataset.i);
        items.splice(itemIndex, 1);
        draw();
        input.focus();
      };
    });
  }

  function addSkill(rawSkill) {
    const cleanSkill = rawSkill.trim();
    if (!cleanSkill) {
      return;
    }
    const alreadyExists = items.some(item => item[0].toLowerCase() === cleanSkill.toLowerCase());
    if (!alreadyExists) {
      items.push([cleanSkill, getDefaultLevel()]);
    }
  }

  box.onclick = event => {
    if (event.target === box || event.target === list) {
      input.focus();
    }
  };

  input.oninput = () => {
    if (input.value.includes(',')) {
      const parts = input.value.split(',');
      input.value = parts.pop().trimStart();
      parts.forEach(addSkill);
      draw();
    }
  };

  input.onkeydown = event => {
    if (event.key === 'Enter') {
      if (input.value.trim()) {
        event.preventDefault();
        input.value.split(',').forEach(addSkill);
        input.value = '';
        draw();
      } else if (onEmptyEnter) {
        event.preventDefault();
        onEmptyEnter();
      }
      return;
    }

    if (event.key === 'Backspace' && !input.value && items.length > 0) {
      items.pop();
      draw();
    }
  };

  return function getSkills() {
    const result = items.map(item => [...item]);
    const defaultLevel = getDefaultLevel();
    const pendingSkills = input.value.split(',').map(text => text.trim()).filter(Boolean);

    pendingSkills.forEach(skill => {
      const alreadyExists = result.some(item => item[0].toLowerCase() === skill.toLowerCase());
      if (!alreadyExists) {
        result.push([skill, defaultLevel]);
      }
    });

    return result;
  };
}

setInterval(() => {
  if (!state.user) {
    return;
  }
  const randomIndex = Math.floor(Math.random() * PUSH.length);
  const message = PUSH[randomIndex];
  addNote(message);
  showToast(message);
}, 45000);
