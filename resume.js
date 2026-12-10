const LANG_STARS = {
  Native: 5,
  Fluent: 4,
  Conversational: 3,
  Basic: 2
};

function loadResumeImage(src) {
  return new Promise(resolve => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function renderResumeCanvas(person) {
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (e) {}
  }
  const photoImg = await loadResumeImage(person.photo);

  const PRIMARY = '#231f20';
  const ACCENT = '#b83b3b';
  const INK = '#1c191a';
  const MUTED = '#635b5d';
  const LINE = '#ddd5d7';
  const BAR_OFF = '#ebe5e6';
  const FONT = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  const skills = (person.skills || []).map(normalizeSkill);
  const eduList = (person.edu && person.edu.length)
    ? person.edu
    : (person.college ? [['Degree / Program', person.college, '', '']] : []);
  const expList = person.exp || [];
  const projList = person.projects || [];
  const courseList = (person.courses && person.courses.length)
    ? person.courses
    : (person.tl || []).map(t => [t[1], t[0]]);
  const langList = person.langs || [];

  const profileSummary = person.bio || person.head || 'Motivated student passionate about building impactful projects and continuous learning.';
  const ageText = person.age
    ? (/year/i.test(String(person.age)) ? String(person.age) : `Age: ${person.age} years`)
    : '';

  const contacts = [
    person.phone ? { type: 'phone', bg: PRIMARY, text: person.phone } : null,
    (person.website || person.email) ? { type: 'mail', bg: ACCENT, text: person.website || person.email } : null,
    ageText ? { type: 'age', bg: PRIMARY, text: ageText } : null,
    person.city ? { type: 'city', bg: ACCENT, text: person.city } : null,
    person.country ? { type: 'country', bg: PRIMARY, text: person.country } : null,
    (person.website && person.email) ? { type: 'at', bg: ACCENT, text: person.email } : null
  ].filter(Boolean);

  const W = 1240;
  const MIN_H = 1754;

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const raw = String(text || '').trim();
    if (!raw) return [];
    const paragraphs = raw.split(/\n+/);
    const lines = [];
    paragraphs.forEach(para => {
      const words = para.split(/\s+/);
      let line = '';
      words.forEach(word => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          if (line) lines.push(line);
          if (ctx.measureText(word).width > maxWidth) {
            let chunk = '';
            for (const ch of word) {
              if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
                lines.push(chunk);
                chunk = ch;
              } else {
                chunk += ch;
              }
            }
            line = chunk;
          } else {
            line = word;
          }
        }
      });
      if (line) lines.push(line);
    });
    return lines;
  }

  function drawVectorIcon(ctx, type, cx, cy, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1.8, size * 0.11);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const r = size * 0.45;

    if (type === 'phone') {
      ctx.beginPath();
      ctx.arc(cx - r * 0.15, cy + r * 0.15, r * 0.72, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
      roundRectPath(ctx, cx - r * 0.72, cy - r * 0.65, r * 0.45, r * 0.45, 2);
      ctx.fill();
      roundRectPath(ctx, cx + r * 0.25, cy + r * 0.22, r * 0.45, r * 0.45, 2);
      ctx.fill();
    } else if (type === 'mail') {
      roundRectPath(ctx, cx - r * 0.85, cy - r * 0.6, r * 1.7, r * 1.2, 2.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.8, cy - r * 0.45);
      ctx.lineTo(cx, cy + r * 0.12);
      ctx.lineTo(cx + r * 0.8, cy - r * 0.45);
      ctx.stroke();
    } else if (type === 'age') {
      roundRectPath(ctx, cx - r * 0.75, cy - r * 0.65, r * 1.5, r * 1.4, 2.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.75, cy - r * 0.2);
      ctx.lineTo(cx + r * 0.75, cy - r * 0.2);
      ctx.moveTo(cx - r * 0.35, cy - r * 0.85);
      ctx.lineTo(cx - r * 0.35, cy - r * 0.48);
      ctx.moveTo(cx + r * 0.35, cy - r * 0.85);
      ctx.lineTo(cx + r * 0.35, cy - r * 0.48);
      ctx.stroke();
    } else if (type === 'city') {
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.22, r * 0.55, Math.PI, 0);
      ctx.lineTo(cx, cy + r * 0.85);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.22, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'country') {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.38, r * 0.8, 0, 0, Math.PI * 2);
      ctx.moveTo(cx - r * 0.78, cy);
      ctx.lineTo(cx + r * 0.78, cy);
      ctx.stroke();
    } else if (type === 'at') {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.78, Math.PI * 0.22, Math.PI * 1.95);
      ctx.stroke();
    } else if (type === 'profile') {
      roundRectPath(ctx, cx - r * 0.85, cy - r * 0.65, r * 1.7, r * 1.3, 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - r * 0.3, cy - r * 0.12, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.6, cy + r * 0.42);
      ctx.arc(cx - r * 0.3, cy + r * 0.42, r * 0.3, Math.PI, 0);
      ctx.moveTo(cx + r * 0.15, cy - r * 0.2);
      ctx.lineTo(cx + r * 0.6, cy - r * 0.2);
      ctx.moveTo(cx + r * 0.15, cy + r * 0.18);
      ctx.lineTo(cx + r * 0.6, cy + r * 0.18);
      ctx.stroke();
    } else if (type === 'edu') {
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.58);
      ctx.lineTo(cx + r * 0.92, cy - r * 0.12);
      ctx.lineTo(cx, cy + r * 0.34);
      ctx.lineTo(cx - r * 0.92, cy - r * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.55, cy + r * 0.12);
      ctx.lineTo(cx - r * 0.55, cy + r * 0.52);
      ctx.quadraticCurveTo(cx, cy + r * 0.82, cx + r * 0.55, cy + r * 0.52);
      ctx.lineTo(cx + r * 0.55, cy + r * 0.12);
      ctx.stroke();
    } else if (type === 'skills') {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.35, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r * 0.52, cy + Math.sin(ang) * r * 0.52);
        ctx.lineTo(cx + Math.cos(ang) * r * 0.82, cy + Math.sin(ang) * r * 0.82);
        ctx.stroke();
      }
    } else if (type === 'work') {
      ctx.beginPath();
      ctx.arc(cx - r * 0.24, cy - r * 0.28, r * 0.28, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.36, cy - r * 0.2, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - r * 0.24, cy + r * 0.62, r * 0.52, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + r * 0.36, cy + r * 0.62, r * 0.38, Math.PI * 1.15, 0);
      ctx.stroke();
    } else if (type === 'projects') {
      roundRectPath(ctx, cx - r * 0.82, cy - r * 0.52, r * 1.64, r * 1.18, 2.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.32, cy - r * 0.08);
      ctx.lineTo(cx - r * 0.55, cy + r * 0.12);
      ctx.lineTo(cx - r * 0.32, cy + r * 0.32);
      ctx.moveTo(cx + r * 0.32, cy - r * 0.08);
      ctx.lineTo(cx + r * 0.55, cy + r * 0.12);
      ctx.lineTo(cx + r * 0.32, cy + r * 0.32);
      ctx.stroke();
    } else if (type === 'courses') {
      roundRectPath(ctx, cx - r * 0.65, cy - r * 0.8, r * 1.3, r * 1.6, 2.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.34, cy - r * 0.36);
      ctx.lineTo(cx + r * 0.34, cy - r * 0.36);
      ctx.moveTo(cx - r * 0.34, cy);
      ctx.lineTo(cx + r * 0.34, cy);
      ctx.moveTo(cx - r * 0.34, cy + r * 0.36);
      ctx.lineTo(cx + r * 0.12, cy + r * 0.36);
      ctx.stroke();
    } else if (type === 'lang') {
      ctx.font = `800 ${Math.round(size * 0.68)}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', cx - r * 0.25, cy - r * 0.12);
      ctx.font = `700 ${Math.round(size * 0.48)}px ${FONT}`;
      ctx.fillText('文', cx + r * 0.34, cy + r * 0.28);
    } else if (type === 'medal') {
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.15, r * 0.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.24, cy + r * 0.32);
      ctx.lineTo(cx - r * 0.34, cy + r * 0.85);
      ctx.lineTo(cx, cy + r * 0.64);
      ctx.lineTo(cx + r * 0.34, cy + r * 0.85);
      ctx.lineTo(cx + r * 0.24, cy + r * 0.32);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawStar(ctx, cx, cy, outerR, color) {
    ctx.save();
    ctx.beginPath();
    const innerR = outerR * 0.42;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(ang) * r;
      const y = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawPillBanner(ctx, x, y, label, bgColor, iconType) {
    ctx.save();
    ctx.font = `800 20px ${FONT}`;
    const textW = ctx.measureText(label.toUpperCase()).width;
    const h = 46;
    const w = Math.max(228, textW + 84);
    roundRectPath(ctx, x, y, w, h, h / 2);
    ctx.fillStyle = bgColor;
    ctx.fill();

    const icx = x + 23;
    const icy = y + 23;
    ctx.beginPath();
    ctx.arc(icx, icy, 17, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    drawVectorIcon(ctx, iconType, icx, icy, 20, bgColor);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label.toUpperCase(), x + 52, y + h / 2 + 1);
    ctx.restore();
    return { width: w, height: h };
  }

  function paintDocument(canvas, targetH) {
    canvas.width = W;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fcfafa';
    ctx.fillRect(0, 0, W, targetH);

    // Top diagonal header geometry
    ctx.beginPath();
    ctx.moveTo(0, 236);
    ctx.lineTo(590, 0);
    ctx.lineTo(656, 0);
    ctx.lineTo(0, 274);
    ctx.closePath();
    ctx.fillStyle = ACCENT;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(592, 0);
    ctx.lineTo(0, 238);
    ctx.closePath();
    ctx.fillStyle = PRIMARY;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(492, 174);
    ctx.lineTo(W, 288);
    ctx.lineTo(W, 246);
    ctx.lineTo(512, 150);
    ctx.closePath();
    ctx.fillStyle = ACCENT;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(535, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, 250);
    ctx.lineTo(506, 152);
    ctx.lineTo(352, 170);
    ctx.closePath();
    ctx.fillStyle = PRIMARY;
    ctx.fill();

    ctx.fillStyle = '#f4f0ec';
    ctx.font = `700 28px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('CV', 52, 36);

    let nameSize = 56;
    ctx.font = `800 ${nameSize}px ${FONT}`;
    while (ctx.measureText(person.name).width > 740 && nameSize > 30) {
      nameSize -= 2;
      ctx.font = `800 ${nameSize}px ${FONT}`;
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f4f0ec';
    ctx.fillText(person.name, 845, person.head ? 94 : 110);

    if (person.head) {
      let headSize = 20;
      ctx.font = `500 ${headSize}px ${FONT}`;
      while (ctx.measureText(person.head).width > 720 && headSize > 14) {
        headSize -= 1;
        ctx.font = `500 ${headSize}px ${FONT}`;
      }
      ctx.fillStyle = '#f2c4c4';
      ctx.fillText(person.head, 845, 144);
    }

    const pcx = 238;
    const pcy = 166;
    const outerR = 122;
    const innerR = 112;

    ctx.save();
    ctx.shadowColor = 'rgba(35, 31, 32, 0.25)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    ctx.beginPath();
    ctx.arc(pcx, pcy, outerR, 0, Math.PI * 2);
    ctx.fillStyle = '#fcfafa';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(pcx, pcy, innerR, 0, Math.PI * 2);
    ctx.clip();
    if (photoImg) {
      ctx.drawImage(photoImg, pcx - innerR, pcy - innerR, innerR * 2, innerR * 2);
    } else {
      ctx.fillStyle = PRIMARY;
      ctx.fillRect(pcx - innerR, pcy - innerR, innerR * 2, innerR * 2);
      ctx.fillStyle = '#f4f0ec';
      ctx.font = `800 72px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ini(person.name), pcx, pcy + 3);
    }
    ctx.restore();

    let contactBottomY = 310;
    if (contacts.length) {
      const startX = 402;
      const startY = 294;
      const cols = contacts.length <= 2 ? contacts.length : (contacts.length <= 4 ? 2 : 3);
      const colW = Math.floor((W - 60 - startX) / cols);
      const rowH = 48;

      contacts.forEach((item, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const ix = startX + col * colW;
        const iy = startY + row * rowH;

        ctx.beginPath();
        ctx.arc(ix + 18, iy, 18, 0, Math.PI * 2);
        ctx.fillStyle = item.bg;
        ctx.fill();
        drawVectorIcon(ctx, item.type, ix + 18, iy, 19, '#ffffff');

        ctx.font = `600 17.5px ${FONT}`;
        ctx.fillStyle = INK;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        let label = item.text;
        const maxTextW = colW - 50;
        while (ctx.measureText(label).width > maxTextW && label.length > 4) {
          label = `${label.slice(0, -4)}...`;
        }
        ctx.fillText(label, ix + 44, iy + 1);
        contactBottomY = Math.max(contactBottomY, iy + 26);
      });
    }

    let curY = Math.max(396, contactBottomY + 24);
    drawPillBanner(ctx, 64, curY, 'Profile', ACCENT, 'profile');
    curY += 62;

    ctx.font = `400 17.5px ${FONT}`;
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const bioLines = wrapLines(ctx, profileSummary, W - 184);
    bioLines.forEach(line => {
      ctx.fillText(line, 118, curY);
      curY += 27;
    });
    curY += 26;

    const leftX = 64;
    const leftW = 395;
    const rightX = 505;
    const rightW = 670;
    let leftY = curY;
    let rightY = curY;

    if (eduList.length) {
      drawPillBanner(ctx, leftX, leftY, 'Education', PRIMARY, 'edu');
      leftY += 68;

      const railX = leftX + 26;
      const dotPositions = [];

      eduList.forEach(e => {
        const dotY = leftY + 9;
        dotPositions.push(dotY);

        if (e[2]) {
          ctx.font = `600 17px ${FONT}`;
          ctx.fillStyle = '#7a7275';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(e[2], railX + 24, leftY);
          leftY += 25;
        }

        ctx.font = `700 18.5px ${FONT}`;
        ctx.fillStyle = INK;
        const degLines = wrapLines(ctx, e[0], leftW - 56);
        degLines.forEach(line => {
          ctx.fillText(line, railX + 24, leftY);
          leftY += 25;
        });

        const subText = [e[1], e[3]].filter(Boolean).join(' • ');
        if (subText) {
          ctx.font = `400 16.5px ${FONT}`;
          ctx.fillStyle = MUTED;
          const subLines = wrapLines(ctx, subText, leftW - 56);
          subLines.forEach(line => {
            ctx.fillText(line, railX + 24, leftY);
            leftY += 23;
          });
        }

        leftY += 22;
      });

      if (dotPositions.length > 1) {
        ctx.beginPath();
        ctx.moveTo(railX, dotPositions[0]);
        ctx.lineTo(railX, dotPositions[dotPositions.length - 1]);
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      dotPositions.forEach(dy => {
        ctx.beginPath();
        ctx.arc(railX, dy, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = ACCENT;
        ctx.fill();
      });

      leftY += 16;
    }

    if (skills.length) {
      drawPillBanner(ctx, leftX, leftY, 'Skills', PRIMARY, 'skills');
      leftY += 68;

      const skX = leftX + 44;
      skills.forEach(s => {
        const levelName = s[1];
        const filledBars = SKILL_LEVELS[levelName].bars;

        ctx.font = `600 18px ${FONT}`;
        ctx.fillStyle = INK;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(s[0], skX, leftY);

        ctx.font = `500 14.5px ${FONT}`;
        ctx.fillStyle = '#7a7275';
        ctx.textAlign = 'right';
        ctx.fillText(levelName, skX + 266, leftY + 2);

        leftY += 28;

        for (let b = 0; b < 5; b++) {
          roundRectPath(ctx, skX + b * 55, leftY, 46, 9, 4.5);
          ctx.fillStyle = b < filledBars ? PRIMARY : BAR_OFF;
          ctx.fill();
        }
        leftY += 30;
      });
    }

    if (expList.length) {
      drawPillBanner(ctx, rightX, rightY, 'Work Experience', ACCENT, 'work');
      rightY += 68;

      expList.forEach(x => {
        const titleX = rightX + 26;
        ctx.beginPath();
        ctx.arc(titleX, rightY + 10, 4, 0, Math.PI * 2);
        ctx.fillStyle = PRIMARY;
        ctx.fill();

        const heading = x[0] && x[1] && x[0] !== x[1] ? `${x[1]} — ${x[0]}` : (x[1] || x[0]);
        ctx.font = `700 19px ${FONT}`;
        ctx.fillStyle = INK;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const titleLines = wrapLines(ctx, heading, rightW - 44);
        titleLines.forEach(line => {
          ctx.fillText(line, titleX + 16, rightY);
          rightY += 26;
        });

        if (x[3]) {
          ctx.font = `400 16.5px ${FONT}`;
          ctx.fillStyle = MUTED;
          const descLines = wrapLines(ctx, x[3], rightW - 44);
          descLines.forEach(line => {
            ctx.fillText(line, titleX + 16, rightY);
            rightY += 24;
          });
        }

        if (x[2]) {
          ctx.font = `700 16px ${FONT}`;
          ctx.fillStyle = INK;
          ctx.textAlign = 'right';
          ctx.fillText(x[2], rightX + rightW, rightY + 2);
          rightY += 24;
        }

        rightY += 16;
      });

      rightY += 10;
    }

    if (projList.length) {
      drawPillBanner(ctx, rightX, rightY, 'Projects', PRIMARY, 'projects');
      rightY += 68;

      projList.forEach(j => {
        const titleX = rightX + 26;
        ctx.beginPath();
        ctx.arc(titleX, rightY + 10, 4, 0, Math.PI * 2);
        ctx.fillStyle = ACCENT;
        ctx.fill();

        const cleanLink = j[2] ? j[2].replace(/^https?:\/\//i, '') : '';
        let linkW = 0;
        if (cleanLink) {
          ctx.font = `600 14.5px ${FONT}`;
          ctx.fillStyle = ACCENT;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'top';
          let shownLink = cleanLink;
          while (ctx.measureText(shownLink).width > 260 && shownLink.length > 10) {
            shownLink = `${shownLink.slice(0, -4)}...`;
          }
          linkW = ctx.measureText(shownLink).width + 16;
          ctx.fillText(shownLink, rightX + rightW, rightY + 2);
        }

        ctx.font = `700 18.5px ${FONT}`;
        ctx.fillStyle = INK;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const pTitleLines = wrapLines(ctx, j[0], rightW - 44 - linkW);
        pTitleLines.forEach(line => {
          ctx.fillText(line, titleX + 16, rightY);
          rightY += 25;
        });

        if (j[1]) {
          ctx.font = `400 16.5px ${FONT}`;
          ctx.fillStyle = MUTED;
          const pDescLines = wrapLines(ctx, j[1], rightW - 44);
          pDescLines.forEach(line => {
            ctx.fillText(line, titleX + 16, rightY);
            rightY += 24;
          });
        }

        rightY += 16;
      });

      rightY += 10;
    }

    if (courseList.length) {
      drawPillBanner(ctx, rightX, rightY, 'Courses', ACCENT, 'courses');
      rightY += 86;

      const shownCourses = courseList.slice(0, 4);
      const badgeR = 68;
      const gap = (rightW - shownCourses.length * badgeR * 2) / (shownCourses.length + 1);

      shownCourses.forEach((c, idx) => {
        const bcx = rightX + gap + badgeR + idx * (badgeR * 2 + gap);
        const bcy = rightY + badgeR;

        ctx.beginPath();
        ctx.arc(bcx, bcy, badgeR, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = PRIMARY;
        ctx.stroke();

        const topY = bcy - badgeR;
        const medColor = idx % 2 === 0 ? PRIMARY : ACCENT;
        ctx.beginPath();
        ctx.arc(bcx, topY, 22, 0, Math.PI * 2);
        ctx.fillStyle = medColor;
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        drawVectorIcon(ctx, 'medal', bcx, topY, 21, '#ffffff');

        ctx.font = `700 14.5px ${FONT}`;
        ctx.fillStyle = INK;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const cLines = wrapLines(ctx, c[0], badgeR * 1.62).slice(0, 3);
        const blockH = cLines.length * 18 + (c[1] ? 16 : 0);
        let ty = bcy + 8 - blockH / 2 + 9;
        cLines.forEach(line => {
          ctx.fillText(line, bcx, ty);
          ty += 18;
        });

        if (c[1]) {
          ctx.font = `500 13px ${FONT}`;
          ctx.fillStyle = '#7a7275';
          ctx.fillText(c[1], bcx, ty + 2);
        }
      });

      rightY += badgeR * 2 + 34;
    }

    if (langList.length) {
      const pillInfo = drawPillBanner(ctx, rightX, rightY, 'Languages', PRIMARY, 'lang');
      const listStartX = rightX + pillInfo.width + 26;
      let langY = rightY + 6;

      langList.forEach(l => {
        const stars = LANG_STARS[l[1]] || 4;
        ctx.font = `700 18px ${FONT}`;
        ctx.fillStyle = INK;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const label = `${l[0]}:`;
        ctx.fillText(label, listStartX, langY + 12);

        const starStartX = listStartX + ctx.measureText(label).width + 14;
        for (let s = 0; s < 5; s++) {
          drawStar(ctx, starStartX + s * 24, langY + 11, 9.5, s < stars ? ACCENT : LINE);
        }
        langY += 32;
      });

      rightY = Math.max(rightY + pillInfo.height + 20, langY + 10);
    }

    const contentEnd = Math.max(leftY, rightY) + 46;
    const finalH = Math.max(MIN_H, contentEnd);

    ctx.fillStyle = PRIMARY;
    ctx.fillRect(0, finalH - 16, W, 16);

    return finalH;
  }

  const canvas = document.createElement('canvas');
  const neededH = paintDocument(canvas, MIN_H);
  if (neededH > MIN_H) {
    paintDocument(canvas, neededH);
  }
  return canvas;
}

function saveCanvasToPdf(canvas, person) {
  const fileName = `${person.name.trim().replace(/\s+/g, '_')}_Resume.pdf`;
  const imgData = canvas.toDataURL('image/png');

  if (window.jspdf && typeof window.jspdf.jsPDF === 'function') {
    const { jsPDF } = window.jspdf;
    const pdfW = 210;
    const pdfH = Number(((canvas.height / canvas.width) * pdfW).toFixed(2));
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [pdfW, pdfH]
    });
    doc.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH, undefined, 'FAST');
    doc.save(fileName);
    showToast('Resume PDF downloaded');
  } else {
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(`<!DOCTYPE html><html><head><title>${esc(fileName)}</title><style>@page{margin:0;}body{margin:0;display:flex;justify-content:center;background:#fff;}img{width:100%;max-width:794px;height:auto;}</style></head><body><img src="${imgData}"><script>window.onload=function(){window.print();}<\/script></body></html>`);
      win.document.close();
    }
  }
}

async function openStudentResumeModal(person, autoDownload = false) {
  const modalEl = document.getElementById('resumeModal');
  if (!modalEl || !person) return;
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  const titleEl = document.getElementById('resumeModalTitle');
  if (titleEl) titleEl.textContent = `${person.name} — Infographic Resume`;

  showToast(`Loading ${person.name}'s resume...`);
  const canvas = await renderResumeCanvas(person);
  const host = document.getElementById('resumeHost');
  host.innerHTML = '';
  host.appendChild(canvas);

  document.getElementById('savePdfNow').onclick = () => {
    saveCanvasToPdf(canvas, person);
  };

  document.getElementById('printPdfNow').onclick = () => {
    const imgData = canvas.toDataURL('image/png');
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(`<!DOCTYPE html><html><head><title>${esc(person.name)} - Resume</title><style>@page{margin:0;}body{margin:0;display:flex;justify-content:center;background:#fff;}img{width:100%;max-width:794px;height:auto;}</style></head><body><img src="${imgData}"><script>window.onload=function(){window.print();}<\/script></body></html>`);
      win.document.close();
    }
  };

  modal.show();
  if (autoDownload) {
    saveCanvasToPdf(canvas, person);
  }
}
