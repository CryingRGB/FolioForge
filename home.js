initShell('home');

const story = document.getElementById('story');
const sheet = document.getElementById('sheet');
const stick = document.getElementById('stick');
const hint = document.getElementById('hint');
const caps = [...document.querySelectorAll('.caps > *')];

function updateStory() {
  const rect = story.getBoundingClientRect();
  const max = story.offsetHeight - window.innerHeight;
  const p = Math.max(0, Math.min(1, -rect.top / max));
  const flip = Math.max(0, Math.min(1, (p - 0.22) / 0.28));
  const k = Math.max(0, Math.min(1, (p - 0.5) / 0.3));

  sheet.style.setProperty('--r', flip);
  sheet.style.setProperty('--s', 0.92 + 0.1 * Math.min(1, p * 1.6));
  sheet.style.setProperty('--tx', flip * (1 - flip) * -16 + (p > 0.8 ? (p - 0.8) * -20 : 0));
  sheet.style.setProperty('--k', k);
  stick.style.setProperty('--g', Math.min(1, p * 2));
  hint.style.opacity = p > 0.05 ? 0 : 1;

  const active = p < 0.22 ? 0 : p < 0.62 ? 1 : 2;
  caps.forEach((cap, i) => cap.classList.toggle('on', i === active));
}

window.addEventListener('scroll', updateStory, { passive: true });
updateStory();

let activeRole = 'Student';
const tabs = document.getElementById('tabs');
const roleBox = document.getElementById('rb');

tabs.innerHTML = Object.keys(ROLES)
  .map(r => `<button type="button" class="btn ${r === activeRole ? 'on' : ''}" data-role="${r}">${r}</button>`)
  .join('');

function drawRole() {
  const info = ROLES[activeRole];
  roleBox.innerHTML = `
    <div class="rolebox p-4 p-md-5">
      <div class="row g-4 align-items-center">
        <div class="col-md-6">
          <h3 class="fs-2 mb-3">${esc(info[0])}</h3>
          <p class="lead-mut fs-6 mb-4">${esc(info[1])}</p>
          <a class="btn pill" href="signup.html">Join as ${esc(activeRole.toLowerCase())}</a>
        </div>
        <div class="col-md-6">
          <ul class="list-unstyled d-grid gap-2 mb-0">
            ${info[2].map(item => `<li class="p-3 rounded-3 fw-medium">${esc(item)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>`;

  roleBox.querySelector('a').onclick = () => {
    state.role = activeRole;
    saveState();
  };
}

tabs.querySelectorAll('button').forEach(btn => {
  btn.onclick = () => {
    activeRole = btn.dataset.role;
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
    drawRole();
  };
});

drawRole();

const stats = document.querySelector('.stats');
const io = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    io.disconnect();
    document.querySelectorAll('[data-n]').forEach(el => {
      const target = +el.dataset.n;
      let cur = 0;
      const timer = setInterval(() => {
        cur += Math.ceil(target / 40);
        if (cur >= target) {
          cur = target;
          clearInterval(timer);
        }
        el.textContent = cur.toLocaleString();
      }, 28);
    });
  }
});
if (stats) io.observe(stats);
