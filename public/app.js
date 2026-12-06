// Earheart homepage: the demo cycle, the cleanup-style picker, live release data, and the thread.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const root = $('#top');
// Motion is on by default. The page's own "Pause motion" button is the way to stop it.
let motionOff = false;
// Replays the eased entrance on an element whose text just changed.
const swap = (el) => { if (!el || motionOff) return; el.classList.remove('is-swap'); void el.offsetWidth; el.classList.add('is-swap'); };

/* ---------- Decorative streams ---------- */

const RAW = ['uuumm', 'so', 'could', 'you', 'like', 'draft', 'a', 'reply', 'to', 'Dana', 'uh', 'Friday', 'works', 'for', 'me'];
const FILLER = new Set(['uuumm', 'like', 'uh', 'so']);
const flow = $('#flow');
if (flow) {
  flow.innerHTML = RAW.concat(RAW).map((w, i) =>
    `<span class="w${FILLER.has(w) ? ' w--f' : ''}" style="animation-delay:${(-(i % RAW.length) * 0.22).toFixed(2)}s">${w}</span>`).join('');
}

const BAR_H = [4, 6, 4, 10, 18, 30, 36, 24, 32, 20, 12, 6, 16, 28, 34, 22, 10, 4, 8, 20, 30, 16, 6, 4, 12, 26, 18, 8, 14, 6];
const bars = $('#bars');
if (bars) {
  bars.innerHTML = BAR_H.map((h, i) => `<span class="bar" style="height:${h}px;animation-delay:${(-(i * 0.09)).toFixed(2)}s"></span>`).join('');
}

const track = $('#track');
if (track) {
  const copy = track.firstElementChild.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  track.appendChild(copy);
  track.classList.add('is-loop');
}

/* ---------- Demo: listening, transcribing, pasted ---------- */

const demo = $('#demo');
const STEPS = [
  { label: 'Listening...', time: '0:18', wait: 4200 },
  { label: 'Transcribing...', time: '0:28', wait: 2000 },
  { label: 'Pasted', time: '0:03', wait: 4200 },
];
let step = 0;
let stepTimer = 0;

function showStep(n) {
  step = n % STEPS.length;
  if (!demo) return;
  demo.dataset.step = String(step);
  const label = $('#rec-label'), time = $('#rec-time');
  if (label.textContent !== STEPS[step].label) { label.textContent = STEPS[step].label; swap(label); }
  time.textContent = STEPS[step].time;
}

function runDemo() {
  clearTimeout(stepTimer);
  if (motionOff || !demo) return;
  stepTimer = setTimeout(() => { showStep(step + 1); runDemo(); }, STEPS[step].wait);
}

const motionBtn = $('#motion-btn');
function setMotion(off) {
  motionOff = off;
  root.dataset.motion = off ? 'off' : 'on';
  if (motionBtn) {
    motionBtn.textContent = off ? 'Play motion' : 'Pause motion';
  }
  // Paused, the app strip becomes a plain scroller, so it has to be reachable by keyboard.
  if (track) {
    if (off) { track.tabIndex = 0; track.setAttribute('role', 'group'); track.setAttribute('aria-label', 'Apps Earheart works with'); }
    else { track.removeAttribute('tabindex'); track.removeAttribute('role'); track.removeAttribute('aria-label'); }
  }
  if (off) { clearTimeout(stepTimer); showStep(2); } else { showStep(0); runDemo(); }
}
motionBtn?.addEventListener('click', () => setMotion(!motionOff));

// "Try live" replays the take from the top; with motion paused it steps through by hand.
$('#try-btn')?.addEventListener('click', () => {
  if (motionOff) showStep(step + 1);
  else { showStep(0); runDemo(); }
});

setMotion(motionOff);

/* ---------- Cleanup style ---------- */

const TONES = [
  'Hey, um, can you tell Marco the build is late, like two days, and, uh, sorry about that.',
  'Hey, can you tell Marco the build is late, like two days, and sorry about that.',
  'Please tell Marco the build will be about two days late, and that I am sorry for the delay.',
];
const toneText = $('#tone-text');
$$('.tone-btn').forEach((btn) => btn.addEventListener('click', () => {
  $$('.tone-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  toneText.textContent = TONES[Number(btn.dataset.tone)];
  swap(toneText.parentElement);
}));

/* ---------- Releases: the page ships with real values, then refreshes them from GitHub ---------- */

const API = 'https://api.github.com/repos/earheart-hq/earheart/releases';
const fmtDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

async function cached(key, url) {
  try {
    const hit = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (hit) return hit;
  } catch { /* storage unavailable */ }
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const data = await res.json();
  try { sessionStorage.setItem(key, JSON.stringify(data)); } catch { /* storage unavailable */ }
  return data;
}

// "v1.10.0" ranks above "v1.9.2": compare the three numbers in turn.
const semver = (tag) => (/^v?(\d+)\.(\d+)\.(\d+)$/.exec(tag) || []).slice(1).map(Number);
const bySemverDesc = (a, b) => {
  const x = semver(a.tag_name), y = semver(b.tag_name);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i];
  return 0;
};

async function refreshReleases() {
  // The highest version wins, not GitHub's "Latest" flag: that flag follows publish order, so a
  // patch to an older line published after a newer release would otherwise take over the page.
  const list = await cached('eh-list', `${API}?per_page=30`);
  const all = (Array.isArray(list) ? list : [])
    .filter((r) => !r.draft && !r.prerelease && semver(r.tag_name).length === 3)
    .sort(bySemverDesc);
  // Labels and links change together, so a version never sits over another version's file. A release
  // whose installers are still uploading is skipped in favour of the newest complete one.
  const pick = { mac: /^Earheart-[\d.]+-arm64\.dmg$/, win: /^Earheart-Setup-[\d.]+\.exe$/, linux: /^Earheart-[\d.]+\.AppImage$/ };
  const installers = (rel) => {
    const assets = (rel.assets || []).map((a) => ({ name: a.name, url: a.browser_download_url }));
    const found = Object.entries(pick).map(([os, re]) => [os, assets.find((a) => re.test(a.name) && a.url.startsWith('https://github.com/earheart-hq/earheart/'))]);
    return found.every(([, hit]) => hit) ? found : null;
  };
  const at = all.findIndex((r) => installers(r));
  if (at < 0) return;
  // An incomplete newest release should not stick for the whole session: fetch again on the next load.
  if (at > 0) try { sessionStorage.removeItem('eh-list'); } catch { /* storage unavailable */ }
  const latest = all[at];
  const found = installers(latest);

  // The list starts at the release the buttons serve, so its "Latest" badge matches them.
  const rows = $$('#vers .ver');
  const shown = all.slice(at, at + rows.length);
  if (shown.length !== rows.length) return;

  found.forEach(([os, hit]) => { const link = $(`[data-dl="${os}"]`); if (link) link.href = hit.url; });
  $$('[data-version]').forEach((el) => { el.textContent = `Version ${latest.tag_name}`; });
  rows.forEach((row, i) => {
    const rel = shown[i];
    row.href = `https://github.com/earheart-hq/earheart/releases/tag/${encodeURIComponent(rel.tag_name)}`;
    $('.ver-tag', row).textContent = rel.tag_name;
    $('.ver-date', row).textContent = fmtDate(rel.published_at);
    $('.badge', row).hidden = i !== 0;
    row.toggleAttribute('data-latest', i === 0);
  });
  thread.build();
}

async function refreshStars() {
  const repo = await cached('eh-repo', 'https://api.github.com/repos/earheart-hq/earheart');
  const n = repo?.stargazers_count;
  if (!Number.isFinite(n)) return;
  const text = n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);
  $$('[data-stars]').forEach((el) => { el.textContent = text; });
}

/* ---------- The thread ----------
   One line drawn from anchors measured in the live layout ([data-a]), revealed by scroll.
   It only exists from 900px up; below that the page stands without it. */

const thread = (() => {
  const svg = $('#thr-svg'), path = $('#thr'), shadow = $('#thrs'), nodesG = $('#thr-nodes');
  const tip = $('#tip'), tipGlow = $('#tipg');
  const INK = '#131313', ACCENT = '#E5364E', PI = Math.PI, STEP = 10;
  let key = '', table = null, total = 0, introEff = 0, cur = null, shown = -1, on = false, gutterX = 24;

  const wide = window.matchMedia('(min-width: 900px)');
  const html = document.documentElement;
  function clear() {
    delete html.dataset.thread;
    if (!key) return;
    key = ''; table = null; on = false;
    path.setAttribute('d', ''); shadow.setAttribute('d', ''); nodesG.replaceChildren();
    hideTip();
  }
  function hideTip() { for (const c of [tip, tipGlow]) { c.setAttribute('cx', -40); c.setAttribute('cy', -40); } }

  function build() {
    try {
      if (!wide.matches) { clear(); return; }
      // Anchors sit differently once the thread's layout is on, so switch it on before measuring.
      html.dataset.thread = 'on';
      const R = root.getBoundingClientRect();
      const W = Math.round(R.width), H = Math.round(R.height);
      const q = (name) => {
        const e = root.querySelector(`[data-a="${name}"]`);
        if (!e) throw new Error('missing anchor ' + name);
        const b = e.getBoundingClientRect();
        const l = b.left - R.left, t = b.top - R.top;
        return { l, t, r: l + b.width, b: t + b.height, w: b.width, h: b.height, cx: l + b.width / 2, cy: t + b.height / 2 };
      };
      const subs = []; let seg = null; const nodes = [];
      const move = (x, y) => { seg = [[x, y, 0]]; subs.push(seg); };
      const to = (x, y) => seg.push([x, y, 0]);
      const corner = (x, y, rad) => seg.push([x, y, rad]);
      const last = () => seg[seg.length - 1];
      const arc = (cx, cy, rad, a0, a1) => {
        const n = Math.max(8, Math.ceil(Math.abs(a1 - a0) * rad / 5));
        for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; to(cx + rad * Math.cos(a), cy + rad * Math.sin(a)); }
      };
      const bez = (p3, d0, d3, tension) => {
        const p0 = last();
        const dist = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]) * (tension || 0.42);
        const n0 = Math.hypot(d0[0], d0[1]) || 1, n3 = Math.hypot(d3[0], d3[1]) || 1;
        const p1 = [p0[0] + d0[0] / n0 * dist, p0[1] + d0[1] / n0 * dist];
        const p2 = [p3[0] - d3[0] / n3 * dist, p3[1] - d3[1] / n3 * dist];
        for (let i = 1; i <= 28; i++) {
          const t = i / 28, u = 1 - t;
          to(u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
             u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]);
        }
      };
      const gutter = (parseFloat(getComputedStyle(root).getPropertyValue('--pad')) || 48) / 2;
      const GL = gutter, GR = W - gutter, CR = 28;
      gutterX = gutter;

      // 1. Hero: a tangle over "messy", a wave that calms beside "it lands", a flat line under "clean"
      const hero = q('s-hero'), messy = q('messy'), lands = q('lands'), clean = q('clean');
      const sx = W - 64, sy = hero.t + 18;
      nodes.push({ x: sx, y: sy, r: 6, f: ACCENT });
      move(sx, sy);
      const tl = messy.l - messy.w * 0.12, tr = W - 96;
      const tcx = (tl + tr) / 2, tcy = messy.cy + messy.h * 0.06, rx = (tr - tl) / 2 * 0.86, ry = messy.h * 0.6;
      const tang = (t) => [tcx + rx * Math.sin(1.15 * t + 3.6) + rx * 0.16 * Math.sin(3.3 * t), tcy + ry * Math.sin(2.05 * t + 0.4) + ry * 0.3 * Math.cos(4.1 * t)];
      const T1 = PI * 2 * 2.6;
      const tan = (t) => { const a = tang(t - 0.01), b = tang(t + 0.01); return [b[0] - a[0], b[1] - a[1]]; };
      bez(tang(0), [-1, 0.5], tan(0));
      for (let i = 1; i <= 170; i++) { const p = tang(T1 * i / 170); to(p[0], p[1]); }
      const xe = W - 190;
      const wsx = Math.min(lands.r + 70, xe - 260);
      bez([wsx, lands.cy], tan(T1), [1, 0]);
      for (let x = wsx + 4; x <= xe; x += 4) {
        const u = (x - wsx) / (xe - wsx);
        const amp = lands.h * 0.62 * Math.pow(1 - u, 1.5) * Math.min(1, u * 8);
        to(x, lands.cy + amp * Math.sin((x - wsx) * 0.072));
      }
      const yU = clean.b + 22;
      const ur = (yU - lands.cy) / 2;
      arc(xe, lands.cy + ur, ur, -PI / 2, PI / 2);
      corner(GL, yU, CR);

      // 2. Product: the spoken wave runs into the recorder, a straight line comes out
      const stream = q('stream'), pill = q('pill'), panel = q('panel');
      corner(GL, pill.cy, CR);
      const jx0 = stream.l + 70, jx1 = pill.l - 10;
      to(jx0 - 14, pill.cy);
      for (let x = jx0; x <= jx1; x += 3) {
        const env = Math.min(1, (x - jx0) / 70) * (0.5 + 0.5 * Math.min(1, (jx1 - x) / 60));
        to(x, pill.cy + 30 * env * (0.5 * Math.sin(x * 0.11) + 0.3 * Math.sin(x * 0.047 + 1) + 0.38 * Math.sin(x * 0.23 + 2)));
      }
      to(jx1, pill.cy);
      to(pill.cx, pill.cy); to(pill.cx, panel.t);
      nodes.push({ x: pill.cx, y: panel.t, r: 7, f: ACCENT });
      const px = panel.l + 64, py = panel.b + 56;
      to(pill.cx, panel.cy); to(px, panel.cy);
      corner(px, py, CR); corner(GL, py, CR);

      // 3. Try live: the line detours around the button
      const btn = q('trybtn');
      const pad = 16, bc = btn.r - btn.h / 2, br = btn.h / 2 + pad;
      corner(GL, btn.t - pad, 20); to(bc, btn.t - pad);
      arc(bc, btn.cy, br, -PI / 2, PI / 2);
      corner(GL, btn.b + pad, 20);

      // 4. Features: the line performs each feature as it passes
      const g = [0, 1, 2, 3, 4, 5].map((i) => q('g' + i));
      const k = Math.min(1, g[0].w / 262);
      $('#cards').style.setProperty('--gk', k.toFixed(3));
      const hash = (i) => { const v = Math.sin(i * 127.1 + 3.3) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
      const glyph = (i, box, dir) => {
        const y = box.cy, c = box.l + 130 * k, pts = [];
        const P = (dx, dy) => pts.push([c + dx * k, y + dy * k]);
        P(-130, 0);
        if (i === 0) { // typing is a tight coil going nowhere; speaking stretches into an arrow
          for (let n = 0; n <= 100; n++) { const a = n / 100 * 2 * PI * 3.2; P(-116 + n * 0.88 + 12 * Math.sin(a), -12 * Math.cos(a)); }
          P(4, 0); P(116, 0);
          P(100, -10); P(116, 0); P(100, 10); P(116, 0);
        }
        if (i === 1) { // the room's noise on the left, the clean voice it keeps on the right
          for (let x = -122; x <= -16; x += 4) P(x, 30 * hash(x) * Math.min(1, (x + 126) / 14) * Math.min(1, (-x - 12) / 14));
          P(-8, 0);
          for (let x = 8; x <= 118; x += 3) P(x, 17 * Math.sin((x - 8) * 0.14) * Math.min(1, (118 - x) / 12));
        }
        if (i === 2) { // a globe: circle, equator, meridian
          P(-46, 0);
          for (let n = 0; n <= 64; n++) { const a = PI + 2 * PI * n / 64; P(46 * Math.cos(a), 46 * Math.sin(a)); }
          P(46, 0); P(20, 0);
          for (let n = 0; n <= 56; n++) { const a = 2 * PI * n / 56; P(20 * Math.cos(a), -46 * Math.sin(a)); }
          P(46, 0);
        }
        if (i === 3) { // one clean stroke: a check
          P(-84, 0); P(-62, -16);
          P(-22, 38); P(46, -48);
          for (let n = 1; n <= 12; n++) { const t = n / 12, u = 1 - t; P(u * u * 46 + 2 * u * t * 64 + t * t * 130, u * u * -48); }
        }
        if (i === 4) { // an open dictionary: covers, pages, spine
          P(-104, 0); P(-84, 34); P(-84, -16);
          for (let n = 1; n <= 10; n++) { const t = n / 10, u = 1 - t; P(u * u * -84 + 2 * u * t * -42, u * u * -16 + 2 * u * t * -42 + t * t * -16); }
          P(0, 34); P(-84, 34); P(0, 34); P(0, -16);
          for (let n = 1; n <= 10; n++) { const t = n / 10, u = 1 - t; P(2 * u * t * 42 + t * t * 84, u * u * -16 + 2 * u * t * -42 + t * t * -16); }
          P(84, 34); P(0, 34); P(84, 34); P(104, 0);
        }
        if (i === 5) { // a selection box around the spoken command, then the rewrite sparks
          const s5 = q('sel');
          const A = (x, yy) => pts.push([x, yy]);
          const x0 = s5.l - 10, x1 = s5.r + 10, y0 = s5.t - 8, y1 = s5.b + 8;
          A(x0, y); A(x0, y0); A(x1, y0); A(x1, y1); A(x0, y1); A(x0, y0); A(x1, y0);
          const scx = Math.max(x1 + 20, Math.min(x1 + 44, c + 104 * k)), scy = y - 30;
          const star = [[-17, 0], [-6, -6], [0, -17], [6, -6], [17, 0], [6, 6], [0, 17], [-6, 6], [-17, 0], [-6, 6], [0, 17], [6, 6], [17, 0]];
          star.forEach(([dx, dy]) => A(scx + dx, scy + dy));
          P(Math.max(130, (scx + 22 - c) / k), 0);
        } else {
          P(130, 0);
        }
        if (dir < 0) pts.reverse();
        pts.forEach((p) => to(p[0], p[1]));
      };
      if (Math.abs(g[0].cy - g[2].cy) < 2 && Math.abs(g[3].cy - g[5].cy) < 2 && g[3].cy > g[0].cy + 40) {
        corner(GL, g[0].cy, CR);
        glyph(0, g[0], 1); glyph(1, g[1], 1); glyph(2, g[2], 1);
        corner(GR, g[0].cy, CR); corner(GR, g[3].cy, CR);
        glyph(5, g[5], -1); glyph(4, g[4], -1); glyph(3, g[3], -1);
        corner(GL, g[3].cy, CR);
      }

      // 5. Cleanup style: the line frames what you said
      const demoBox = q('demo');
      const m = 22;
      corner(GL, demoBox.t - m, CR); corner(demoBox.r + m, demoBox.t - m, CR); corner(demoBox.r + m, demoBox.b + m, CR); corner(demoBox.l - m, demoBox.b + m, CR);
      const spine = demoBox.l - m;

      // 6. Swap model: the line is the cable through every model
      [0, 1, 2, 3].forEach((i) => { const row = q('m' + i); nodes.push({ x: spine, y: row.cy, r: 9, f: i === 0 ? ACCENT : INK }); });

      // 7. Private: the thread draws the computer nothing leaves
      const lap = q('laptop');
      const mw = Math.min(400, lap.w * 0.72), mh = mw * 0.8;
      const mx0 = lap.cx - mw / 2, mx1 = lap.cx + mw / 2, my0 = lap.t + 4, my1 = my0 + mh;
      const sm = (my0 + my1) / 2;
      const ix0 = mx0 + 26, ix1 = mx1 - 26, iy0 = my0 + 24, iy1 = my1 - 34;
      const lapEl = root.querySelector('[data-a="laptop"]');
      lapEl.style.setProperty('--mon-cy', ((iy0 + iy1) / 2 - lap.t).toFixed(1) + 'px');
      lapEl.style.setProperty('--mon-w', Math.max(120, ix1 - ix0 - 28).toFixed(0) + 'px');
      to(spine, sm);
      to(mx0, sm);
      corner(mx0, my0, 30); corner(mx1, my0, 30); corner(mx1, my1, 30); corner(mx0, my1, 30);
      to(mx0, sm);
      to(ix0, sm);
      corner(ix0, iy0, 16); corner(ix1, iy0, 16); corner(ix1, iy1, 16); corner(ix0, iy1, 16);
      to(ix0, sm);
      to(mx0, sm); to(spine, sm);

      // 8. FAQ: a question mark
      const faq = q('s-faq'), qm = q('qmark');
      const yC = faq.t + 52;
      corner(spine, yC, CR); corner(GL, yC, CR);
      const hr = 58, hx = qm.l + hr + 40, hy = qm.t + hr + 6;
      corner(GL, hy + 44, 22); corner(hx - hr, hy + 44, 22);
      to(hx - hr, hy);
      arc(hx, hy, hr, PI, 2 * PI);
      bez([hx, hy + hr * 1.9], [0, 1], [0, 1], 0.6);
      to(hx, qm.b - 36);
      nodes.push({ x: hx, y: qm.b - 10, r: 7, f: ACCENT });

      // 9. GitHub: the releases sit on the commit line
      const gh = q('s-gh'), r0 = q('c0');
      const gx = r0.l - 26;
      corner(hx, gh.t + 44, CR); corner(gx, gh.t + 44, CR);
      [0, 1, 2].forEach((i) => {
        const el = root.querySelector(`[data-a="c${i}"]`);
        nodes.push({ x: gx, y: q('c' + i).cy, r: 7, f: el.hasAttribute('data-latest') ? ACCENT : INK });
      });

      // 10. Contact: it ends in a heart
      const ct = q('s-contact'), heart = q('heart');
      const s = heart.w / 34, hcx = heart.cx, hcy = heart.t + 13.5 * s;
      const yK = ct.t + 56;
      corner(gx, yK, CR); corner(hcx, yK, CR);
      to(hcx, hcy - 5 * s);
      for (let i = 1; i <= 140; i++) {
        const t = i / 140 * 2 * PI;
        to(hcx + 16 * Math.pow(Math.sin(t), 3) * s, hcy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s);
      }
      to(hcx, hcy + 3 * s);
      nodes.push({ x: hcx, y: hcy + 3 * s, r: 9, f: ACCENT });

      // Round the corners and write the path
      let d = '';
      subs.forEach((sub) => {
        const out = [];
        for (let i = 0; i < sub.length; i++) {
          const c = sub[i];
          if (c[2] > 0 && i > 0 && i < sub.length - 1) {
            const a = sub[i - 1], b = sub[i + 1];
            const d1 = Math.hypot(a[0] - c[0], a[1] - c[1]), d2 = Math.hypot(b[0] - c[0], b[1] - c[1]);
            const kk = Math.min(c[2], d1 / 2, d2 / 2);
            if (kk < 1) { out.push([c[0], c[1]]); continue; }
            const p0 = [c[0] + (a[0] - c[0]) / d1 * kk, c[1] + (a[1] - c[1]) / d1 * kk];
            const p2 = [c[0] + (b[0] - c[0]) / d2 * kk, c[1] + (b[1] - c[1]) / d2 * kk];
            for (let j = 0; j <= 10; j++) { const t = j / 10, u = 1 - t; out.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]]); }
          } else out.push([c[0], c[1]]);
        }
        d += out.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
      });

      const nodeKey = nodes.map((n) => n.f).join('');
      const next = d + '|' + H + '|' + nodeKey;
      if (next === key) return;
      key = next;
      svg.setAttribute('width', W); svg.setAttribute('height', H);
      path.setAttribute('d', d); shadow.setAttribute('d', d);
      nodesG.innerHTML = nodes.map((n) => `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r}" fill="${n.f}"/>`).join('');
      measure();
    } catch (err) {
      console.error('thread: ' + (err && err.message));
      clear();
    }
  }

  // Map scroll position to drawn length. Flat stretches (loops, horizontal runs) get their own
  // band of scroll so they draw gradually instead of appearing at once.
  function measure() {
    total = path.getTotalLength();
    const n = Math.max(2, Math.ceil(total / STEP));
    const run = new Array(n + 1);
    let mx = -1e9, introAt = -1;
    for (let i = 0; i <= n; i++) {
      const p = path.getPointAtLength(Math.min(total, i * STEP));
      if (p.y > mx) mx = p.y;
      run[i] = mx;
      if (introAt < 0 && i > 20 && p.x <= gutterX + 2) introAt = i;
    }
    const eff = new Array(n + 1);
    let i0 = 0;
    while (i0 <= n) {
      let j = i0;
      while (j < n && run[j + 1] - run[i0] < 1) j++;
      const band = Math.min((j - i0) * STEP * 0.3, 280);
      for (let k = i0; k <= j; k++) eff[k] = run[i0] + (j > i0 ? band * (k - i0) / (j - i0) : 0);
      i0 = j + 1;
    }
    for (let i = 1; i <= n; i++) if (eff[i] < eff[i - 1]) eff[i] = eff[i - 1];
    introEff = introAt > 0 ? eff[Math.min(n, introAt + 6)] : 0;
    table = eff; shown = -1; on = true;
  }

  function tick() {
    requestAnimationFrame(tick);
    if (!on || !table) return;
    const r = svg.getBoundingClientRect();
    const vh = window.innerHeight;
    const scrub = !motionOff && r.height > vh * 1.3;
    let len = total;
    if (scrub) {
      const target = Math.max(vh * 0.72 - r.top, introEff || 0);
      if (table[0] > target) len = 0;
      else {
        let lo = 0, hi = table.length - 1;
        while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (table[mid] <= target) lo = mid; else hi = mid - 1; }
        len = Math.min(total, lo * STEP);
      }
      if (r.bottom <= vh + 8) len = total;
    }
    if (cur == null) cur = scrub ? 0 : len;
    // Ease toward the scroll target: the line trails the scroll and settles, never snaps.
    cur = scrub ? cur + Math.max(-140, Math.min(140, (len - cur) * 0.04)) : len;
    if (Math.abs(cur - shown) < 0.4) return;
    shown = cur;
    const dash = total + ' ' + total, off = String(Math.max(0, total - cur));
    path.style.strokeDasharray = dash; path.style.strokeDashoffset = off;
    shadow.style.strokeDasharray = dash; shadow.style.strokeDashoffset = off;
    if (cur > 4 && cur < total - 4) {
      const p = path.getPointAtLength(cur);
      for (const c of [tip, tipGlow]) { c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); }
    } else hideTip();
  }

  let queued = 0;
  const schedule = () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(build); };

  function start() {
    if (!svg) return;
    build();
    document.fonts?.ready.then(build);
    window.addEventListener('load', build);
    window.addEventListener('resize', schedule);
    // Anything that changes the page's height (an opened answer, a wrapped line) re-measures the anchors.
    if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(root);
    requestAnimationFrame(tick);
  }

  return { build, start };
})();

thread.start();
refreshReleases().catch(() => { /* offline or rate limited: the shipped values stand */ });
refreshStars().catch(() => { /* the shipped count stands */ });
