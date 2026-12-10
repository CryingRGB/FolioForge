initShell('jobs');

const lead = document.getElementById('jobs-lead');
const tabs = document.getElementById('job-tabs');
const listEl = document.getElementById('ops-list');
const postCtaWrap = document.getElementById('post-cta-wrap');

let filter = 'All';

const canPost = state.user && ['Recruiter', 'Faculty', 'Organization'].includes(state.user.role);

if (state.user) {
  if (state.user.role === 'Student') {
    lead.textContent = 'Match scores compare each listing with your skills. Click any listing or “Official Site ↗” to open its real portal.';
  } else {
    lead.textContent = `${state.user.role} portal: Browse live opportunities or publish your own opening with a direct application link.`;
    postCtaWrap.innerHTML = `<button type="button" class="btn pill sm" id="togglePostOpp">+ Post Opportunity</button>`;
    const collapseEl = document.getElementById('postOppCollapse');
    const bsCollapse = new bootstrap.Collapse(collapseEl, { toggle: false });
    document.getElementById('togglePostOpp').onclick = () => {
      document.getElementById('opOrg').value = state.user.org || '';
      bsCollapse.toggle();
    };
    document.getElementById('publishOppBtn').onclick = () => {
      const title = document.getElementById('opTitle').value.trim();
      const org = document.getElementById('opOrg').value.trim() || state.user.org || 'Partner Organization';
      const url = normalizeUrl(document.getElementById('opUrl').value);
      const deadline = document.getElementById('opDeadline').value.trim() || 'Open';
      const type = document.getElementById('opType').value;
      const opTags = document.getElementById('opTags').value.split(',').map(x => x.trim()).filter(Boolean);

      if (!title) return showToast('Enter an opportunity title');
      if (!url) return showToast('Enter the official website URL');

      state.customOpps.unshift({
        type,
        title,
        org,
        deadline,
        tags: opTags.length ? opTags : ['General'],
        url,
        postedBy: state.user.name
      });
      saveState();
      addNote(`Published opportunity: ${title}`);
      showToast('Opportunity published');
      document.getElementById('opTitle').value = '';
      document.getElementById('opUrl').value = '';
      document.getElementById('opTags').value = '';
      bsCollapse.hide();
      draw();
    };
  }
}

function jobMatch(oppTags) {
  if (!state.user) return null;
  const wanted = [...(state.user.skills || []).map(s => s[0]), ...(state.user.looking || [])].map(s => s.toLowerCase());
  if (!wanted.length) return null;
  const hits = oppTags.filter(t => wanted.includes(t.toLowerCase())).length;
  return Math.min(98, 35 + Math.round((hits / oppTags.length) * 63));
}

tabs.innerHTML = ['All', 'Competition', 'Job', 'Internship', 'Hackathon', 'Fellowship']
  .map(t => `<button type="button" class="btn ${t === filter ? 'on' : ''}" data-f="${t}">${t}</button>`)
  .join('');

function draw() {
  const allOpps = getAllOpps();
  const items = allOpps.filter(o => filter === 'All' || o.type === filter);

  listEl.innerHTML = items
    .map(o => {
      const key = `${o.title}|${o.org}`;
      const m = jobMatch(o.tags);
      const applied = state.applied.includes(key);
      const safeUrl = normalizeUrl(o.url);
      let domain = '';
      try { domain = new URL(safeUrl).hostname.replace(/^www\./, ''); } catch (e) { domain = safeUrl; }

      return `
        <div class="op-row py-4 row g-3 align-items-center">
          <div class="col">
            <h3 class="fs-4 mb-1">
              <a href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer" class="op-title-link">
                ${esc(o.title)} <span class="fs-6" style="color:var(--blue)">↗</span>
              </a>
            </h3>
            <small>${esc(o.type)} • ${esc(o.org)} • Closes ${esc(o.deadline)} • <a href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer" class="text-decoration-underline">${esc(domain)}</a></small>
            ${tags(o.tags)}
          </div>
          ${m ? `<div class="col-auto op-match fw-semibold">${m}% match</div>` : ''}
          <div class="col-auto d-flex flex-wrap gap-2">
            <a href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn pill ghost sm">Official Site ↗</a>
            ${(!state.user || state.user.role === 'Student') ? `
              <button type="button" class="btn pill sm ${applied ? 'ghost' : ''}" data-key="${esc(key)}" data-title="${esc(o.title)}" data-url="${esc(safeUrl)}">
                ${applied ? 'Applied ✓' : 'Apply'}
              </button>` : ''}
          </div>
        </div>`;
    })
    .join('');

  listEl.querySelectorAll('[data-key]').forEach(btn => {
    btn.onclick = () => {
      if (!state.user) {
        showToast('Sign up as a student to track applications');
        location.href = 'signup.html';
        return;
      }
      const key = btn.dataset.key;
      if (state.applied.includes(key)) {
        state.applied = state.applied.filter(x => x !== key);
        saveState();
        draw();
      } else {
        state.applied.push(key);
        addNote(`Applied to ${btn.dataset.title}`);
        saveState();
        draw();
        showToast('Tracked application — opening official website');
        window.open(btn.dataset.url, '_blank', 'noopener,noreferrer');
      }
    };
  });
}

tabs.querySelectorAll('button').forEach(btn => {
  btn.onclick = () => {
    filter = btn.dataset.f;
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
    draw();
  };
});

draw();
