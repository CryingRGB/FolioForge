initShell('discover');

const lead = document.getElementById('discover-lead');
const queryInput = document.getElementById('q');
const sortSelect = document.getElementById('sort');
const catTabs = document.getElementById('cat-tabs');
const results = document.getElementById('res');

let category = 'All';
let query = '';

const isEvaluator = state.user && ['Recruiter', 'Faculty', 'Organization'].includes(state.user.role);

if (isEvaluator) {
  sortSelect.value = 'm';
  lead.textContent = `${state.user.role} view: Match scores reflect your target skills. Click “View Resume” on any student to inspect or download their PDF.`;
}

function getAllStudents() {
  const list = [...PEOPLE];
  if (state.user && state.user.role === 'Student') {
    list.unshift({
      id: 'me',
      role: 'Student',
      name: state.user.name || 'You',
      head: state.user.head || '',
      bio: state.user.bio || '',
      college: state.user.org || '',
      cat: 'Web',
      email: state.user.email || '',
      phone: state.user.phone || '',
      age: state.user.age || '',
      city: state.user.city || '',
      country: state.user.country || '',
      website: state.user.website || '',
      photo: state.user.photo || '',
      skills: (state.user.skills || []).map(normalizeSkill),
      projects: state.user.projects || [],
      exp: state.user.exp || [],
      edu: state.user.edu || [],
      courses: state.user.courses || [],
      langs: state.user.langs || [],
      tl: state.user.tl || [],
      isYou: true
    });
  }
  return list;
}

function personMatch(person) {
  const looking = (state.user && state.user.looking) || [];
  if (!looking.length) return null;
  const names = (person.skills || []).map(s => s[0].toLowerCase());
  const hits = looking.filter(t => names.includes(t.toLowerCase())).length;
  return hits ? Math.min(99, 50 + hits * 25) : null;
}

catTabs.innerHTML = ['All', 'Design', 'Web', 'AI', 'Mobile']
  .map(c => `<button type="button" class="btn ${c === category ? 'on' : ''}" data-c="${c}">${c}</button>`)
  .join('');

function draw() {
  const allStudents = getAllStudents();
  const list = allStudents.filter(p => {
    const okCat = category === 'All' || p.cat === category || p.isYou;
    const text = `${p.name} ${p.college} ${p.head} ${(p.skills || []).map(s => s[0]).join(' ')}`.toLowerCase();
    return okCat && text.includes(query.toLowerCase());
  });

  if (sortSelect.value === 'm') {
    list.sort((a, b) => (personMatch(b) || 0) - (personMatch(a) || 0));
  } else {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (!list.length) {
    results.innerHTML = '<div class="col-12"><div class="empty-box p-5 text-center">No student matches yet. Try searching “Python”, “Figma”, or clear the filter.</div></div>';
    return;
  }

  results.innerHTML = list
    .map(p => {
      const m = personMatch(p);
      const saved = Boolean(state.sv[p.id]);
      return `
        <div class="col">
          <div class="pc p-4 w-100 h-100 d-flex flex-column position-relative" data-id="${p.id}" style="${sty(p)}">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <div class="mono">${ini(p.name)}</div>
              <div class="text-end">
                ${p.isYou ? '<span class="badge rounded-pill badge-accent">You</span>' : ''}
                ${m ? `<span class="match fw-semibold d-block">${m}% match</span>` : ''}
              </div>
            </div>
            <h3 class="fs-4 mb-1">${esc(p.name)}</h3>
            <small class="d-block mb-2">${esc(p.college)}</small>
            <p class="small mb-0">${esc(p.head)}</p>
            ${tags((p.skills || []).slice(0, 3).map(s => s[0]))}
            <div class="pc-actions d-flex flex-wrap gap-2 pt-3 mt-auto">
              <button type="button" class="btn pill sm" data-resume="${p.id}">View Resume</button>
              <a href="profile.html?id=${p.id}" class="btn pill ghost sm">Portfolio</a>
              ${!p.isYou ? `
                <button type="button" class="btn btn-sm rounded-pill px-3 ms-auto ${saved ? 'badge-accent' : 'btn-outline-secondary'}" data-shortlist="${p.id}">
                  ${saved ? 'Shortlisted ✓' : 'Shortlist'}
                </button>` : ''}
            </div>
          </div>
        </div>`;
    })
    .join('');

  results.querySelectorAll('.pc').forEach(card => {
    card.onclick = e => {
      if (e.target.closest('button, a')) return;
      location.href = `profile.html?id=${card.dataset.id}`;
    };
  });

  results.querySelectorAll('[data-resume]').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const student = allStudents.find(x => x.id === btn.dataset.resume);
      if (student) openStudentResumeModal(student, false);
    };
  });

  results.querySelectorAll('[data-shortlist]').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      if (!state.user) {
        showToast('Sign up to shortlist students');
        return;
      }
      const id = btn.dataset.shortlist;
      state.sv[id] = !state.sv[id];
      saveState();
      showToast(state.sv[id] ? 'Added to shortlist' : 'Removed from shortlist');
      draw();
    };
  });
}

queryInput.oninput = e => {
  query = e.target.value;
  draw();
};

sortSelect.onchange = draw;

catTabs.querySelectorAll('button').forEach(btn => {
  btn.onclick = () => {
    category = btn.dataset.c;
    catTabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
    draw();
  };
});

draw();
