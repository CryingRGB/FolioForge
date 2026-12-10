initShell('profile');

const root = document.getElementById('profile-root');
const msgModal = new bootstrap.Modal(document.getElementById('msgModal'));

function getScore(p) {
  const skills = (p.skills || []).map(normalizeSkill);
  const avg = skills.length
    ? skills.reduce((t, s) => t + SKILL_LEVELS[s[1]].pts, 0) / skills.length
    : 50;
  const extras = (p.projects || []).length + (p.tl || []).length + (p.exp || []).length + (p.edu || []).length + (p.courses || []).length;
  return Math.min(99, Math.round(avg * 0.72 + Math.min(extras, 6) * 4.5));
}

function getEndorsements(id, skill) {
  const base = id === 'me' ? 0 : ((id + skill).split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 9) + 2;
  return base + ((state.endm || {})[`${id}|${skill}`] ? 1 : 0);
}

function openMsg(name) {
  document.getElementById('msgTitle').textContent = `Message ${name}`;
  const box = document.getElementById('msgText');
  box.value = '';
  const presets = ['I reviewed your portfolio and resume. Can we talk?', 'We have an opening that matches your skills.', 'Would you like to collaborate on a research project?'];
  const quick = document.getElementById('quickMsgs');
  quick.innerHTML = presets.map(t => `<button type="button" class="btn tag">${t}</button>`).join('');
  quick.querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      box.value = b.textContent;
    };
  });
  document.getElementById('msgSend').onclick = () => {
    if (!box.value.trim()) return showToast('Write a message first');
    msgModal.hide();
    addNote(`Message sent to ${name}`);
    showToast('Message sent');
  };
  msgModal.show();
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 360;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function flushOpenPersonalForm() {
  if (!state.user || state.user.role !== 'Student') return;
  const cName = document.getElementById('cName');
  if (!cName) return;
  const nextName = cName.value.trim();
  if (nextName) state.user.name = nextName;
  state.user.head = document.getElementById('cHead').value.trim();
  state.user.age = document.getElementById('cAge').value.trim();
  state.user.phone = document.getElementById('cPhone').value.trim();
  state.user.email = document.getElementById('cEmail').value.trim();
  state.user.website = document.getElementById('cWeb').value.trim();
  state.user.org = document.getElementById('cOrg').value.trim();
  state.user.city = document.getElementById('cCity').value.trim();
  state.user.country = document.getElementById('cCountry').value.trim();
  state.user.bio = document.getElementById('cBio').value.trim();
  saveState();
}

function getCurrentPerson() {
  const id = new URLSearchParams(location.search).get('id') || 'me';
  if (id === 'me') {
    if (!state.user) return null;
    return {
      id: 'me',
      role: state.user.role || 'Student',
      name: state.user.name || 'Your Name',
      head: state.user.head || '',
      bio: state.user.bio || '',
      college: state.user.org || '',
      cat: state.user.role || 'Student',
      email: state.user.email || '',
      phone: state.user.phone || '',
      age: state.user.age || '',
      city: state.user.city || '',
      country: state.user.country || '',
      website: state.user.website || '',
      photo: state.user.photo || '',
      skills: (state.user.skills || []).map(normalizeSkill),
      looking: state.user.looking || [],
      projects: state.user.projects || [],
      exp: state.user.exp || [],
      edu: state.user.edu || [],
      courses: state.user.courses || [],
      langs: state.user.langs || [],
      tl: state.user.tl || [],
      mine: true
    };
  }
  return PEOPLE.find(x => x.id === id) || null;
}

/* ============================================================================
   NON-STUDENT HUBS (FACULTY / RECRUITER / ORGANIZATION) — NO STUDENT RESUME
============================================================================ */
function renderNonStudentHub(person) {
  const role = person.role;
  const isFaculty = role === 'Faculty';
  const isRecruiter = role === 'Recruiter';
  const isOrg = role === 'Organization';

  const shortlisted = PEOPLE.filter(p => state.sv[p.id]);
  const myOpps = state.customOpps || [];
  const tagsLabel = isFaculty ? 'Research Domains' : isRecruiter ? 'Skills Hiring For' : 'Focus Areas';

  root.innerHTML = `
    <div style="${sty(person)}">
      <section class="phero py-5" id="ph">
        <div class="container py-4 position-relative">
          <div class="row g-4 align-items-center">
            <div class="col-auto">
              <div class="mono mono-lg">${esc(ini(person.name))}</div>
            </div>
            <div class="col">
              <span class="badge rounded-pill badge-accent mb-2 px-3 py-2">${esc(role)} Workspace</span>
              <h1>${esc(person.name)}</h1>
              <p class="fs-4 text-secondary mb-2">${esc(person.head)}</p>
              ${tags([person.college, person.city, person.website].filter(Boolean))}

              <div class="d-flex flex-wrap gap-3 mt-4">
                <div class="stat-tile">
                  <b class="fs-3 d-block">${shortlisted.length}</b>
                  <small class="text-secondary">Shortlisted Students</small>
                </div>
                <div class="stat-tile">
                  <b class="fs-3 d-block">${myOpps.length}</b>
                  <small class="text-secondary">Published Openings</small>
                </div>
                <div class="stat-tile">
                  <b class="fs-3 d-block">${person.looking.length}</b>
                  <small class="text-secondary">${esc(tagsLabel)}</small>
                </div>
              </div>

              <div class="d-flex flex-wrap gap-2 mt-4">
                <a class="btn pill" href="discover.html">Browse Student Resumes</a>
                <a class="btn pill ghost text-white" href="jobs.html">Manage Opportunities</a>
                <button type="button" class="btn pill ghost text-white" id="switchRoleBtn">Switch Account / Role</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="py-5">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-6">
              <div class="info-card p-4 h-100">
                <h2 class="fs-3 mb-2">${esc(tagsLabel)}</h2>
                <p class="small text-secondary mb-3">
                  ${isFaculty
                    ? 'Students matching your research domains appear at the top of Discover.'
                    : isRecruiter
                      ? 'Every student in Discover is scored automatically against these required skills.'
                      : 'Students with these skills are notified when you publish hackathons or programs.'}
                </p>
                <div class="d-flex flex-wrap gap-2 mb-3">
                  ${person.looking.length
                    ? person.looking.map((t, i) => `
                        <span class="tag d-inline-flex align-items-center gap-2 py-2 px-3">
                          <strong style="color:var(--tx)">${esc(t)}</strong>
                          <button type="button" class="btn btn-sm p-0 text-secondary" data-del-look="${i}">&times;</button>
                        </span>`).join('')
                    : '<p class="text-secondary small mb-0">No target skills added yet.</p>'}
                </div>
                <div class="d-flex gap-2">
                  <input type="text" class="form-control rounded-pill px-3" id="newLookInput" placeholder="Add keyword (e.g. Python, Figma, Robotics)">
                  <button type="button" class="btn pill sm" id="addLookBtn">Add</button>
                </div>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="info-card p-4 h-100">
                <h2 class="fs-3 mb-2">${isFaculty ? 'Publish Research / Fellowship' : isRecruiter ? 'Post Job / Internship' : 'Publish Hackathon / Event'}</h2>
                <p class="small text-secondary mb-3">Listings appear immediately on the Opportunities board with a direct link to your official site.</p>
                <div class="row g-2 mb-2">
                  <div class="col-md-4">
                    <select class="form-select rounded-3" id="hubOpType">
                      ${isFaculty
                        ? '<option value="Fellowship">Fellowship</option><option value="Internship">Research Intern</option>'
                        : isRecruiter
                          ? '<option value="Job">Job</option><option value="Internship">Internship</option>'
                          : '<option value="Hackathon">Hackathon</option><option value="Competition">Competition</option><option value="Fellowship">Fellowship</option>'}
                    </select>
                  </div>
                  <div class="col-md-8"><input type="text" class="form-control rounded-3" id="hubOpTitle" placeholder="Title"></div>
                </div>
                <div class="row g-2 mb-2">
                  <div class="col-md-7"><input type="url" class="form-control rounded-3" id="hubOpUrl" placeholder="Official website URL (https://...)"></div>
                  <div class="col-md-5"><input type="text" class="form-control rounded-3" id="hubOpDeadline" placeholder="Deadline (e.g. 20 Feb)"></div>
                </div>
                <div class="d-flex gap-2">
                  <input type="text" class="form-control rounded-3" id="hubOpTags" placeholder="Required skills (comma separated)">
                  <button type="button" class="btn pill sm" id="hubPublishBtn">Publish</button>
                </div>
              </div>
            </div>

            <div class="col-12">
              <div class="info-card p-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <h2 class="fs-3 mb-0">Shortlisted Students (${shortlisted.length})</h2>
                  <a href="discover.html" class="btn pill ghost sm">Find more students</a>
                </div>
                ${shortlisted.length ? `
                  <div class="row row-cols-1 row-cols-md-3 g-3">
                    ${shortlisted.map(s => `
                      <div class="col">
                        <div class="p-3 rounded-4 h-100 d-flex flex-column" style="background:var(--card);box-shadow:0 0 0 1px var(--line)">
                          <h4 class="fs-5 mb-1">${esc(s.name)}</h4>
                          <small class="text-secondary d-block mb-2">${esc(s.college)}</small>
                          <p class="small text-secondary mb-3">${esc(s.head)}</p>
                          <div class="d-flex gap-2 mt-auto">
                            <button type="button" class="btn pill sm" data-hub-resume="${s.id}">Resume</button>
                            <a href="profile.html?id=${s.id}" class="btn pill ghost sm">Portfolio</a>
                          </div>
                        </div>
                      </div>`).join('')}
                  </div>` : '<p class="text-secondary mb-0">No students shortlisted yet. Open Discover to inspect student resumes and shortlist candidates.</p>'}
              </div>
            </div>

            ${isOrg || myOpps.length ? `
              <div class="col-12">
                <div class="info-card p-4">
                  <h2 class="fs-3 mb-3">Your Published Opportunities (${myOpps.length})</h2>
                  ${myOpps.length ? myOpps.map((o, i) => `
                    <div class="tl-item py-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
                      <div>
                        <strong>${esc(o.title)}</strong> <span class="badge bg-secondary ms-1">${esc(o.type)}</span>
                        <div class="small text-secondary">${esc(o.org)} • Closes ${esc(o.deadline)} • <a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer" class="text-decoration-underline">${esc(o.url)}</a></div>
                      </div>
                      <button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-3" data-del-opp="${i}">Remove</button>
                    </div>`).join('') : '<p class="text-secondary mb-0">No opportunities published yet.</p>'}
                </div>
              </div>` : ''}
          </div>
        </div>
      </section>
    </div>`;

  const ph = document.getElementById('ph');
  ph.onmousemove = e => {
    const r = ph.getBoundingClientRect();
    ph.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ph.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  document.getElementById('switchRoleBtn').onclick = () => {
    location.href = 'signup.html';
  };

  document.getElementById('addLookBtn').onclick = () => {
    const val = document.getElementById('newLookInput').value.trim();
    if (!val) return;
    val.split(',').map(x => x.trim()).filter(Boolean).forEach(k => {
      if (!state.user.looking.some(x => x.toLowerCase() === k.toLowerCase())) {
        state.user.looking.push(k);
      }
    });
    saveState();
    renderProfile();
  };

  document.querySelectorAll('[data-del-look]').forEach(btn => {
    btn.onclick = () => {
      state.user.looking.splice(+btn.dataset.delLook, 1);
      saveState();
      renderProfile();
    };
  });

  document.getElementById('hubPublishBtn').onclick = () => {
    const title = document.getElementById('hubOpTitle').value.trim();
    const url = normalizeUrl(document.getElementById('hubOpUrl').value);
    const deadline = document.getElementById('hubOpDeadline').value.trim() || 'Open';
    const type = document.getElementById('hubOpType').value;
    const opTags = document.getElementById('hubOpTags').value.split(',').map(x => x.trim()).filter(Boolean);
    if (!title) return showToast('Enter a title');
    if (!url) return showToast('Enter the official website URL');

    state.customOpps.unshift({
      type,
      title,
      org: person.college || person.name,
      deadline,
      tags: opTags.length ? opTags : ['General'],
      url,
      postedBy: person.name
    });
    saveState();
    addNote(`Published ${type}: ${title}`);
    showToast('Published to Opportunities');
    renderProfile();
  };

  document.querySelectorAll('[data-hub-resume]').forEach(btn => {
    btn.onclick = () => {
      const s = PEOPLE.find(x => x.id === btn.dataset.hubResume);
      if (s) openStudentResumeModal(s, false);
    };
  });

  document.querySelectorAll('[data-del-opp]').forEach(btn => {
    btn.onclick = () => {
      state.customOpps.splice(+btn.dataset.delOpp, 1);
      saveState();
      renderProfile();
    };
  });
}

/* ============================================================================
   STUDENT PORTFOLIO & INFOGRAPHIC RESUME STUDIO
============================================================================ */
function renderProfile() {
  const person = getCurrentPerson();

  if (!person) {
    root.innerHTML = `
      <div class="page-wrap">
        <div class="container">
          <h1>No profile yet.</h1>
          <p class="lead-mut mt-2">Create an account for your role, or browse student portfolios and resumes in Discover.</p>
          <div class="d-flex flex-wrap gap-2 mt-3">
            <a class="btn pill" href="signup.html">Create account</a>
            <a class="btn pill ghost" href="discover.html">Browse Discover</a>
          </div>
        </div>
      </div>`;
    return;
  }

  if (person.mine && person.role !== 'Student') {
    renderNonStudentHub(person);
    return;
  }

  const editable = Boolean(person.mine);
  const skills = (person.skills || []).map(normalizeSkill);
  const expList = person.exp || [];
  const eduList = person.edu || [];
  const courseList = person.courses || [];
  const langList = person.langs || [];

  root.innerHTML = `
    <div style="${sty(person)}">
      <section class="phero py-5" id="ph">
        <div class="container py-4 position-relative">
          <div class="row g-4 align-items-center">
            <div class="col-auto text-center">
              <div class="mono mono-lg mx-auto">
                ${person.photo ? `<img src="${person.photo}" alt="${esc(person.name)}">` : esc(ini(person.name))}
              </div>
              ${editable ? `
                <div class="mt-2 d-flex justify-content-center gap-1">
                  <label class="btn btn-sm btn-outline-light rounded-pill px-2 py-0" style="font-size:11px;cursor:pointer;">
                    ${person.photo ? 'Change photo' : 'Add photo'}
                    <input type="file" id="photoInput" accept="image/*" hidden>
                  </label>
                  ${person.photo ? `<button type="button" class="btn btn-sm btn-outline-secondary rounded-pill px-2 py-0" id="removePhoto" style="font-size:11px;">&times;</button>` : ''}
                </div>` : ''}
            </div>
            <div class="col">
              <h1>${esc(person.name)}</h1>
              <p class="fs-4 text-secondary mb-2">${esc(person.head)}</p>
              ${person.bio ? `<p class="text-light opacity-75 mb-3" style="max-width:62ch;">${esc(person.bio)}</p>` : ''}
              ${tags([person.college, 'Student', person.age ? `Age: ${person.age}` : '', [person.city, person.country].filter(Boolean).join(', ')].filter(Boolean))}
              ${(person.email || person.phone || person.website) ? `
                <div class="d-flex flex-wrap gap-3 small text-secondary mt-3">
                  ${person.email ? `<span>${esc(person.email)}</span>` : ''}
                  ${person.phone ? `<span>${esc(person.phone)}</span>` : ''}
                  ${person.website ? `<a href="${esc(normalizeUrl(person.website))}" target="_blank" rel="noopener noreferrer" style="color:#d65c5c">${esc(person.website)} ↗</a>` : ''}
                </div>` : ''}

              <div class="d-flex align-items-center gap-3 mt-4">
                <div class="score-wrap position-relative">
                  <div class="score-ring" id="sc" style="--v:${getScore(person)}"></div>
                  <span id="scn">0</span>
                </div>
                <div>
                  <b class="fs-5 d-block">Forge score</b>
                  <small class="text-secondary">Skills, projects, experience and education combined</small>
                </div>
              </div>

              <div class="d-flex flex-wrap gap-2 mt-4">
                ${editable ? `
                  <button type="button" class="btn pill" id="dlResume">Download Resume</button>
                  <button type="button" class="btn pill ghost text-white" id="toggleContact">Edit Personal Info &amp; Bio</button>
                ` : `
                  <button type="button" class="btn pill" id="viewOtherResume">View / Download Resume</button>
                  <button type="button" class="btn pill ghost text-white" id="cn">${state.cn[person.id] ? 'Request sent' : 'Connect'}</button>
                  <button type="button" class="btn pill ghost text-white" id="sv">${state.sv[person.id] ? 'Shortlisted ✓' : 'Shortlist'}</button>
                  <button type="button" class="btn pill ghost text-white" id="ms">Message</button>
                `}
              </div>
            </div>
          </div>
        </div>
      </section>

      ${editable ? `
        <section class="collapse" id="contactEditor">
          <div class="container pt-4">
            <div class="edit-box p-4">
              <h3 class="fs-5 mb-3">Personal Info, Contact &amp; Profile Summary</h3>
              <div class="row g-2 mb-2">
                <div class="col-md-4"><input class="form-control rounded-3" type="text" id="cName" placeholder="Full name" value="${esc(person.name)}"></div>
                <div class="col-md-5"><input class="form-control rounded-3" type="text" id="cHead" placeholder="Headline" value="${esc(person.head)}"></div>
                <div class="col-md-3"><input class="form-control rounded-3" type="text" id="cAge" placeholder="Age (e.g. 21)" value="${esc(person.age)}"></div>
              </div>
              <div class="row g-2 mb-2">
                <div class="col-md-3"><input class="form-control rounded-3" type="text" id="cPhone" placeholder="Phone (+91 ...)" value="${esc(person.phone)}"></div>
                <div class="col-md-3"><input class="form-control rounded-3" type="email" id="cEmail" placeholder="Email address" value="${esc(person.email)}"></div>
                <div class="col-md-3"><input class="form-control rounded-3" type="text" id="cWeb" placeholder="Website / GitHub / Portfolio" value="${esc(person.website)}"></div>
                <div class="col-md-3"><input class="form-control rounded-3" type="text" id="cOrg" placeholder="College / University" value="${esc(person.college)}"></div>
              </div>
              <div class="row g-2 mb-3">
                <div class="col-md-6"><input class="form-control rounded-3" type="text" id="cCity" placeholder="City (e.g. Lucknow)" value="${esc(person.city)}"></div>
                <div class="col-md-6"><input class="form-control rounded-3" type="text" id="cCountry" placeholder="Country (e.g. India)" value="${esc(person.country)}"></div>
              </div>
              <div class="mb-3">
                <textarea class="form-control rounded-3" id="cBio" rows="3" placeholder="Profile summary / bio for your resume">${esc(person.bio)}</textarea>
              </div>
              <button type="button" class="btn pill sm" id="saveContact">Save details</button>
            </div>
          </div>
        </section>` : ''}

      <div class="pnav sticky-top py-2 d-flex justify-content-center">
        <div class="tabs d-inline-flex flex-wrap gap-1 rounded-pill p-1">
          <button type="button" class="btn on" data-j="sec-sk">Skills</button>
          <button type="button" class="btn" data-j="sec-wk">Work</button>
          ${(editable || expList.length) ? '<button type="button" class="btn" data-j="sec-exp">Experience</button>' : ''}
          ${(editable || eduList.length) ? '<button type="button" class="btn" data-j="sec-edu">Education</button>' : ''}
          ${(editable || courseList.length || langList.length || person.tl.length) ? '<button type="button" class="btn" data-j="sec-more">Courses &amp; More</button>' : ''}
        </div>
      </div>

      <section class="py-5" id="sec-sk">
        <div class="container pt-3">
          <h2 class="display-5">Skills.</h2>
          <p class="lead-mut">Tap a skill to endorse it.</p>
          <div class="d-flex flex-wrap gap-4 mt-4 go" id="sk">
            ${skills.length ? skills.map((s, idx) => {
              const info = SKILL_LEVELS[s[1]];
              const n = getEndorsements(person.id, s[0]);
              const on = Boolean((state.endm || {})[`${person.id}|${s[0]}`]);
              return `
                <div class="sk-card text-center">
                  <button type="button" class="sk btn border-0 p-0 text-center ${on ? 'on' : ''}" data-s="${esc(s[0])}">
                    <div class="position-relative">
                      <div class="ring" style="--v:${info.pct}"></div>
                      <b>${info.short}</b>
                    </div>
                    <span class="d-block fw-medium mt-2">${esc(s[0])}</span>
                    <small class="d-block text-secondary">${esc(s[1])}</small>
                    <small class="en d-inline-block rounded-pill px-3 py-1 mt-2">${n ? `${n} ${n === 1 ? 'endorsement' : 'endorsements'}` : 'Endorse'}</small>
                  </button>
                  ${editable ? `
                    <div class="d-flex justify-content-center align-items-center gap-1 mt-2">
                      <select class="form-select form-select-sm w-auto lvl-select" data-edit-lvl="${idx}" aria-label="Change level for ${esc(s[0])}">
                        ${Object.keys(SKILL_LEVELS).map(l => `<option value="${l}" ${l === s[1] ? 'selected' : ''}>${l}</option>`).join('')}
                      </select>
                      <button type="button" class="btn btn-sm text-secondary p-0 px-1" data-del-sk="${idx}" aria-label="Remove ${esc(s[0])}">&times;</button>
                    </div>` : ''}
                </div>`;
            }).join('') : '<p class="lead-mut">No skills yet.</p>'}
          </div>

          ${editable ? `
            <div class="d-flex flex-wrap align-items-center gap-2 mt-4">
              <div class="island-box flex-grow-1 rounded-pill px-3" id="pSkillBox">
                <div class="d-contents" id="pSkillList"></div>
                <input type="text" id="ns" placeholder="Add skills separated by commas, e.g. Python, Figma">
              </div>
              <select class="form-select rounded-pill w-auto" id="nsLevel" aria-label="Default skill level">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate" selected>Intermediate</option>
                <option value="Expert">Expert</option>
              </select>
              <button type="button" class="btn pill sm" id="as">Add skill</button>
            </div>` : ''}
        </div>
      </section>

      <section class="py-5" id="sec-wk">
        <div class="container pt-2">
          <h2 class="display-5">Work.</h2>
          <p class="lead-mut">Tap a card to flip it. Swipe or shuffle for the next one.</p>
          <div class="deck mx-auto mt-5" id="deck">
            ${person.projects.length ? person.projects.map((j, i) => `
              <div class="fc">
                <div class="fi">
                  <div class="ff fr p-4 d-flex flex-column justify-content-end">
                    <div class="d-flex justify-content-between align-items-center mb-auto">
                      <small class="opacity-75">Project ${i + 1} of ${person.projects.length}</small>
                      <div class="d-flex align-items-center gap-2">
                        ${j[2] ? `<a href="${esc(j[2])}" target="_blank" rel="noopener noreferrer" class="badge rounded-pill bg-dark bg-opacity-50 text-white text-decoration-none px-2 py-1 no-flip">GitHub ↗</a>` : ''}
                        ${editable ? `<button type="button" class="btn btn-sm text-white p-0 px-1 no-flip" data-del-proj="${i}" aria-label="Remove project">&times;</button>` : ''}
                      </div>
                    </div>
                    <h3 class="fs-3">${esc(j[0])}</h3>
                    <span class="small opacity-75 mt-2">Tap to flip</span>
                  </div>
                  <div class="ff bk p-4 d-flex flex-column justify-content-start gap-2">
                    <small class="fw-semibold" style="color:var(--a1)">The result</small>
                    <p class="fs-6 mb-0">${esc(j[1])}</p>
                    ${j[2] ? `<a href="${esc(j[2])}" target="_blank" rel="noopener noreferrer" class="btn pill sm mt-auto align-self-start no-flip">View on GitHub ↗</a>` : ''}
                  </div>
                </div>
              </div>`).join('') : '<div class="p-5 text-center rounded-4" style="background:var(--bg2);color:var(--mut)">Add your first project to start telling your story.</div>'}
          </div>

          ${person.projects.length > 1 ? `
            <div class="d-flex justify-content-center align-items-center gap-3 mt-4">
              <button type="button" class="btn pill ghost sm" id="dp">Previous</button>
              <span class="text-secondary" id="dc"></span>
              <button type="button" class="btn pill sm" id="dn">Shuffle next</button>
            </div>` : ''}

          ${editable ? `
            <div class="row g-2 mt-4">
              <div class="col-md-3"><input class="form-control rounded-pill px-3" type="text" id="pt" placeholder="Project title"></div>
              <div class="col-md-4"><input class="form-control rounded-pill px-3" type="text" id="pd" placeholder="What did it achieve?"></div>
              <div class="col-md-3"><input class="form-control rounded-pill px-3" type="url" id="pg" placeholder="GitHub link (optional)"></div>
              <div class="col-md-2 d-grid"><button type="button" class="btn pill sm" id="ap">Add project</button></div>
            </div>` : ''}
        </div>
      </section>

      ${(editable || expList.length) ? `
        <section class="py-5" id="sec-exp">
          <div class="container">
            <h2 class="display-5 mb-4">Experience.</h2>
            ${expList.length ? `
              <div class="row g-3">
                ${expList.map((x, i) => `
                  <div class="col-md-6">
                    <div class="info-card p-4 h-100 position-relative">
                      ${editable ? `<button type="button" class="btn btn-sm text-secondary position-absolute top-0 end-0 m-3" data-del-exp="${i}">&times;</button>` : ''}
                      <h3 class="fs-4 mb-1">${esc(x[1])}</h3>
                      <div class="fw-medium mb-1" style="color:#d99e6c">${esc(x[0])}</div>
                      ${x[2] ? `<small class="d-block text-secondary mb-2">${esc(x[2])}</small>` : ''}
                      ${x[3] ? `<p class="small text-secondary mb-0">${esc(x[3])}</p>` : ''}
                    </div>
                  </div>`).join('')}
              </div>` : '<p class="lead-mut">No experience added yet.</p>'}

            ${editable ? `
              <div class="row g-2 mt-3">
                <div class="col-md-3"><input class="form-control rounded-pill px-3" type="text" id="exOrg" placeholder="Company / Organization"></div>
                <div class="col-md-3"><input class="form-control rounded-pill px-3" type="text" id="exRole" placeholder="Role / Title"></div>
                <div class="col-md-2"><input class="form-control rounded-pill px-3" type="text" id="exTime" placeholder="Years (e.g. 2025)"></div>
                <div class="col-md-2"><input class="form-control rounded-pill px-3" type="text" id="exDesc" placeholder="Key highlight"></div>
                <div class="col-md-2 d-grid"><button type="button" class="btn pill sm" id="addExp">Add experience</button></div>
              </div>` : ''}
          </div>
        </section>` : ''}

      ${(editable || eduList.length) ? `
        <section class="py-5" id="sec-edu">
          <div class="container">
            <h2 class="display-5 mb-4">Education.</h2>
            ${eduList.length ? `
              <div class="row g-3">
                ${eduList.map((e, i) => `
                  <div class="col-md-6">
                    <div class="info-card p-4 h-100 position-relative">
                      ${editable ? `<button type="button" class="btn btn-sm text-secondary position-absolute top-0 end-0 m-3" data-del-edu="${i}">&times;</button>` : ''}
                      <h3 class="fs-4 mb-1">${esc(e[0])}</h3>
                      <div class="fw-medium mb-1" style="color:#d99e6c">${esc(e[1])}</div>
                      <small class="text-secondary">${[e[2], e[3]].filter(Boolean).map(esc).join(' • ')}</small>
                    </div>
                  </div>`).join('')}
              </div>` : '<p class="lead-mut">Add your degree, school, or coursework.</p>'}

            ${editable ? `
              <div class="row g-2 mt-3">
                <div class="col-md-3"><input class="form-control rounded-pill px-3" type="text" id="edDeg" placeholder="Degree / Program"></div>
                <div class="col-md-3"><input class="form-control rounded-pill px-3" type="text" id="edInst" placeholder="School / University" value="${esc(person.college)}"></div>
                <div class="col-md-2"><input class="form-control rounded-pill px-3" type="text" id="edYear" placeholder="Years (e.g. 2022–2026)"></div>
                <div class="col-md-2"><input class="form-control rounded-pill px-3" type="text" id="edGrade" placeholder="Grade / Summary"></div>
                <div class="col-md-2 d-grid"><button type="button" class="btn pill sm" id="addEdu">Add education</button></div>
              </div>` : ''}
          </div>
        </section>` : ''}

      ${(editable || courseList.length || langList.length || person.tl.length) ? `
        <section class="py-5 mb-5" id="sec-more">
          <div class="container">
            <div class="row g-5">
              ${(editable || courseList.length) ? `
                <div class="col-lg-6">
                  <h2 class="display-6 mb-3">Courses &amp; Certifications.</h2>
                  <div class="d-flex flex-wrap gap-3 mb-3">
                    ${courseList.length ? courseList.map((c, i) => `
                      <div class="course-badge d-flex flex-column align-items-center justify-content-center text-center p-2">
                        ${editable ? `<button type="button" class="btn btn-sm p-0 text-secondary position-absolute top-0 end-0 m-2" data-del-course="${i}">&times;</button>` : ''}
                        <strong class="small lh-sm">${esc(c[0])}</strong>
                        ${c[1] ? `<small class="text-secondary mt-1" style="font-size:11px;">${esc(c[1])}</small>` : ''}
                      </div>`).join('') : '<p class="text-secondary mb-0">Add certifications or courses for your resume badges.</p>'}
                  </div>
                  ${editable ? `
                    <div class="row g-2">
                      <div class="col-6"><input class="form-control rounded-pill px-3" type="text" id="crsName" placeholder="Course / Certificate name"></div>
                      <div class="col-4"><input class="form-control rounded-pill px-3" type="text" id="crsYear" placeholder="Issuer / Year"></div>
                      <div class="col-2 d-grid"><button type="button" class="btn pill sm" id="addCourse">Add</button></div>
                    </div>` : ''}
                </div>` : ''}

              ${(editable || langList.length) ? `
                <div class="col-lg-6">
                  <h2 class="display-6 mb-3">Languages.</h2>
                  <div class="d-flex flex-wrap gap-2 mb-3">
                    ${langList.length ? langList.map((l, i) => `
                      <span class="tag d-inline-flex align-items-center gap-2 py-2 px-3">
                        <strong style="color:var(--tx)">${esc(l[0])}</strong>
                        <span style="color:#d99e6c">${'★'.repeat(LANG_STARS[l[1]] || 4)}${'☆'.repeat(5 - (LANG_STARS[l[1]] || 4))} <span class="text-secondary">(${esc(l[1])})</span></span>
                        ${editable ? `<button type="button" class="btn btn-sm p-0 text-secondary" data-del-lang="${i}">&times;</button>` : ''}
                      </span>`).join('') : '<p class="text-secondary mb-0">No languages listed yet.</p>'}
                  </div>
                  ${editable ? `
                    <div class="d-flex flex-wrap gap-2">
                      <input class="form-control rounded-pill px-3 flex-grow-1" type="text" id="langName" placeholder="Language (e.g. English)">
                      <select class="form-select rounded-pill w-auto" id="langLvl">
                        <option value="Native">Native (5★)</option>
                        <option value="Fluent" selected>Fluent (4★)</option>
                        <option value="Conversational">Conversational (3★)</option>
                        <option value="Basic">Basic (2★)</option>
                      </select>
                      <button type="button" class="btn pill sm" id="addLang">Add</button>
                    </div>` : ''}
                </div>` : ''}

              ${(editable || person.tl.length) ? `
                <div class="col-12">
                  <h2 class="display-6 mb-3">Milestones.</h2>
                  ${person.tl.length ? person.tl.map((t, i) => `
                    <div class="tl-item py-3 row align-items-center fs-5">
                      <b class="col-3 col-md-2 text-secondary fw-medium">${esc(t[0])}</b>
                      <span class="col">${esc(t[1])}</span>
                      ${editable ? `<div class="col-auto"><button type="button" class="btn btn-sm text-secondary" data-del-tl="${i}">&times;</button></div>` : ''}
                    </div>`).join('') : '<p class="text-secondary">Add awards, hackathons, or key milestones.</p>'}
                  ${editable ? `
                    <div class="row g-2 mt-2">
                      <div class="col-3 col-md-2"><input class="form-control rounded-pill px-3" type="text" id="tlYear" placeholder="Year"></div>
                      <div class="col-6 col-md-8"><input class="form-control rounded-pill px-3" type="text" id="tlText" placeholder="Achievement or milestone"></div>
                      <div class="col-3 col-md-2 d-grid"><button type="button" class="btn pill sm" id="addTl">Add</button></div>
                    </div>` : ''}
                </div>` : ''}
            </div>
          </div>
        </section>` : ''}
    </div>`;

  const sc = document.getElementById('sc');
  const scn = document.getElementById('scn');
  const target = +sc.style.getPropertyValue('--v');
  let t0 = null;
  const step = ts => {
    t0 = t0 || ts;
    const t = Math.min(1, (ts - t0) / 1400);
    const e = 1 - Math.pow(1 - t, 3);
    sc.style.setProperty('--k', e);
    scn.textContent = Math.round(target * e);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);

  const ph = document.getElementById('ph');
  ph.onmousemove = e => {
    const r = ph.getBoundingClientRect();
    ph.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ph.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  if (editable) {
    document.getElementById('dlResume').onclick = () => {
      flushOpenPersonalForm();
      const latest = getCurrentPerson();
      openStudentResumeModal(latest, true);
    };

    const photoInput = document.getElementById('photoInput');
    if (photoInput) {
      photoInput.onchange = async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          state.user.photo = await compressPhoto(file);
          saveState();
          showToast('Profile photo updated');
          renderProfile();
        } catch (err) {
          showToast('Could not load image');
        }
      };
    }

    const removePhoto = document.getElementById('removePhoto');
    if (removePhoto) {
      removePhoto.onclick = () => {
        state.user.photo = '';
        saveState();
        showToast('Photo removed');
        renderProfile();
      };
    }

    const editorEl = document.getElementById('contactEditor');
    const bsCollapse = new bootstrap.Collapse(editorEl, { toggle: false });
    document.getElementById('toggleContact').onclick = () => bsCollapse.toggle();

    document.getElementById('saveContact').onclick = () => {
      flushOpenPersonalForm();
      showToast('Personal details saved');
      renderProfile();
    };
  } else {
    document.getElementById('viewOtherResume').onclick = () => {
      openStudentResumeModal(person, false);
    };
    document.getElementById('cn').onclick = e => {
      if (!state.user) return showToast('Create an account first');
      state.cn[person.id] = !state.cn[person.id];
      saveState();
      e.target.textContent = state.cn[person.id] ? 'Request sent' : 'Connect';
      showToast(state.cn[person.id] ? 'Connection request sent' : 'Request withdrawn');
    };
    document.getElementById('sv').onclick = e => {
      if (!state.user) return showToast('Create an account first');
      state.sv[person.id] = !state.sv[person.id];
      saveState();
      e.target.textContent = state.sv[person.id] ? 'Shortlisted ✓' : 'Shortlist';
      showToast(state.sv[person.id] ? 'Saved to your shortlist' : 'Removed from shortlist');
    };
    document.getElementById('ms').onclick = () => {
      if (!state.user) return showToast('Create an account first');
      openMsg(person.name);
    };
  }

  document.querySelectorAll('.sk').forEach(btn => {
    btn.onclick = () => {
      const k = `${person.id}|${btn.dataset.s}`;
      state.endm[k] = !state.endm[k];
      saveState();
      const c = getEndorsements(person.id, btn.dataset.s);
      btn.classList.toggle('on', Boolean(state.endm[k]));
      btn.querySelector('.en').textContent = c ? `${c} ${c === 1 ? 'endorsement' : 'endorsements'}` : 'Endorse';
      showToast(state.endm[k] ? `Endorsed ${btn.dataset.s}` : 'Endorsement removed');
    };
  });

  const deck = document.getElementById('deck');
  const cards = [...deck.querySelectorAll('.fc')];
  if (cards.length) {
    let cur = 0;
    let busy = false;
    const paint = () => {
      cards.forEach((c, i) => {
        const o = (i - cur + cards.length) % cards.length;
        c.style.setProperty('--o', Math.min(o, 3));
        c.classList.toggle('hid', o > 2);
        c.classList.remove('flip', 'out');
      });
      const dc = document.getElementById('dc');
      if (dc) dc.textContent = `${cur + 1} / ${cards.length}`;
    };
    const move = dir => {
      if (busy || cards.length < 2) return;
      if (dir < 0) {
        cur = (cur + cards.length - 1) % cards.length;
        paint();
        return;
      }
      busy = true;
      cards[cur].classList.add('out');
      setTimeout(() => {
        cur = (cur + 1) % cards.length;
        paint();
        busy = false;
      }, 280);
    };
    cards.forEach((c, i) => {
      let x0 = null;
      c.onpointerdown = e => {
        if (e.target.closest('.no-flip')) return;
        x0 = e.clientX;
      };
      c.onpointerup = e => {
        if (e.target.closest('.no-flip') || x0 === null) return;
        const dx = e.clientX - x0;
        x0 = null;
        const o = (i - cur + cards.length) % cards.length;
        if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
        else if (o === 0) c.classList.toggle('flip');
        else { cur = i; paint(); }
      };
    });
    const dn = document.getElementById('dn');
    const dp = document.getElementById('dp');
    if (dn) dn.onclick = () => move(1);
    if (dp) dp.onclick = () => move(-1);
    paint();
  }

  document.querySelectorAll('[data-j]').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('[data-j]').forEach(b => b.classList.toggle('on', b === btn));
      const sec = document.getElementById(btn.dataset.j);
      if (sec) window.scrollTo({ top: sec.offsetTop - 105, behavior: 'smooth' });
    };
  });

  if (editable) {
    document.querySelectorAll('[data-edit-lvl]').forEach(sel => {
      sel.onchange = () => {
        state.user.skills[+sel.dataset.editLvl][1] = sel.value;
        saveState();
        renderProfile();
      };
    });

    document.querySelectorAll('[data-del-sk]').forEach(btn => {
      btn.onclick = () => {
        state.user.skills.splice(+btn.dataset.delSk, 1);
        saveState();
        renderProfile();
      };
    });

    const addSkills = () => {
      const list = getNewSkills();
      if (!list.length) return showToast('Enter a skill name first');
      const cur = (state.user.skills || []).map(normalizeSkill);
      list.forEach(([name, lvl]) => {
        const idx = cur.findIndex(x => x[0].toLowerCase() === name.toLowerCase());
        if (idx >= 0) cur[idx][1] = lvl;
        else cur.push([name, lvl]);
      });
      state.user.skills = cur;
      saveState();
      renderProfile();
    };
    const getNewSkills = initSkillIslands('pSkillBox', 'pSkillList', 'ns', 'nsLevel', addSkills);
    document.getElementById('as').onclick = addSkills;

    document.querySelectorAll('[data-del-proj]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        state.user.projects.splice(+btn.dataset.delProj, 1);
        saveState();
        renderProfile();
      };
    });

    document.getElementById('ap').onclick = () => {
      const t = document.getElementById('pt').value.trim();
      const d = document.getElementById('pd').value.trim();
      const g = normalizeUrl(document.getElementById('pg').value);
      if (!t) return showToast('Enter a project title first');
      state.user.projects = (state.user.projects || []).concat([[t, d || 'Details coming soon.', g]]);
      saveState();
      renderProfile();
    };

    document.getElementById('addExp').onclick = () => {
      const org = document.getElementById('exOrg').value.trim();
      const role = document.getElementById('exRole').value.trim();
      const time = document.getElementById('exTime').value.trim();
      const desc = document.getElementById('exDesc').value.trim();
      if (!org && !role) return showToast('Enter company or role');
      state.user.exp = (state.user.exp || []).concat([[role, org || role, time, desc]]);
      saveState();
      renderProfile();
    };

    document.querySelectorAll('[data-del-exp]').forEach(btn => {
      btn.onclick = () => {
        state.user.exp.splice(+btn.dataset.delExp, 1);
        saveState();
        renderProfile();
      };
    });

    document.getElementById('addEdu').onclick = () => {
      const deg = document.getElementById('edDeg').value.trim();
      const inst = document.getElementById('edInst').value.trim();
      const yr = document.getElementById('edYear').value.trim();
      const gr = document.getElementById('edGrade').value.trim();
      if (!deg || !inst) return showToast('Enter degree and institution');
      state.user.edu = (state.user.edu || []).concat([[deg, inst, yr, gr]]);
      saveState();
      renderProfile();
    };

    document.querySelectorAll('[data-del-edu]').forEach(btn => {
      btn.onclick = () => {
        state.user.edu.splice(+btn.dataset.delEdu, 1);
        saveState();
        renderProfile();
      };
    });

    document.getElementById('addCourse').onclick = () => {
      const name = document.getElementById('crsName').value.trim();
      const yr = document.getElementById('crsYear').value.trim();
      if (!name) return showToast('Enter a course or certificate name');
      state.user.courses = (state.user.courses || []).concat([[name, yr]]);
      saveState();
      renderProfile();
    };

    document.querySelectorAll('[data-del-course]').forEach(btn => {
      btn.onclick = () => {
        state.user.courses.splice(+btn.dataset.delCourse, 1);
        saveState();
        renderProfile();
      };
    });

    document.getElementById('addLang').onclick = () => {
      const name = document.getElementById('langName').value.trim();
      const lvl = document.getElementById('langLvl').value;
      if (!name) return showToast('Enter a language');
      state.user.langs = (state.user.langs || []).concat([[name, lvl]]);
      saveState();
      renderProfile();
    };

    document.querySelectorAll('[data-del-lang]').forEach(btn => {
      btn.onclick = () => {
        state.user.langs.splice(+btn.dataset.delLang, 1);
        saveState();
        renderProfile();
      };
    });

    document.getElementById('addTl').onclick = () => {
      const yr = document.getElementById('tlYear').value.trim();
      const tx = document.getElementById('tlText').value.trim();
      if (!yr || !tx) return showToast('Enter year and milestone');
      state.user.tl = (state.user.tl || []).concat([[yr, tx]]);
      saveState();
      renderProfile();
    };

    document.querySelectorAll('[data-del-tl]').forEach(btn => {
      btn.onclick = () => {
        state.user.tl.splice(+btn.dataset.delTl, 1);
        saveState();
        renderProfile();
      };
    });
  }
}

renderProfile();
