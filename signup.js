initShell('signup');

const roleGrid = document.getElementById('role-grid');
const formWrap = document.getElementById('form-wrap');

const roleFormConfig = {
  Student: {
    nameLabel: 'Full name',
    headLabel: 'Headline',
    headPlaceholder: 'e.g. Full-stack developer & AI researcher',
    orgLabel: 'College / University',
    orgPlaceholder: 'e.g. IIIT Lucknow',
    tagsLabel: 'Skills (separate by comma, then choose level)',
    tagsPlaceholder: 'Python, Figma, React',
    cta: 'Create student portfolio'
  },
  Faculty: {
    nameLabel: 'Faculty name & title',
    headLabel: 'Academic designation & lab',
    headPlaceholder: 'e.g. Associate Professor, Computer Vision Lab',
    orgLabel: 'Department & University',
    orgPlaceholder: 'e.g. Dept. of CSE, IIT Madras',
    tagsLabel: 'Research domains (separate by commas)',
    tagsPlaceholder: 'Machine Learning, NLP, Robotics',
    cta: 'Launch faculty workspace'
  },
  Recruiter: {
    nameLabel: 'Recruiter full name',
    headLabel: 'Hiring title',
    headPlaceholder: 'e.g. Senior Technical Recruiter',
    orgLabel: 'Company name',
    orgPlaceholder: 'e.g. Atlassian',
    tagsLabel: 'Skills you are hiring for (separate by commas)',
    tagsPlaceholder: 'React, Python, Kotlin',
    cta: 'Launch recruiter workspace'
  },
  Organization: {
    nameLabel: 'Organization name',
    headLabel: 'Tagline / Mission',
    headPlaceholder: 'e.g. National open-source & student innovation network',
    orgLabel: 'Sector / Category',
    orgPlaceholder: 'e.g. Hackathon Host / Tech Enterprise',
    tagsLabel: 'Focus domains (separate by commas)',
    tagsPlaceholder: 'AI, Web, Design, FinTech',
    cta: 'Launch organization hub'
  }
};

function drawRoles() {
  roleGrid.innerHTML = Object.keys(ROLES)
    .map(r => `
      <div class="col">
        <button type="button" class="role-card btn text-start border-0 p-4 w-100 h-100 ${state.role === r ? 'sel' : ''}" data-r="${r}">
          <h3 class="fs-4 mb-2">${r}</h3>
          <p class="small mb-0">${ROLES[r][0]}</p>
        </button>
      </div>`)
    .join('');

  roleGrid.querySelectorAll('button').forEach(btn => {
    btn.onclick = () => {
      state.role = btn.dataset.r;
      saveState();
      drawRoles();
      drawForm();
    };
  });
}

function drawForm() {
  const cfg = roleFormConfig[state.role];
  const isStudent = state.role === 'Student';

  formWrap.innerHTML = `
    <form class="signup-box p-4 p-md-5 mt-2" id="su">
      <div class="d-flex align-items-center justify-content-between mb-3">
        <h3 class="fs-3 mb-0">${esc(state.role)} setup</h3>
        <span class="badge rounded-pill text-bg-primary">${isStudent ? 'Portfolio + PDF Resume' : 'Hiring & Discovery Hub'}</span>
      </div>
      <div class="mb-3">
        <label class="form-label fw-medium">${cfg.nameLabel}</label>
        <input class="form-control rounded-3 py-2" type="text" name="name" required>
      </div>
      <div class="mb-3">
        <label class="form-label fw-medium">${cfg.headLabel}</label>
        <input class="form-control rounded-3 py-2" type="text" name="head" placeholder="${cfg.headPlaceholder}" required>
      </div>
      <div class="mb-3">
        <label class="form-label fw-medium">${cfg.orgLabel}</label>
        <input class="form-control rounded-3 py-2" type="text" name="org" placeholder="${cfg.orgPlaceholder}" required>
      </div>
      ${!isStudent ? `
        <div class="mb-3">
          <label class="form-label fw-medium">Official website (optional)</label>
          <input class="form-control rounded-3 py-2" type="url" name="website" placeholder="https://...">
        </div>` : ''}
      <div class="mb-4">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <label class="form-label fw-medium mb-0">${cfg.tagsLabel}</label>
          ${isStudent ? `
            <select class="form-select form-select-sm w-auto rounded-pill" id="defaultSkillLevel" aria-label="Default skill level">
              <option value="Beginner">Default: Beginner</option>
              <option value="Intermediate" selected>Default: Intermediate</option>
              <option value="Expert">Default: Expert</option>
            </select>` : ''}
        </div>
        <div class="island-box" id="skillBox">
          <div class="d-contents" id="skillList"></div>
          <input type="text" id="skillInput" placeholder="${cfg.tagsPlaceholder}">
        </div>
      </div>
      <button class="btn pill" type="submit">${cfg.cta}</button>
    </form>`;

  const getSkills = initSkillIslands('skillBox', 'skillList', 'skillInput', isStudent ? 'defaultSkillLevel' : null);

  document.getElementById('su').onsubmit = e => {
    e.preventDefault();
    const data = new FormData(e.target);
    const list = getSkills();
    const user = {
      name: data.get('name').trim(),
      head: data.get('head').trim(),
      org: data.get('org').trim(),
      role: state.role,
      bio: '',
      email: '',
      phone: '',
      age: '',
      city: '',
      country: '',
      website: normalizeUrl(data.get('website')),
      photo: '',
      skills: [],
      looking: [],
      projects: [],
      exp: [],
      edu: [],
      courses: [],
      langs: [],
      tl: []
    };

    if (isStudent) {
      user.skills = list;
    } else {
      user.looking = list.map(x => x[0]);
    }

    state.user = user;
    state.notes = [];
    saveState();
    addNote(`Welcome to Folio Forge, ${user.name.split(' ')[0]}. Your ${state.role} workspace is ready.`);
    showToast(`${state.role} account created`);
    location.href = isStudent ? 'profile.html' : 'discover.html';
  };
}

drawRoles();
drawForm();
