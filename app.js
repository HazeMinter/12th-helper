/* ============================================================
   Apex12 Mastery Hub — SPA Router & Interactive Learning Engine
   ============================================================ */

(function () {
  const SUBJECT_ORDER = ['physics', 'chemistry', 'mathematics', 'biology'];
  const root = document.getElementById('view-root');
  const S = window.MasteryState;

  let route = { name: 'dashboard', subjectId: null, chapterId: null, pillar: 'learn' };
  let activeMockTimer = null;

  // Helpers
  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function getSubject(id) { return window.SUBJECTS[id]; }
  function getChapter(subjId, chId) {
    const s = getSubject(subjId);
    return s ? s.chapters.find(c => c.id === chId) : null;
  }
  function allChapters() {
    const list = [];
    SUBJECT_ORDER.forEach(sid => {
      const s = getSubject(sid);
      if (!s) return;
      s.chapters.forEach(ch => list.push({ subject: s, chapter: ch }));
    });
    return list;
  }
  function ringSVG(pct, color = 'var(--primary)', size = 92, stroke = 8) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const off = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return `
      <div class="ring-wrap" style="width:${size}px;height:${size}px;">
        <svg width="${size}" height="${size}" style="transform:rotate(-90deg)">
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${stroke}" />
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
                  stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round" style="transition:stroke-dashoffset 0.4s ease" />
        </svg>
        <div class="ring-center">
          <div class="ring-val" style="font-size:${size < 68 ? 14 : 20}px;">${pct}%</div>
          ${size >= 80 ? '<div class="ring-lbl">Mastery</div>' : ''}
        </div>
      </div>`;
  }

  function applyTheme(theme) {
    document.documentElement.classList.toggle('light', theme === 'light');
    S.data.theme = theme;
    S.save();
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.innerHTML = theme === 'light'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    window.dispatchEvent(new Event('apex-theme'));
  }

  function updateChrome() {
    SUBJECT_ORDER.forEach(sid => {
      const el = document.getElementById('nav-pct-' + sid);
      const s = getSubject(sid);
      if (el && s) el.textContent = S.getSubjectMastery(s) + '%';
    });
    const bm = document.getElementById('nav-bm-count');
    if (bm) bm.textContent = S.data.bookmarks.length;
    const xp = document.getElementById('xp-badge');
    if (xp) xp.textContent = `${S.data.xp || 0} XP`;
    const st = document.getElementById('streak-pill');
    if (st) st.textContent = `🔥 ${S.data.streak.count} day streak`;

    document.querySelectorAll('.nav-item').forEach(btn => {
      const match =
        (btn.dataset.route === route.name && route.name !== 'subject') ||
        (btn.dataset.route === 'subject' && btn.dataset.subject === route.subjectId);
      btn.classList.toggle('active', !!match);
    });
  }

  function stopMockTimer() {
    if (activeMockTimer) { clearInterval(activeMockTimer); activeMockTimer = null; }
  }

  function navigate(next) {
    stopMockTimer();
    window.ChapterLabs.clear();
    route = Object.assign({ name: 'dashboard', subjectId: null, chapterId: null, pillar: 'learn' }, next);
    if (route.name === 'chapter' && route.subjectId && route.chapterId) {
      S.data.lastVisited = { subjectId: route.subjectId, chapterId: route.chapterId };
      S.save();
    }
    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');

    updateChrome();
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  }

  function render() {
    if (route.name === 'dashboard') renderDashboard();
    else if (route.name === 'subject') renderSubject(route.subjectId);
    else if (route.name === 'chapter') renderChapter(route.subjectId, route.chapterId, route.pillar);
    else if (route.name === 'vault') renderVault();
    else if (route.name === 'mock') renderMockBuilder();
    else if (route.name === 'bookmarks') renderBookmarks();
  }

  // ==========================================================
  // VIEW 1: DASHBOARD
  // ==========================================================
  function renderDashboard() {
    const items = allChapters();
    const overallPct = Math.round(items.reduce((a, it) => a + S.getChapterMastery(it.subject.id, it.chapter), 0) / items.length);
    const masteredCount = items.filter(it => S.getChapterMastery(it.subject.id, it.chapter) >= 80).length;
    const labCount = items.filter(it => it.chapter.labId).length;
    const totalQuestions = items.reduce((a, it) => a + (it.chapter.quiz?.length || 0), 0);

    const last = S.data.lastVisited ? { s: getSubject(S.data.lastVisited.subjectId), c: getChapter(S.data.lastVisited.subjectId, S.data.lastVisited.chapterId) } : null;

    // Pick 4 featured interactive labs (one per subject!)
    const featured = [
      { sid: 'physics', cid: 'ch4', tag: '6-Module Simulation' },
      { sid: 'chemistry', cid: 'ch2', tag: 'Daniell Cell & Nernst' },
      { sid: 'mathematics', cid: 'ch7', tag: 'Riemann Sums' },
      { sid: 'biology', cid: 'ch5', tag: 'DNA → Protein Lab' },
    ];

    root.innerHTML = `
      <div class="hero-banner">
        <div>
          <span class="badge badge-neutral">CBSE / NCERT Class 12 Science</span>
          <h1>Learn, practice &amp; master every chapter.</h1>
          <p>All 50 NCERT chapters across Physics, Chemistry, Mathematics &amp; Biology — with interactive simulations, board-style quizzes, 3D flashcards, and timed mock exams.</p>
          <div class="flex flex-wrap gap-2 mt-4">
            ${last && last.c
              ? `<button class="btn btn-primary" id="hero-continue">Continue: ${esc(last.s.shortName)} Ch ${last.c.num} →</button>`
              : `<button class="btn btn-primary" id="hero-start-mcm">Launch Moving Charges Lab →</button>`
            }
            <button class="btn btn-secondary" id="hero-mock">Take a Timed Mock Test</button>
          </div>
        </div>
        <div class="hero-stats">
          ${ringSVG(overallPct, 'var(--primary)', 98, 9)}
          <div class="flex-col gap-2 text-xs">
            <div><strong class="mono" style="font-size:15px;">${masteredCount} / ${items.length}</strong> <span class="text-muted">Chapters ≥80%</span></div>
            <div><strong class="mono" style="font-size:15px;">${labCount}</strong> <span class="text-muted">Interactive Labs</span></div>
            <div><strong class="mono" style="font-size:15px;">${totalQuestions}+</strong> <span class="text-muted">Practice MCQs</span></div>
          </div>
        </div>
      </div>

      <h2 style="font-size:16px;margin:0 0 12px;">Your Subjects</h2>
      <div class="grid-4 mb-4">
        ${SUBJECT_ORDER.map(sid => {
          const s = getSubject(sid);
          const pct = S.getSubjectMastery(s);
          const labsInS = s.chapters.filter(c => c.labId).length;
          return `
            <button class="card subject-card" data-open-subject="${s.id}">
              <div class="flex items-center justify-between w-full">
                <div class="subject-icon" style="background:var(${s.bgVar});color:var(${s.colorVar});">${s.icon}</div>
                <span class="badge ${s.badgeClass}">${s.chapters.length} Chapters</span>
              </div>
              <div>
                <div style="font-size:16px;font-weight:700;">${s.name}</div>
                <div class="text-xs text-muted mt-2">${s.boardMarks} · ${labsInS} labs</div>
              </div>
              <div class="w-full">
                <div class="flex justify-between text-xs mb-2"><span class="text-muted">Mastery</span><span class="mono font-bold">${pct}%</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:var(${s.colorVar});"></div></div>
              </div>
            </button>`;
        }).join('')}
      </div>

      <div class="grid-2 mt-5">
        <div class="card">
          <div class="flex items-center justify-between mb-3">
            <h3 style="margin:0;font-size:15px;">Featured Interactive Labs</h3>
            <span class="badge badge-success">Hands-On</span>
          </div>
          <div class="flex-col gap-2">
            ${featured.map(f => {
              const s = getSubject(f.sid), c = getChapter(f.sid, f.cid);
              return `
                <button class="concept-block" style="text-align:left;cursor:pointer;" data-open-ch="${s.id}:${c.id}:learn">
                  <div class="flex items-center justify-between w-full">
                    <strong class="text-sm">${s.icon} ${esc(c.title)}</strong>
                    <span class="badge ${s.badgeClass}">${esc(f.tag)}</span>
                  </div>
                  <div class="text-xs text-muted">${s.name} · Ch ${c.num} · ${esc(c.unit)}</div>
                </button>`;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between mb-3">
            <h3 style="margin:0;font-size:15px;">How Mastery Works</h3>
            <span class="badge badge-neutral">4-Pillar Score</span>
          </div>
          <div class="flex-col gap-3 text-sm text-muted">
            <div class="flex items-center justify-between"><span>1. Complete <strong style="color:var(--fg)">Learn</strong> concepts</span><span class="mono badge badge-neutral">20%</span></div>
            <div class="flex items-center justify-between"><span>2. Best <strong style="color:var(--fg)">Practice Quiz</strong> score</span><span class="mono badge badge-neutral">40%</span></div>
            <div class="flex items-center justify-between"><span>3. Master <strong style="color:var(--fg)">3D Flashcards</strong></span><span class="mono badge badge-neutral">25%</span></div>
            <div class="flex items-center justify-between"><span>4. Tick <strong style="color:var(--fg)">Topic Checklist</strong></span><span class="mono badge badge-neutral">15%</span></div>
          </div>
          ${S.data.mockHistory.length ? `
            <div class="mt-4 pt-3" style="border-top:1px solid var(--border-subtle);">
              <div class="text-xs font-semibold mb-2">Recent Mock Test</div>
              <div class="flex items-center justify-between text-xs">
                <span class="text-muted">${esc(S.data.mockHistory[0].date)} · ${esc(S.data.mockHistory[0].label)}</span>
                <span class="badge ${S.data.mockHistory[0].pct >= 75 ? 'badge-success' : 'badge-warning'} mono">${S.data.mockHistory[0].score}/${S.data.mockHistory[0].total} (${S.data.mockHistory[0].pct}%)</span>
              </div>
            </div>` : ''}
        </div>
      </div>
    `;

    const cBtn = document.getElementById('hero-continue');
    if (cBtn) cBtn.onclick = () => navigate({ name: 'chapter', subjectId: last.s.id, chapterId: last.c.id, pillar: 'learn' });
    const mBtn = document.getElementById('hero-start-mcm');
    if (mBtn) mBtn.onclick = () => navigate({ name: 'chapter', subjectId: 'physics', chapterId: 'ch4', pillar: 'learn' });
    document.getElementById('hero-mock').onclick = () => navigate({ name: 'mock' });

    root.querySelectorAll('[data-open-subject]').forEach(b => b.onclick = () => navigate({ name: 'subject', subjectId: b.dataset.openSubject }));
    root.querySelectorAll('[data-open-ch]').forEach(b => {
      const [sid, cid, pillar] = b.dataset.openCh.split(':');
      b.onclick = () => navigate({ name: 'chapter', subjectId: sid, chapterId: cid, pillar });
    });
  }

  // ==========================================================
  // VIEW 2: SUBJECT CHAPTER LIST
  // ==========================================================
  let subjectFilter = 'all';
  function renderSubject(subjectId) {
    const s = getSubject(subjectId);
    if (!s) return navigate({ name: 'dashboard' });
    const pct = S.getSubjectMastery(s);
    const filtered = s.chapters.filter(ch => {
      if (subjectFilter === 'labs') return !!ch.labId;
      if (subjectFilter === 'starred') return S.isBookmarked(s.id, ch.id);
      if (subjectFilter === 'weak') return S.getChapterMastery(s.id, ch) < 50;
      return true;
    });

    root.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <button class="btn btn-ghost btn-sm mb-2" id="back-dash">← Back to Dashboard</button>
          <div class="flex items-center gap-3">
            <div class="subject-icon" style="background:var(${s.bgVar});color:var(${s.colorVar});">${s.icon}</div>
            <div>
              <h1 style="margin:0;font-size:24px;">${s.name}</h1>
              <div class="text-sm text-muted">${esc(s.boardMarks)} · ${s.chapters.length} NCERT Chapters</div>
            </div>
          </div>
        </div>
        ${ringSVG(pct, `var(${s.colorVar})`, 76, 7)}
      </div>

      <div class="filter-pills mb-4">
        ${[['all','All Chapters'],['labs','Interactive Labs'],['starred','Bookmarked'],['weak','Needs Revision (<50%)']].map(([k, lbl]) =>
          `<button class="filter-pill ${subjectFilter === k ? 'active' : ''}" data-sf="${k}">${lbl}</button>`
        ).join('')}
      </div>

      ${filtered.length === 0 ? `<div class="card text-center text-muted" style="padding:40px;">No chapters match this filter yet.</div>` : `
        <div class="grid-3">
          ${filtered.map(ch => {
            const mp = S.getChapterMastery(s.id, ch);
            const starred = S.isBookmarked(s.id, ch.id);
            return `
              <div class="card card-compact chapter-card" data-open-ch="${s.id}:${ch.id}:learn">
                <div class="flex items-center justify-between">
                  <span class="chapter-num">CH ${String(ch.num).padStart(2, '0')} · ${esc(ch.unit)}</span>
                  <button class="star-btn ${starred ? 'starred' : ''}" data-star="${s.id}:${ch.id}" title="Bookmark for revision">${starred ? '★' : '☆'}</button>
                </div>
                <div class="chapter-title">${esc(ch.title)}</div>
                <p class="chapter-desc">${esc(ch.summary)}</p>
                <div class="flex flex-wrap gap-1 mt-2">
                  <span class="badge badge-neutral">${esc(ch.weightage)}</span>
                  ${ch.labId ? `<span class="badge badge-success">⚡ Interactive Lab</span>` : ''}
                  <span class="badge ${s.badgeClass}">${ch.quiz.length} MCQs</span>
                </div>
                <div class="mt-2">
                  <div class="flex justify-between text-xs mb-2"><span class="text-muted">Mastery</span><span class="mono font-bold">${mp}%</span></div>
                  <div class="progress-track"><div class="progress-fill" style="width:${mp}%;background:var(${s.colorVar});"></div></div>
                </div>
                <div class="flex gap-2 mt-2" style="padding-top:8px;border-top:1px solid var(--border-subtle);">
                  <button class="btn btn-secondary btn-sm" style="flex:1;" data-open-ch="${s.id}:${ch.id}:learn">Learn</button>
                  <button class="btn btn-secondary btn-sm" style="flex:1;" data-open-ch="${s.id}:${ch.id}:practice">Practice</button>
                  <button class="btn btn-secondary btn-sm" style="flex:1;" data-open-ch="${s.id}:${ch.id}:master">Master</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      `}
    `;

    document.getElementById('back-dash').onclick = () => navigate({ name: 'dashboard' });
    root.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { subjectFilter = b.dataset.sf; renderSubject(subjectId); });
    root.querySelectorAll('[data-star]').forEach(b => b.onclick = e => {
      e.stopPropagation();
      const [sid, cid] = b.dataset.star.split(':');
      S.toggleBookmark(sid, cid);
      updateChrome();
      renderSubject(subjectId);
    });
    root.querySelectorAll('[data-open-ch]').forEach(el => el.onclick = e => {
      e.stopPropagation();
      const [sid, cid, pillar] = el.dataset.openCh.split(':');
      navigate({ name: 'chapter', subjectId: sid, chapterId: cid, pillar });
    });
  }

  // ==========================================================
  // VIEW 3: CHAPTER 3-PILLAR WORKSPACE (Learn / Practice / Master)
  // ==========================================================
  function renderChapter(subjectId, chapterId, pillar = 'learn') {
    const s = getSubject(subjectId), ch = getChapter(subjectId, chapterId);
    if (!s || !ch) return navigate({ name: 'dashboard' });
    const st = S.getChapter(subjectId, chapterId);
    const mp = S.getChapterMastery(subjectId, ch);
    const starred = S.isBookmarked(subjectId, chapterId);

    const chIdx = s.chapters.findIndex(c => c.id === chapterId);
    const prevCh = chIdx > 0 ? s.chapters[chIdx - 1] : null;
    const nextCh = chIdx < s.chapters.length - 1 ? s.chapters[chIdx + 1] : null;

    root.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div class="flex items-center gap-2 text-xs text-muted">
          <button class="btn btn-ghost btn-sm" id="ch-back">← ${s.name}</button>
          <span>/</span>
          <span>Chapter ${ch.num}</span>
        </div>
        <div class="flex items-center gap-2">
          <button class="btn btn-secondary btn-sm" id="ch-star">${starred ? '★ Bookmarked' : '☆ Bookmark'}</button>
          <span class="badge ${mp >= 80 ? 'badge-success' : s.badgeClass} mono" id="ch-mastery-pill">${mp}% Mastery</span>
        </div>
      </div>

      <div class="card mb-4" style="padding:18px 22px;">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <span class="badge ${s.badgeClass}">${s.name} · Ch ${ch.num}</span>
              <span class="badge badge-neutral">${esc(ch.unit)}</span>
              <span class="badge badge-neutral">${esc(ch.weightage)}</span>
            </div>
            <h1 style="margin:0;font-size:22px;letter-spacing:-0.015em;">${esc(ch.title)}</h1>
            <p class="text-sm text-muted" style="margin:6px 0 0;">${esc(ch.summary)}</p>
          </div>
          ${ringSVG(mp, `var(${s.colorVar})`, 70, 6)}
        </div>
      </div>

      <div class="pillar-tabs" role="tablist">
        <button class="pillar-tab ${pillar === 'learn' ? 'active' : ''}" data-pillar="learn">📘 Learn</button>
        <button class="pillar-tab ${pillar === 'practice' ? 'active' : ''}" data-pillar="practice">✍️ Practice (${ch.quiz.length})</button>
        <button class="pillar-tab ${pillar === 'master' ? 'active' : ''}" data-pillar="master">🎯 Master (${ch.flashcards.length} cards)</button>
      </div>

      <div id="pillar-body"></div>

      <div class="flex flex-wrap justify-between gap-3 mt-5 pt-4" style="border-top:1px solid var(--border-subtle);">
        ${prevCh ? `<button class="btn btn-secondary" id="nav-prev">← Ch ${prevCh.num}: ${esc(prevCh.title)}</button>` : '<div></div>'}
        ${nextCh ? `<button class="btn btn-secondary" id="nav-next">Ch ${nextCh.num}: ${esc(nextCh.title)} →</button>` : '<div></div>'}
      </div>
    `;

    document.getElementById('ch-back').onclick = () => navigate({ name: 'subject', subjectId: s.id });
    document.getElementById('ch-star').onclick = () => {
      S.toggleBookmark(s.id, ch.id);
      updateChrome();
      renderChapter(s.id, ch.id, pillar);
    };
    if (prevCh) document.getElementById('nav-prev').onclick = () => navigate({ name: 'chapter', subjectId: s.id, chapterId: prevCh.id, pillar: 'learn' });
    if (nextCh) document.getElementById('nav-next').onclick = () => navigate({ name: 'chapter', subjectId: s.id, chapterId: nextCh.id, pillar: 'learn' });
    root.querySelectorAll('.pillar-tab').forEach(b => b.onclick = () => navigate({ name: 'chapter', subjectId: s.id, chapterId: ch.id, pillar: b.dataset.pillar }));

    const body = document.getElementById('pillar-body');
    if (pillar === 'learn') renderLearnPillar(body, s, ch, st);
    else if (pillar === 'practice') renderPracticePillar(body, s, ch, st);
    else renderMasterPillar(body, s, ch, st);
  }

  function renderLearnPillar(container, s, ch, st) {
    container.innerHTML = `
      <div class="flex-col gap-4">
        ${ch.labId ? '<div id="lab-mount"></div>' : ''}

        <div class="card">
          <div class="flex items-center justify-between mb-3">
            <h2 style="margin:0;font-size:16px;">Core Concepts (High-Yield NCERT)</h2>
            <span class="badge badge-neutral">${ch.concepts.length} Key Topics</span>
          </div>
          <div class="grid-2">
            ${ch.concepts.map((c, i) => `
              <div class="concept-block">
                <h4><span class="badge ${s.badgeClass} mono">${i + 1}</span> ${esc(c.title)}</h4>
                <p>${esc(c.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:15px;">Key Formulas &amp; Rules</h3>
            <div class="flex-col gap-2">
              ${ch.formulas.map(f => `
                <div class="formula-card" style="border-left-color:var(${s.colorVar});">
                  <div class="formula-expr">${esc(f.expr)}</div>
                  <div class="formula-label">${esc(f.label)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="flex-col gap-3">
            <div class="trap-box">
              <h4>⚠️ Common Board Exam Traps</h4>
              <ul>${ch.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
            </div>
            <div class="card flex-col gap-3">
              <div class="text-sm text-muted">Finished reviewing the concepts? Mark this lesson complete (+20 XP) and jump straight into Practice!</div>
              <div class="flex flex-wrap gap-2">
                <button class="btn ${st.learned ? 'btn-secondary' : 'btn-primary'}" id="btn-mark-learned">
                  ${st.learned ? '✓ Lesson Completed' : 'Mark Lesson Complete (+20 XP)'}
                </button>
                <button class="btn btn-secondary" id="btn-go-practice">Go to Practice Quiz →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (ch.labId) window.ChapterLabs.mount(ch.labId, document.getElementById('lab-mount'));

    document.getElementById('btn-mark-learned').onclick = () => {
      if (!st.learned) { st.learned = true; S.addXP(20); }
      else { st.learned = false; S.save(); }
      updateChrome();
      renderChapter(s.id, ch.id, 'learn');
    };
    document.getElementById('btn-go-practice').onclick = () => navigate({ name: 'chapter', subjectId: s.id, chapterId: ch.id, pillar: 'practice' });
  }

  function renderPracticePillar(container, s, ch, st) {
    let answers = {}; // idx -> picked
    let hintsShown = {};
    let subset = ch.quiz.map((_, i) => i);

    function draw() {
      const answeredCount = Object.keys(answers).length;
      const correctCount = subset.filter(i => answers[i] === ch.quiz[i].ans).length;
      const done = answeredCount === subset.length && subset.length > 0;
      const pct = subset.length ? Math.round((correctCount / subset.length) * 100) : 0;

      if (done) {
        if (pct > (st.quizBest || 0) && subset.length === ch.quiz.length) {
          st.quizBest = pct;
          S.addXP(Math.round(pct * 0.5));
        }
        st.quizAttempts = (st.quizAttempts || 0) + 1;
        S.save();
        updateChrome();
      }

      container.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="text-sm text-muted">Best Chapter Score: <strong class="mono" style="color:var(--fg);">${st.quizBest || 0}%</strong> · Attempts: <span class="mono">${st.quizAttempts || 0}</span></div>
          <div class="flex gap-2">
            <span class="badge badge-neutral mono">${correctCount} / ${answeredCount} correct</span>
            ${answeredCount > 0 ? '<button class="btn btn-secondary btn-sm" id="pq-reset">Retake Quiz</button>' : ''}
          </div>
        </div>

        <div class="flex-col gap-4">
          ${subset.map((qi, pos) => {
            const item = ch.quiz[qi];
            const picked = answers[qi];
            const isDone = picked !== undefined;
            return `
              <div class="quiz-question-card">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="badge ${s.badgeClass} mono">Q${pos + 1}</span>
                  <div class="flex items-center gap-2">
                    <span class="badge ${item.diff === 'HOTS' ? 'badge-warning' : 'badge-neutral'}">${esc(item.diff || 'Board')}</span>
                    ${item.hint && !isDone ? `<button class="btn btn-ghost btn-sm" data-hint="${qi}">💡 Hint</button>` : ''}
                  </div>
                </div>
                <div style="font-size:15px;font-weight:600;line-height:1.45;">${esc(item.q)}</div>
                ${hintsShown[qi] && !isDone ? `<div class="trap-box" style="padding:10px 12px;"><span class="text-xs"><strong>Hint:</strong> ${esc(item.hint)}</span></div>` : ''}
                <div class="flex-col gap-2">
                  ${item.opts.map((opt, oi) => {
                    let cls = 'quiz-opt';
                    if (isDone) {
                      if (oi === item.ans) cls += ' correct';
                      else if (oi === picked) cls += ' wrong';
                      else cls += ' dimmed';
                    }
                    return `
                      <button class="${cls}" ${isDone ? 'disabled' : ''} data-pick="${qi}:${oi}">
                        <span class="opt-letter">${String.fromCharCode(65 + oi)}</span>
                        <span>${esc(opt)}</span>
                      </button>`;
                  }).join('')}
                </div>
                ${isDone ? `<div class="quiz-exp"><strong style="color:${picked === item.ans ? 'var(--success)' : 'var(--danger)'}">${picked === item.ans ? '✓ Correct!' : '✗ Incorrect.'}</strong> ${esc(item.exp)}</div>` : ''}
              </div>`;
          }).join('')}
        </div>

        ${done ? `
          <div class="card mt-4 flex flex-wrap items-center justify-between gap-4" style="border-color:var(--primary);">
            <div>
              <h3 style="margin:0;font-size:18px;">Practice Round Complete: ${pct}%</h3>
              <p class="text-sm text-muted" style="margin:4px 0 0;">${pct === 100 ? 'Flawless! Jump to Master tab to lock it into memory with flashcards.' : 'Review explanations above or retry just the questions you missed.'}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${correctCount < subset.length ? '<button class="btn btn-secondary" id="pq-retry-wrong">Retry Missed Only</button>' : ''}
              <button class="btn btn-primary" id="pq-go-master">Go to Master Tab →</button>
            </div>
          </div>` : ''}
      `;

      container.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
        const [qi, oi] = b.dataset.pick.split(':').map(Number);
        if (answers[qi] === undefined) { answers[qi] = oi; draw(); }
      });
      container.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => {
        hintsShown[+b.dataset.hint] = true; draw();
      });
      const reset = document.getElementById('pq-reset');
      if (reset) reset.onclick = () => { answers = {}; hintsShown = {}; subset = ch.quiz.map((_, i) => i); draw(); };
      const rw = document.getElementById('pq-retry-wrong');
      if (rw) rw.onclick = () => { subset = subset.filter(i => answers[i] !== ch.quiz[i].ans); answers = {}; hintsShown = {}; draw(); };
      const gm = document.getElementById('pq-go-master');
      if (gm) gm.onclick = () => navigate({ name: 'chapter', subjectId: s.id, chapterId: ch.id, pillar: 'master' });
    }
    draw();
  }

  function renderMasterPillar(container, s, ch, st) {
    let cardIdx = 0, flipped = false;

    function draw() {
      const cards = ch.flashcards;
      const cur = cards[cardIdx];
      const status = st.flashcards[cardIdx] || 'new';
      const masteredCount = Object.values(st.flashcards).filter(v => v === 'mastered').length;
      const mp = S.getChapterMastery(s.id, ch);
      const pill = document.getElementById('ch-mastery-pill');
      if (pill) pill.textContent = `${mp}% Mastery`;

      container.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <!-- 3D Active Recall Flashcards -->
          <div class="card flex-col gap-3">
            <div class="flex items-center justify-between">
              <h2 style="margin:0;font-size:16px;">Active-Recall Flashcards</h2>
              <span class="badge badge-success mono">${masteredCount}/${cards.length} Mastered</span>
            </div>

            <div class="flashcard-stage">
              <div class="flashcard-inner ${flipped ? 'flipped' : ''}" id="fc-card">
                <div class="flashcard-face">
                  <span class="flashcard-kicker">Card ${cardIdx + 1}/${cards.length} · Click to flip</span>
                  <div class="flashcard-front-text">${esc(cur.q)}</div>
                  <span class="badge ${status === 'mastered' ? 'badge-success' : status === 'good' ? 'badge-phys' : status === 'again' ? 'badge-danger' : 'badge-neutral'}">${status.toUpperCase()}</span>
                </div>
                <div class="flashcard-face flashcard-back">
                  <span class="flashcard-kicker">Answer</span>
                  <div class="flashcard-back-text">${esc(cur.a)}</div>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap justify-between gap-2 mt-2">
              <button class="btn btn-secondary btn-sm" id="fc-prev">← Prev</button>
              <div class="flex gap-2">
                <button class="btn btn-danger btn-sm" data-rate="again">Again</button>
                <button class="btn btn-secondary btn-sm" data-rate="good">Good (+5 XP)</button>
                <button class="btn btn-primary btn-sm" data-rate="mastered">Mastered (+10 XP)</button>
              </div>
              <button class="btn btn-secondary btn-sm" id="fc-next">Next →</button>
            </div>
          </div>

          <!-- Checklist & Personal Notes -->
          <div class="flex-col gap-4">
            <div class="card">
              <h3 style="margin:0 0 10px;font-size:15px;">Topic Mastery Checklist</h3>
              <div class="flex-col gap-2">
                ${ch.concepts.map((c, i) => {
                  const checked = st.checklist.includes(i);
                  return `
                    <label class="checklist-item ${checked ? 'done' : ''}">
                      <input type="checkbox" ${checked ? 'checked' : ''} data-ck="${i}" />
                      <span class="text-sm"><strong>${esc(c.title)}</strong></span>
                    </label>`;
                }).join('')}
              </div>
            </div>

            <div class="card">
              <div class="flex items-center justify-between mb-2">
                <h3 style="margin:0;font-size:15px;">My Chapter Notes</h3>
                <span class="text-xs text-soft" id="notes-saved">Saved locally</span>
              </div>
              <textarea id="ch-notes" class="notes-area" placeholder="Write key derivations, tricky numerical shortcuts, or questions for your teacher…">${esc(st.notes || '')}</textarea>
            </div>
          </div>
        </div>
      `;

      document.getElementById('fc-card').onclick = () => { flipped = !flipped; document.getElementById('fc-card').classList.toggle('flipped', flipped); };
      document.getElementById('fc-prev').onclick = () => { cardIdx = (cardIdx - 1 + cards.length) % cards.length; flipped = false; draw(); };
      document.getElementById('fc-next').onclick = () => { cardIdx = (cardIdx + 1) % cards.length; flipped = false; draw(); };
      container.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => {
        const rate = b.dataset.rate;
        if (st.flashcards[cardIdx] !== rate) {
          st.flashcards[cardIdx] = rate;
          if (rate === 'mastered') S.addXP(10);
          else if (rate === 'good') S.addXP(5);
          else S.save();
        }
        cardIdx = (cardIdx + 1) % cards.length;
        flipped = false;
        updateChrome();
        draw();
      });
      container.querySelectorAll('[data-ck]').forEach(inp => inp.onchange = () => {
        const idx = +inp.dataset.ck;
        if (inp.checked && !st.checklist.includes(idx)) { st.checklist.push(idx); S.addXP(5); }
        else if (!inp.checked) { st.checklist = st.checklist.filter(x => x !== idx); S.save(); }
        updateChrome();
        draw();
      });
      document.getElementById('ch-notes').addEventListener('input', e => {
        st.notes = e.target.value;
        S.save();
        document.getElementById('notes-saved').textContent = 'Saved ✓';
      });
    }
    draw();
  }

  // ==========================================================
  // VIEW 4: FORMULA & KEY-FACT VAULT
  // ==========================================================
  let vaultSubj = 'all', vaultQuery = '';
  function renderVault() {
    const entries = [];
    SUBJECT_ORDER.forEach(sid => {
      if (vaultSubj !== 'all' && vaultSubj !== sid) return;
      const s = getSubject(sid);
      s.chapters.forEach(ch => {
        ch.formulas.forEach(f => {
          const hay = `${s.name} ${ch.title} ${f.expr} ${f.label}`.toLowerCase();
          if (!vaultQuery || hay.includes(vaultQuery.toLowerCase())) {
            entries.push({ s, ch, f });
          }
        });
      });
    });

    root.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 style="margin:0;font-size:24px;">Formula &amp; Key-Fact Vault</h1>
          <p class="text-sm text-muted" style="margin:4px 0 0;">Every essential NCERT Class 12 equation, reaction, and rule in one printable sheet (${entries.length} entries).</p>
        </div>
        <button class="btn btn-secondary no-print" onclick="window.print()">🖨 Print Cheat Sheet</button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 mb-4 no-print">
        <div class="filter-pills">
          ${[['all','All'],['physics','Physics'],['chemistry','Chemistry'],['mathematics','Maths'],['biology','Biology']].map(([k, lbl]) =>
            `<button class="filter-pill ${vaultSubj === k ? 'active' : ''}" data-vs="${k}">${lbl}</button>`
          ).join('')}
        </div>
        <input class="text-input" id="vault-q" placeholder="Filter formulas…" value="${esc(vaultQuery)}" style="min-width:220px;" />
      </div>

      <div class="grid-2">
        ${entries.map(({ s, ch, f }) => `
          <div class="formula-card" style="border-left-color:var(${s.colorVar});cursor:pointer;" data-jump="${s.id}:${ch.id}">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="badge ${s.badgeClass}">${s.shortName} · Ch ${ch.num}</span>
              <span class="text-xs text-soft">${esc(ch.title)}</span>
            </div>
            <div class="formula-expr">${esc(f.expr)}</div>
            <div class="formula-label">${esc(f.label)}</div>
          </div>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-vs]').forEach(b => b.onclick = () => { vaultSubj = b.dataset.vs; renderVault(); });
    const vq = document.getElementById('vault-q');
    vq.addEventListener('input', e => {
      vaultQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderVault();
      const next = document.getElementById('vault-q');
      if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });
    root.querySelectorAll('[data-jump]').forEach(el => el.onclick = () => {
      const [sid, cid] = el.dataset.jump.split(':');
      navigate({ name: 'chapter', subjectId: sid, chapterId: cid, pillar: 'learn' });
    });
  }

  // ==========================================================
  // VIEW 5: TIMED MOCK TEST BUILDER & RUNNER
  // ==========================================================
  function renderMockBuilder() {
    root.innerHTML = `
      <div class="mb-4">
        <h1 style="margin:0;font-size:24px;">Mock Test Builder</h1>
        <p class="text-sm text-muted" style="margin:4px 0 0;">Generate a timed CBSE board-style MCQ exam pulling random questions across your chosen subjects.</p>
      </div>

      <div class="grid-2">
        <div class="card flex-col gap-4">
          <div>
            <div class="text-sm font-semibold mb-2">1. Choose Subjects</div>
            <div class="flex flex-wrap gap-2">
              ${SUBJECT_ORDER.map(sid => {
                const s = getSubject(sid);
                return `<label class="checklist-item" style="padding:8px 12px;"><input type="checkbox" class="mock-subj" value="${s.id}" checked /> <span>${s.icon} ${s.name}</span></label>`;
              }).join('')}
            </div>
          </div>

          <div class="grid-2">
            <label class="flex-col gap-1">
              <span class="text-sm font-semibold">2. Number of Questions</span>
              <select id="mock-count" class="select-input">
                <option value="5">5 Questions (Quick Sprint)</option>
                <option value="10" selected>10 Questions (Mini Board)</option>
                <option value="20">20 Questions (Full Section A)</option>
              </select>
            </label>
            <label class="flex-col gap-1">
              <span class="text-sm font-semibold">3. Timer</span>
              <select id="mock-mins" class="select-input">
                <option value="5">5 Minutes</option>
                <option value="12" selected>12 Minutes</option>
                <option value="25">25 Minutes</option>
              </select>
            </label>
          </div>

          <button class="btn btn-primary" id="mock-start" style="padding:11px 18px;">Start Timed Mock Test →</button>
        </div>

        <div class="card">
          <h3 style="margin:0 0 12px;font-size:15px;">Past Mock Test History</h3>
          ${S.data.mockHistory.length === 0 ? `<div class="text-sm text-muted">No mock tests taken yet. Finish one to track your accuracy over time!</div>` : `
            <div class="flex-col gap-2">
              ${S.data.mockHistory.slice(0, 8).map(h => `
                <div class="concept-block" style="padding:10px 13px;">
                  <div class="flex items-center justify-between w-full">
                    <strong class="text-sm">${esc(h.label)}</strong>
                    <span class="badge ${h.pct >= 75 ? 'badge-success' : h.pct >= 50 ? 'badge-warning' : 'badge-danger'} mono">${h.score}/${h.total} (${h.pct}%)</span>
                  </div>
                  <div class="text-xs text-muted">${esc(h.date)} · ${Math.floor(h.timeSec / 60)}m ${h.timeSec % 60}s</div>
                </div>`).join('')}
            </div>`}
        </div>
      </div>
    `;

    document.getElementById('mock-start').onclick = () => {
      const subjs = Array.from(document.querySelectorAll('.mock-subj:checked')).map(i => i.value);
      if (!subjs.length) return alert('Select at least one subject!');
      const count = +document.getElementById('mock-count').value;
      const mins = +document.getElementById('mock-mins').value;
      let pool = [];
      subjs.forEach(sid => {
        const s = getSubject(sid);
        s.chapters.forEach(ch => ch.quiz.forEach(q => pool.push({ s, ch, q })));
      });
      pool.sort(() => Math.random() - 0.5);
      const selected = pool.slice(0, Math.min(count, pool.length));
      runMockExam(selected, mins * 60, subjs.map(id => getSubject(id).shortName).join(', '));
    };
  }

  function runMockExam(items, totalSec, label) {
    let remaining = totalSec;
    let picks = {};
    let submitted = false;
    const startMs = Date.now();

    function fmt(sec) { return `${String(Math.floor(sec / 60)).padStart(2,'0')}:${String(sec % 60).padStart(2,'0')}`; }

    function draw() {
      const score = submitted ? items.filter((it, i) => picks[i] === it.q.ans).length : 0;
      const pct = items.length ? Math.round((score / items.length) * 100) : 0;

      root.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h1 style="margin:0;font-size:20px;">Mock Test: ${esc(label)}</h1>
            <div class="text-xs text-muted">${items.length} Questions · ${Object.keys(picks).length} answered</div>
          </div>
          <div class="flex items-center gap-2">
            ${!submitted ? `<span class="timer-badge" id="mock-timer">⏱ ${fmt(remaining)}</span>` : `<span class="badge ${pct >= 75 ? 'badge-success' : 'badge-warning'} mono" style="font-size:14px;padding:7px 14px;">Score: ${score}/${items.length} (${pct}%)</span>`}
            ${!submitted ? `<button class="btn btn-primary" id="mock-submit">Submit Test</button>` : `<button class="btn btn-secondary" id="mock-done">Back to Builder</button>`}
          </div>
        </div>

        <div class="flex-col gap-4">
          ${items.map((it, idx) => {
            const p = picks[idx];
            return `
              <div class="quiz-question-card">
                <div class="flex items-center justify-between">
                  <span class="badge ${it.s.badgeClass}">${it.s.shortName} · Ch ${it.ch.num} · Q${idx + 1}</span>
                  <span class="badge badge-neutral">${esc(it.q.diff || 'Board')}</span>
                </div>
                <div style="font-size:15px;font-weight:600;">${esc(it.q.q)}</div>
                <div class="flex-col gap-2">
                  ${it.q.opts.map((opt, oi) => {
                    let cls = 'quiz-opt';
                    if (submitted) {
                      if (oi === it.q.ans) cls += ' correct';
                      else if (oi === p) cls += ' wrong';
                      else cls += ' dimmed';
                    } else if (oi === p) {
                      cls += ' correct'; // selected highlight before submit
                    }
                    return `
                      <button class="${cls}" ${submitted ? 'disabled' : ''} data-mp="${idx}:${oi}" style="${!submitted && oi === p ? 'border-color:var(--primary);background:rgba(91,140,255,0.14);' : ''}">
                        <span class="opt-letter">${String.fromCharCode(65 + oi)}</span>
                        <span>${esc(opt)}</span>
                      </button>`;
                  }).join('')}
                </div>
                ${submitted ? `<div class="quiz-exp"><strong>${p === it.q.ans ? '✓ Correct.' : '✗ Correct answer: ' + String.fromCharCode(65 + it.q.ans) + '.'}</strong> ${esc(it.q.exp)}</div>` : ''}
              </div>`;
          }).join('')}
        </div>
      `;

      root.querySelectorAll('[data-mp]').forEach(b => b.onclick = () => {
        const [qi, oi] = b.dataset.mp.split(':').map(Number);
        picks[qi] = oi;
        draw();
      });
      const sub = document.getElementById('mock-submit');
      if (sub) sub.onclick = finish;
      const done = document.getElementById('mock-done');
      if (done) done.onclick = () => navigate({ name: 'mock' });
    }

    function finish() {
      stopMockTimer();
      submitted = true;
      const score = items.filter((it, i) => picks[i] === it.q.ans).length;
      const pct = Math.round((score / items.length) * 100);
      const timeSec = Math.round((Date.now() - startMs) / 1000);
      S.data.mockHistory.unshift({
        date: new Date().toLocaleDateString(),
        label, score, total: items.length, pct, timeSec
      });
      S.addXP(score * 10);
      updateChrome();
      draw();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    draw();
    activeMockTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('mock-timer');
      if (el) el.textContent = `⏱ ${fmt(Math.max(0, remaining))}`;
      if (remaining <= 0) finish();
    }, 1000);
  }

  // ==========================================================
  // VIEW 6: BOOKMARKS / REVISION QUEUE
  // ==========================================================
  function renderBookmarks() {
    const rows = S.data.bookmarks.map(k => {
      const [sid, cid] = k.split(':');
      return { s: getSubject(sid), ch: getChapter(sid, cid) };
    }).filter(r => r.s && r.ch);

    root.innerHTML = `
      <div class="mb-4">
        <h1 style="margin:0;font-size:24px;">Revision Queue</h1>
        <p class="text-sm text-muted" style="margin:4px 0 0;">Star any chapter across Physics, Chemistry, Maths, or Biology to pin it here for rapid exam revision.</p>
      </div>
      ${rows.length === 0 ? `<div class="card text-center text-muted" style="padding:48px;">Your revision queue is empty. Open a subject and click the ☆ star on chapters you want to revisit!</div>` : `
        <div class="grid-3">
          ${rows.map(({ s, ch }) => {
            const mp = S.getChapterMastery(s.id, ch);
            return `
              <div class="card card-compact chapter-card" data-open="${s.id}:${ch.id}">
                <div class="flex items-center justify-between">
                  <span class="badge ${s.badgeClass}">${s.shortName} · Ch ${ch.num}</span>
                  <button class="star-btn starred" data-unstar="${s.id}:${ch.id}">★</button>
                </div>
                <div class="chapter-title">${esc(ch.title)}</div>
                <div class="progress-track mt-2"><div class="progress-fill" style="width:${mp}%;background:var(${s.colorVar});"></div></div>
                <div class="text-xs text-muted">${mp}% mastered</div>
              </div>`;
          }).join('')}
        </div>`}
    `;

    root.querySelectorAll('[data-unstar]').forEach(b => b.onclick = e => {
      e.stopPropagation();
      const [sid, cid] = b.dataset.unstar.split(':');
      S.toggleBookmark(sid, cid);
      updateChrome();
      renderBookmarks();
    });
    root.querySelectorAll('[data-open]').forEach(el => el.onclick = () => {
      const [sid, cid] = el.dataset.open.split(':');
      navigate({ name: 'chapter', subjectId: sid, chapterId: cid, pillar: 'learn' });
    });
  }

  // ==========================================================
  // GLOBAL SEARCH MODAL (Ctrl+K)
  // ==========================================================
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function openSearch() {
    searchModal.classList.add('open');
    searchInput.value = '';
    searchInput.focus();
    updateSearchResults('');
  }
  function closeSearch() { searchModal.classList.remove('open'); }
  function updateSearchResults(q) {
    const query = q.trim().toLowerCase();
    const hits = [];
    allChapters().forEach(({ subject, chapter }) => {
      const hay = `${subject.name} ${chapter.title} ${chapter.unit} ${chapter.summary} ${chapter.formulas.map(f => f.expr + ' ' + f.label).join(' ')} ${chapter.concepts.map(c => c.title).join(' ')}`.toLowerCase();
      if (!query || hay.includes(query)) hits.push({ subject, chapter });
    });
    searchResults.innerHTML = hits.slice(0, 14).map(({ subject, chapter }) => `
      <button class="search-result-row" data-sr="${subject.id}:${chapter.id}">
        <span class="badge ${subject.badgeClass}">${subject.shortName} ${chapter.num}</span>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:13.5px;">${esc(chapter.title)}</div>
          <div class="text-xs text-muted">${esc(chapter.unit)}${chapter.labId ? ' · ⚡ Interactive Lab' : ''}</div>
        </div>
        <span class="text-xs text-soft">Open →</span>
      </button>
    `).join('') || `<div class="text-sm text-muted text-center" style="padding:20px;">No matching chapters found.</div>`;

    searchResults.querySelectorAll('[data-sr]').forEach(b => b.onclick = () => {
      const [sid, cid] = b.dataset.sr.split(':');
      closeSearch();
      navigate({ name: 'chapter', subjectId: sid, chapterId: cid, pillar: 'learn' });
    });
  }

  // Event Wiring
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigate({ name: btn.dataset.route, subjectId: btn.dataset.subject || null }));
  });
  document.getElementById('mobile-menu-btn').onclick = () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.add('open');
  };
  document.getElementById('sidebar-backdrop').onclick = () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  };
  document.getElementById('btn-theme').onclick = () => applyTheme(S.data.theme === 'light' ? 'dark' : 'light');
  document.getElementById('search-trigger').onclick = openSearch;
  document.getElementById('search-close').onclick = closeSearch;
  searchModal.onclick = e => { if (e.target === searchModal) closeSearch(); };
  searchInput.addEventListener('input', e => updateSearchResults(e.target.value));

  const settingsModal = document.getElementById('settings-modal');
  document.getElementById('btn-settings').onclick = () => settingsModal.classList.add('open');
  document.getElementById('settings-close').onclick = () => settingsModal.classList.remove('open');
  settingsModal.onclick = e => { if (e.target === settingsModal) settingsModal.classList.remove('open'); };
  document.getElementById('btn-export-data').onclick = () => S.exportJSON();
  document.getElementById('btn-reset-data').onclick = () => {
    if (confirm('Reset all quiz scores, flashcards, notes, and streaks?')) {
      S.resetAll(); settingsModal.classList.remove('open'); updateChrome(); render();
    }
  };

  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeSearch(); settingsModal.classList.remove('open'); }
  });

  // Boot
  applyTheme(S.data.theme || 'dark');
  updateChrome();
  renderDashboard();
})();
