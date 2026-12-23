// Persistent localStorage state & mastery engine
window.MasteryState = (function () {
  const STORAGE_KEY = 'class12_mastery_hub_v1';

  const defaultState = () => ({
    theme: 'dark',
    streak: { count: 1, lastDate: todayKey() },
    xp: 0,
    lastVisited: null, // { subjectId, chapterId }
    bookmarks: [], // ["physics:ch4", ...]
    chapters: {
      // "physics:ch4": { learned: true, topicsRead: [], checklist: [], quizBest: 0, quizAttempts: 0, lastQuiz: null, flashcards: {}, notes: "" }
    },
    mockHistory: [], // [{ date, subjects, score, total, pct, timeSec }]
  });

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch {
      return defaultState();
    }
  }

  let data = load();

  function updateStreak() {
    const today = todayKey();
    if (data.streak.lastDate === today) return;
    const prev = new Date(data.streak.lastDate + 'T00:00:00');
    const cur = new Date(today + 'T00:00:00');
    const diffDays = Math.round((cur - prev) / 86400000);
    if (diffDays === 1) data.streak.count += 1;
    else if (diffDays > 1) data.streak.count = 1;
    data.streak.lastDate = today;
    save();
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  }

  function chKey(subjectId, chapterId) { return `${subjectId}:${chapterId}`; }

  function getChapter(subjectId, chapterId) {
    const k = chKey(subjectId, chapterId);
    if (!data.chapters[k]) {
      data.chapters[k] = {
        learned: false,
        checklist: [],
        quizBest: 0,
        quizAttempts: 0,
        flashcards: {}, // index -> "again" | "good" | "mastered"
        notes: '',
      };
    }
    return data.chapters[k];
  }

  function getChapterMastery(subjectId, chapter) {
    const st = data.chapters[chKey(subjectId, chapter.id)];
    if (!st) return 0;
    // Weighted mastery: Learn (20%) + Quiz Best (40%) + Flashcards Mastered (25%) + Checklist (15%)
    const learnScore = st.learned ? 20 : 0;
    const quizScore = (st.quizBest || 0) * 0.40;
    const totalFc = (chapter.flashcards && chapter.flashcards.length) || 1;
    const masteredFc = Object.values(st.flashcards || {}).filter(v => v === 'mastered').length;
    const goodFc = Object.values(st.flashcards || {}).filter(v => v === 'good').length;
    const fcScore = Math.min(1, (masteredFc + goodFc * 0.6) / totalFc) * 25;
    const totalCk = (chapter.concepts && chapter.concepts.length) || 1;
    const ckScore = Math.min(1, (st.checklist || []).length / totalCk) * 15;
    return Math.round(learnScore + quizScore + fcScore + ckScore);
  }

  function getSubjectMastery(subject) {
    if (!subject.chapters.length) return 0;
    const sum = subject.chapters.reduce((acc, ch) => acc + getChapterMastery(subject.id, ch), 0);
    return Math.round(sum / subject.chapters.length);
  }

  function addXP(pts) {
    data.xp = (data.xp || 0) + pts;
    updateStreak();
    save();
  }

  function toggleBookmark(subjectId, chapterId) {
    const k = chKey(subjectId, chapterId);
    const idx = data.bookmarks.indexOf(k);
    if (idx >= 0) data.bookmarks.splice(idx, 1);
    else data.bookmarks.push(k);
    save();
    return idx < 0;
  }

  function isBookmarked(subjectId, chapterId) {
    return data.bookmarks.includes(chKey(subjectId, chapterId));
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `class12-mastery-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function resetAll() {
    data = defaultState();
    save();
  }

  updateStreak();

  return {
    get data() { return data; },
    save,
    chKey,
    getChapter,
    getChapterMastery,
    getSubjectMastery,
    addXP,
    toggleBookmark,
    isBookmarked,
    exportJSON,
    resetAll,
  };
})();
