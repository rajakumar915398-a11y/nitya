/* ==========================================================================
   Nitya — 2027 Habit & Streak Tracker · Vibrant Edition with Alarms & Confetti
   Pure Vanilla JS · LocalStorage · Web Audio API · Browser Notifications
   ========================================================================== */

(() => {
  'use strict';

  const YEAR = 2027;
  const STORAGE_KEY = 'habit-tracker-2027:v1';
  const THEME_KEY = 'habit-tracker-2027:theme';
  const ALARM_META_KEY = 'habit-tracker-2027:alarms';
  const MIGRATIONS_KEY = 'habit-tracker-2027:migrations';

  const THEME_PRESETS = [
    { color: '#10b981', gradient: 'linear-gradient(135deg, #10b981, #06b6d4)', label: 'Emerald to Cyan' },
    { color: '#3b82f6', gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)', label: 'Electric Blue to Indigo' },
    { color: '#f59e0b', gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)', label: 'Amber to Pink' },
    { color: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)', label: 'Violet to Pink' },
    { color: '#f43f5e', gradient: 'linear-gradient(135deg, #f43f5e, #fb923c)', label: 'Rose to Sunset' },
    { color: '#06b6d4', gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)', label: 'Cyan to Blue' },
    { color: '#14b8a6', gradient: 'linear-gradient(135deg, #14b8a6, #84cc16)', label: 'Teal to Lime' },
    { color: '#ec4899', gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)', label: 'Pink to Purple' },
    { color: '#6366f1', gradient: 'linear-gradient(135deg, #6366f1, #06b6d4)', label: 'Indigo to Cyan' },
    { color: '#f97316', gradient: 'linear-gradient(135deg, #f97316, #eab308)', label: 'Orange to Gold' }
  ];

  const DEFAULT_HABITS = [
    {
      id: 'gym',
      name: 'Gym / Workout',
      subtitle: 'Strength & conditioning',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
      icon: '💪',
      alarm: { enabled: true, time: '06:30' }
    },
    {
      id: 'study',
      name: 'Study (B.Tech / Exam Prep)',
      subtitle: 'Focused deep work session',
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
      icon: '📘',
      alarm: { enabled: true, time: '20:00' }
    },
    {
      id: 'reading',
      name: 'Book Reading',
      subtitle: 'Daily pages before sleep',
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)',
      icon: '📖',
      alarm: { enabled: true, time: '21:30' }
    },
    {
      id: 'emotional-independence',
      name: 'Emotional Independence (No Emotional Dependency)',
      subtitle: 'Stay grounded, zero over-expectations, peace over attachment',
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      icon: '🧘',
      alarm: { enabled: false, time: '21:30' }
    }
  ];

  const ICON_OPTIONS = [
    '💪', '📘', '📖', '🏃', '🧘', '💻',
    '🎯', '💧', '✍️', '🎵', '😴', '🥗'
  ];

  const DAILY_QUOTES = [
    {
      title: 'Apne Man Par Control Hi Asli Taqat Hai',
      author: 'Marcus Aurelius (Stoic Philosophy)',
      text: 'Hamara control bahar ki cheezon par nahi, sirf apne man aur soch par hota hai—jis din ye baat samajh aa jati hai, us din andar se asli taqat aur shanti mil jati hai.',
      accent: '#6366f1',
      border: 'linear-gradient(135deg, rgba(99, 102, 241, 0.58), rgba(20, 184, 166, 0.48))'
    },
    {
      title: 'Roz Ki Chhoti Aadatein Hi Bade Nateeje Banati Hain',
      author: 'Principle of Consistency',
      text: 'Success kisi ek din ke bade kaam se nahi, balki roz bina naaga kiye chhote-chhote consistent efforts se aati hai.',
      accent: '#10b981',
      border: 'linear-gradient(135deg, rgba(16, 185, 129, 0.58), rgba(59, 130, 246, 0.48))'
    },
    {
      title: 'Asli Jeet Khud Ko Jeetna Hai',
      author: 'Lao Tzu & Buddha',
      text: 'Doosron par ya duniya ki hazaar ladaiyon par jeet paane se zyada badi jeet khud par aur apni aadat par control paana hai.',
      accent: '#8b5cf6',
      border: 'linear-gradient(135deg, rgba(139, 92, 246, 0.58), rgba(236, 72, 153, 0.46))'
    }
  ];

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const MONTH_SHORT = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const CHECK_SVG = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  `;

  const TRASH_SVG = `
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>
    </svg>
  `;

  const BELL_SVG = `
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
    </svg>
  `;

  const PREV_SVG = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6"/>
    </svg>
  `;

  const NEXT_SVG = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  `;

  /* ------------------------------------------------------------------------
     Date Helpers (strictly local calendar dates, zero UTC shift bugs)
     ------------------------------------------------------------------------ */
  function toDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(date, amount) {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    next.setDate(next.getDate() + amount);
    return next;
  }

  function getMonDayIndex(date) {
    return (date.getDay() + 6) % 7;
  }

  function getMondayOf(date) {
    return addDays(date, -getMonDayIndex(date));
  }

  function formatShortDate(date) {
    return `${MONTH_SHORT[date.getMonth()]} ${date.getDate()}`;
  }

  function formatFullDate(date) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function formatTime12h(hhmm) {
    if (!hhmm || !hhmm.includes(':')) return '—';
    const [rawH, rawM] = hhmm.split(':').map(Number);
    if (Number.isNaN(rawH) || Number.isNaN(rawM)) return '—';
    const suffix = rawH >= 12 ? 'PM' : 'AM';
    const h = rawH % 12 === 0 ? 12 : rawH % 12;
    return `${h}:${String(rawM).padStart(2, '0')} ${suffix}`;
  }

  function formatClockTime(date) {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  }

  function formatHHMM(date) {
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  }

  function daysInMonth(year, monthIndex) {
    return new Date(year, monthIndex + 1, 0).getDate();
  }

  function generateYearDays(year) {
    const days = [];
    let d = new Date(year, 0, 1);
    while (d.getFullYear() === year) {
      days.push(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
      d = addDays(d, 1);
    }
    return days;
  }

  function generateYearWeeks(year) {
    const jan1 = new Date(year, 0, 1);
    const dec31 = new Date(year, 11, 31);
    const weeks = [];
    let start = getMondayOf(jan1);
    while (start <= dec31) {
      const days = [];
      for (let i = 0; i < 7; i++) {
        days.push(addDays(start, i));
      }
      weeks.push(days);
      start = addDays(start, 7);
    }
    return weeks;
  }

  let TODAY = (() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  })();
  let TODAY_KEY = toDateKey(TODAY);
  const YEAR_DAYS = generateYearDays(YEAR); // 365 days
  const YEAR_WEEKS = generateYearWeeks(YEAR); // 53 Mon-Sun weeks

  /* ------------------------------------------------------------------------
     State & Backward-Compatible Migration
     ------------------------------------------------------------------------ */
  function deriveGradientForHabit(habit) {
    if (habit.id === 'gym') return 'linear-gradient(135deg, #10b981, #06b6d4)';
    if (habit.id === 'study') return 'linear-gradient(135deg, #3b82f6, #6366f1)';
    if (habit.id === 'reading') return 'linear-gradient(135deg, #f59e0b, #ec4899)';
    if (habit.id === 'emotional-independence') return 'linear-gradient(135deg, #8b5cf6, #ec4899)';
    const preset = THEME_PRESETS.find((p) => p.color.toLowerCase() === String(habit.color || '').toLowerCase());
    if (preset) return preset.gradient;
    const base = habit.color || '#6366f1';
    return `linear-gradient(135deg, ${base}, #8b5cf6)`;
  }

  function defaultAlarmForHabit(habit) {
    if (habit.id === 'gym') return { enabled: true, time: '06:30' };
    if (habit.id === 'study') return { enabled: true, time: '20:00' };
    if (habit.id === 'reading') return { enabled: true, time: '21:30' };
    if (habit.id === 'emotional-independence') return { enabled: false, time: '21:30' };
    return { enabled: false, time: '09:00' };
  }

  function normalizeHabit(raw) {
    const color = raw.color || '#6366f1';
    const base = {
      id: raw.id,
      name: raw.name,
      subtitle: raw.subtitle || '',
      color,
      icon: raw.icon || '🎯'
    };
    base.gradient = raw.gradient || deriveGradientForHabit(base);
    if (raw.alarm && typeof raw.alarm === 'object') {
      base.alarm = {
        enabled: Boolean(raw.alarm.enabled),
        time: typeof raw.alarm.time === 'string' && /^\d{2}:\d{2}$/.test(raw.alarm.time)
          ? raw.alarm.time
          : '09:00'
      };
    } else {
      base.alarm = defaultAlarmForHabit(base);
    }
    return base;
  }

  function loadMigrations() {
    try {
      const raw = localStorage.getItem(MIGRATIONS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveMigrations(migrations) {
    try {
      localStorage.setItem(MIGRATIONS_KEY, JSON.stringify(migrations));
    } catch {
      // Ignore storage error
    }
  }

  function applyOneTimeMigrations(loadedState) {
    const migrations = loadMigrations();
    const migrationKey = 'add-emotional-independence-v1';
    let changed = false;

    if (!migrations[migrationKey]) {
      const exists = loadedState.habits.some((h) => h.id === 'emotional-independence');
      if (!exists) {
        const template = DEFAULT_HABITS.find((h) => h.id === 'emotional-independence');
        if (template) {
          loadedState.habits.push({ ...template, alarm: { ...template.alarm } });
          changed = true;
        }
      }
      migrations[migrationKey] = true;
      saveMigrations(migrations);
    }

    return { state: loadedState, changed };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const migrations = loadMigrations();
        migrations['add-emotional-independence-v1'] = true;
        saveMigrations(migrations);
        return {
          habits: DEFAULT_HABITS.map((h) => ({ ...h, alarm: { ...h.alarm } })),
          records: {}
        };
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.habits) || typeof parsed.records !== 'object' || parsed.records === null) {
        throw new Error('Invalid state structure');
      }
      const normalized = {
        habits: parsed.habits.map(normalizeHabit),
        records: parsed.records
      };
      const result = applyOneTimeMigrations(normalized);
      if (result.changed) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(result.state));
        } catch {
          // Ignore storage error
        }
      }
      return result.state;
    } catch {
      return {
        habits: DEFAULT_HABITS.map((h) => ({ ...h, alarm: { ...h.alarm } })),
        records: {}
      };
    }
  }

  function loadAlarmMeta() {
    try {
      const raw = localStorage.getItem(ALARM_META_KEY);
      if (!raw) return { lastTriggered: {}, snoozedUntil: {} };
      const parsed = JSON.parse(raw);
      return {
        lastTriggered: parsed && typeof parsed.lastTriggered === 'object' ? parsed.lastTriggered : {},
        snoozedUntil: parsed && typeof parsed.snoozedUntil === 'object' ? parsed.snoozedUntil : {}
      };
    } catch {
      return { lastTriggered: {}, snoozedUntil: {} };
    }
  }

  let state = loadState();
  let alarmMeta = loadAlarmMeta();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage quota exceeded — could not save changes.');
    }
  }

  function saveAlarmMeta() {
    try {
      localStorage.setItem(ALARM_META_KEY, JSON.stringify(alarmMeta));
    } catch {
      // Ignore storage error
    }
  }

  function getInitialWeekIndex() {
    const idx = YEAR_WEEKS.findIndex((week) =>
      week.some((d) => toDateKey(d) === TODAY_KEY)
    );
    return idx >= 0 ? idx : 0;
  }

  function getInitialMonthIndex() {
    return TODAY.getFullYear() === YEAR ? TODAY.getMonth() : 0;
  }

  function getDayOfYear(date) {
    const startUtc = Date.UTC(date.getFullYear(), 0, 0);
    const todayUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    return Math.floor((todayUtc - startUtc) / 86400000);
  }

  function getTodayQuoteIndex(date = TODAY) {
    const day = getDayOfYear(date);
    return Math.abs(day - 1) % DAILY_QUOTES.length;
  }

  const ui = {
    view: 'week',
    weekIndex: getInitialWeekIndex(),
    monthIndex: getInitialMonthIndex(),
    quoteIndex: getTodayQuoteIndex(TODAY),
    heatmapHabitId: 'all',
    selectedPreset: THEME_PRESETS[3],
    selectedIcon: ICON_OPTIONS[3],
    detailDateKey: null,
    pendingConfirm: null,
    lastDeleted: null,
    activeAlarm: null // { habitId, isTest, habitName, icon, color, gradient, timeLabel }
  };

  /* ------------------------------------------------------------------------
     Record & Streak Computations
     ------------------------------------------------------------------------ */
  function isDone(dateKey, habitId) {
    return Boolean(state.records[dateKey] && state.records[dateKey][habitId]);
  }

  function countDoneOnDate(dateKey) {
    const day = state.records[dateKey];
    if (!day) return 0;
    let count = 0;
    for (const h of state.habits) {
      if (day[h.id]) count++;
    }
    return count;
  }

  function toggleRecord(dateKey, habitId, sourceEl = null) {
    if (!state.records[dateKey]) {
      state.records[dateKey] = {};
    }
    const wasDone = Boolean(state.records[dateKey][habitId]);
    let nowDone = false;

    if (wasDone) {
      delete state.records[dateKey][habitId];
      if (Object.keys(state.records[dateKey]).length === 0) {
        delete state.records[dateKey];
      }
    } else {
      state.records[dateKey][habitId] = true;
      nowDone = true;
      // Clear any snooze if completed today
      if (dateKey === TODAY_KEY && alarmMeta.snoozedUntil[habitId]) {
        delete alarmMeta.snoozedUntil[habitId];
        saveAlarmMeta();
      }
    }

    saveState();
    renderAll();

    // Confetti celebration when completing a habit
    if (nowDone) {
      const doneCount = countDoneOnDate(dateKey);
      const total = state.habits.length;
      const allDoneNow = dateKey === TODAY_KEY && total > 0 && doneCount === total;
      const habit = state.habits.find((h) => h.id === habitId);

      if (allDoneNow) {
        launchConfetti({ big: true });
        showToast('All habits completed for today! Amazing consistency! 🎉');
      } else {
        launchConfetti({
          big: false,
          originEl: sourceEl,
          accentColor: habit ? habit.color : null
        });
      }
    }
  }

  function getLevel(done, total) {
    if (total <= 0 || done <= 0) return 0;
    const ratio = done / total;
    if (ratio >= 1) return 4;
    if (ratio >= 0.67) return 3;
    if (ratio >= 0.34) return 2;
    return 1;
  }

  function getHabitStreaks(habitId) {
    let current = 0;
    let cursor = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
    if (!isDone(toDateKey(cursor), habitId)) {
      cursor = addDays(cursor, -1);
    }
    while (isDone(toDateKey(cursor), habitId)) {
      current++;
      cursor = addDays(cursor, -1);
    }

    let longest = 0;
    let run = 0;
    let total2027 = 0;
    for (const d of YEAR_DAYS) {
      if (isDone(toDateKey(d), habitId)) {
        run++;
        total2027++;
        if (run > longest) longest = run;
      } else {
        run = 0;
      }
    }

    return { current, longest, total2027 };
  }

  function getWeekStats(weekIndex) {
    const days = YEAR_WEEKS[weekIndex];
    const inYearDays = days.filter((d) => d.getFullYear() === YEAR);
    const possible = inYearDays.length * state.habits.length;
    let done = 0;
    for (const d of inYearDays) {
      done += countDoneOnDate(toDateKey(d));
    }
    const pct = possible > 0 ? Math.round((done / possible) * 100) : 0;
    return { done, possible, pct, daysInYear: inYearDays.length };
  }

  function getMonthStats(monthIndex) {
    const count = daysInMonth(YEAR, monthIndex);
    const possible = count * state.habits.length;
    let done = 0;
    for (let day = 1; day <= count; day++) {
      const key = `${YEAR}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      done += countDoneOnDate(key);
    }
    const pct = possible > 0 ? Math.round((done / possible) * 100) : 0;
    return { done, possible, pct };
  }

  function getYearStats() {
    const possible = YEAR_DAYS.length * state.habits.length;
    let done = 0;
    for (const d of YEAR_DAYS) {
      done += countDoneOnDate(toDateKey(d));
    }
    const pct = possible > 0 ? Math.round((done / possible) * 100) : 0;
    return { done, possible, pct };
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    homeView: document.getElementById('homeView'),
    dashboardShell: document.getElementById('dashboardShell'),
    homeDateTimePill: document.getElementById('homeDateTimePill'),
    homeThemeToggle: document.getElementById('homeThemeToggle'),
    homeSeasonBadge: document.getElementById('homeSeasonBadge'),
    homeQuotesGrid: document.getElementById('homeQuotesGrid'),
    proceedToCheckinBtn: document.getElementById('proceedToCheckinBtn'),
    homeProgressHint: document.getElementById('homeProgressHint'),
    goHomeBtn: document.getElementById('goHomeBtn'),

    confettiCanvas: document.getElementById('confettiCanvas'),

    quoteCardShell: document.getElementById('quoteCardShell'),
    quoteDayTag: document.getElementById('quoteDayTag'),
    quoteContent: document.getElementById('quoteContent'),
    quoteTitle: document.getElementById('quoteTitle'),
    quoteAuthor: document.getElementById('quoteAuthor'),
    quoteBody: document.getElementById('quoteBody'),
    quoteDots: document.getElementById('quoteDots'),
    prevQuoteBtn: document.getElementById('prevQuoteBtn'),
    nextQuoteBtn: document.getElementById('nextQuoteBtn'),

    alarmBanner: document.getElementById('alarmBanner'),
    alarmBannerGlow: document.getElementById('alarmBannerGlow'),
    alarmBannerIcon: document.getElementById('alarmBannerIcon'),
    alarmBannerTag: document.getElementById('alarmBannerTag'),
    alarmBannerTitle: document.getElementById('alarmBannerTitle'),
    alarmBannerSubtitle: document.getElementById('alarmBannerSubtitle'),
    alarmDoneBtn: document.getElementById('alarmDoneBtn'),
    alarmDoneLabel: document.getElementById('alarmDoneLabel'),
    alarmSnoozeBtn: document.getElementById('alarmSnoozeBtn'),
    alarmDismissBtn: document.getElementById('alarmDismissBtn'),

    headerSubtitle: document.getElementById('headerSubtitle'),
    liveClockPill: document.getElementById('liveClockPill'),
    nextAlarmPill: document.getElementById('nextAlarmPill'),
    nextAlarmText: document.getElementById('nextAlarmText'),
    todayDatePill: document.getElementById('todayDatePill'),
    themeToggle: document.getElementById('themeToggle'),
    openAddHabitBtn: document.getElementById('openAddHabitBtn'),
    addHabitSecondaryBtn: document.getElementById('addHabitSecondaryBtn'),

    requestNotifyBtn: document.getElementById('requestNotifyBtn'),
    notifyBtnText: document.getElementById('notifyBtnText'),
    testAlarmBtn: document.getElementById('testAlarmBtn'),
    habitsSection: document.getElementById('habitsSection'),

    seasonBadge: document.getElementById('seasonBadge'),
    checkinSubtitle: document.getElementById('checkinSubtitle'),
    checkinCount: document.getElementById('checkinCount'),
    checkinProgressBar: document.getElementById('checkinProgressBar'),
    checkinGrid: document.getElementById('checkinGrid'),

    weekStatLabel: document.getElementById('weekStatLabel'),
    weekStatMeta: document.getElementById('weekStatMeta'),
    weekStatPct: document.getElementById('weekStatPct'),
    weekStatBar: document.getElementById('weekStatBar'),

    monthStatLabel: document.getElementById('monthStatLabel'),
    monthStatMeta: document.getElementById('monthStatMeta'),
    monthStatPct: document.getElementById('monthStatPct'),
    monthStatBar: document.getElementById('monthStatBar'),

    yearStatMeta: document.getElementById('yearStatMeta'),
    yearStatPct: document.getElementById('yearStatPct'),
    yearStatBar: document.getElementById('yearStatBar'),

    bestStreakHabit: document.getElementById('bestStreakHabit'),
    bestStreakValue: document.getElementById('bestStreakValue'),
    totalLoggedMeta: document.getElementById('totalLoggedMeta'),

    viewNav: document.getElementById('viewNav'),
    weekTable: document.getElementById('weekTable'),
    monthPills: document.getElementById('monthPills'),
    monthLegend: document.getElementById('monthLegend'),
    calendarGrid: document.getElementById('calendarGrid'),
    heatmapFilters: document.getElementById('heatmapFilters'),
    heatmapBoard: document.getElementById('heatmapBoard'),
    heatmapSummary: document.getElementById('heatmapSummary'),
    heatmapTooltip: document.getElementById('heatmapTooltip'),

    habitsGrid: document.getElementById('habitsGrid'),

    exportDataBtn: document.getElementById('exportDataBtn'),
    importDataInput: document.getElementById('importDataInput'),
    resetDataBtn: document.getElementById('resetDataBtn'),

    addHabitModal: document.getElementById('addHabitModal'),
    addHabitForm: document.getElementById('addHabitForm'),
    habitNameInput: document.getElementById('habitNameInput'),
    habitSubtitleInput: document.getElementById('habitSubtitleInput'),
    habitAlarmToggle: document.getElementById('habitAlarmToggle'),
    habitAlarmTime: document.getElementById('habitAlarmTime'),
    colorPicker: document.getElementById('colorPicker'),
    iconPicker: document.getElementById('iconPicker'),

    dayDetailModal: document.getElementById('dayDetailModal'),
    dayDetailTitle: document.getElementById('dayDetailTitle'),
    dayDetailSubtitle: document.getElementById('dayDetailSubtitle'),
    dayDetailList: document.getElementById('dayDetailList'),
    dayMarkAllBtn: document.getElementById('dayMarkAllBtn'),

    confirmModal: document.getElementById('confirmModal'),
    confirmTitle: document.getElementById('confirmTitle'),
    confirmMessage: document.getElementById('confirmMessage'),
    confirmActionBtn: document.getElementById('confirmActionBtn'),

    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    toastUndoBtn: document.getElementById('toastUndoBtn')
  };

  /* ------------------------------------------------------------------------
     Confetti Burst Engine (Pure Canvas, Zero Dependencies)
     ------------------------------------------------------------------------ */
  const confettiCtx = el.confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let confettiRaf = null;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resizeConfettiCanvas() {
    el.confettiCanvas.width = window.innerWidth;
    el.confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfettiCanvas);
  resizeConfettiCanvas();

  function launchConfetti({ big = false, originEl = null, accentColor = null } = {}) {
    if (prefersReducedMotion || !confettiCtx) return;

    const palette = big
      ? ['#10b981', '#06b6d4', '#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#facc15']
      : [accentColor || '#10b981', '#06b6d4', '#818cf8', '#f59e0b', '#f472b6', '#ffffff'];

    const spawnBurst = (x, y, count, speedMin, speedMax) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (big ? 1.65 : 1.35);
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        confettiParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (big ? 2.5 : 1.2),
          size: 5 + Math.random() * (big ? 5 : 4),
          color: palette[Math.floor(Math.random() * palette.length)],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          life: 1,
          decay: (big ? 0.0085 : 0.015) + Math.random() * 0.006,
          shape: Math.random() > 0.35 ? 'rect' : 'circle'
        });
      }
    };

    if (big) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      spawnBurst(w * 0.22, h * 0.62, 55, 6, 13);
      spawnBurst(w * 0.78, h * 0.62, 55, 6, 13);
      spawnBurst(w * 0.5, h * 0.42, 45, 5, 11);
    } else if (originEl && typeof originEl.getBoundingClientRect === 'function') {
      const rect = originEl.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26, 3.8, 8.2);
    } else {
      spawnBurst(window.innerWidth / 2, window.innerHeight * 0.35, 30, 4, 8.5);
    }

    if (!confettiRaf) {
      confettiRaf = requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    confettiCtx.clearRect(0, 0, el.confettiCanvas.width, el.confettiCanvas.height);

    confettiParticles = confettiParticles.filter((p) => p.life > 0.02);
    for (const p of confettiParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28; // gravity
      p.vx *= 0.985;
      p.rot += p.vrot;
      p.life -= p.decay;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      if (p.shape === 'rect') {
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      } else {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        confettiCtx.fill();
      }
      confettiCtx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(stepConfetti);
    } else {
      confettiRaf = null;
      confettiCtx.clearRect(0, 0, el.confettiCanvas.width, el.confettiCanvas.height);
    }
  }

  /* ------------------------------------------------------------------------
     Web Audio API Chime & Built-in Alarm System
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let chimeInterval = null;
  let chimeCount = 0;

  function ensureAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  // Unlock AudioContext on first user interaction
  ['pointerdown', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, () => {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
    }, { passive: true });
  });

  function playChimeOnce() {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Pleasant rising major arpeggio: C5 -> E5 -> G5 -> C6 with warm soft bell tail
    const notes = [
      { freq: 523.25, start: 0.00, dur: 0.42, vol: 0.14 },
      { freq: 659.25, start: 0.14, dur: 0.42, vol: 0.13 },
      { freq: 783.99, start: 0.28, dur: 0.48, vol: 0.13 },
      { freq: 1046.50, start: 0.44, dur: 0.72, vol: 0.12 }
    ];

    for (const n of notes) {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(n.freq * 2, now + n.start);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.22, now + n.start);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(n.vol, now + n.start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + n.start);
      overtone.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.05);
      overtone.stop(now + n.start + n.dur + 0.05);
    }
  }

  function startChimeLoop() {
    stopChimeLoop();
    chimeCount = 0;
    playChimeOnce();
    chimeCount++;
    chimeInterval = setInterval(() => {
      if (chimeCount >= 5) {
        stopChimeLoop();
        return;
      }
      playChimeOnce();
      chimeCount++;
    }, 3600);
  }

  function stopChimeLoop() {
    if (chimeInterval) {
      clearInterval(chimeInterval);
      chimeInterval = null;
    }
  }

  function updateNotificationButton() {
    if (!('Notification' in window)) {
      el.notifyBtnText.textContent = 'Alerts N/A';
      el.requestNotifyBtn.disabled = true;
      el.requestNotifyBtn.classList.remove('btn-enabled', 'btn-blocked');
      return;
    }
    const perm = Notification.permission;
    el.requestNotifyBtn.disabled = false;
    el.requestNotifyBtn.classList.remove('btn-enabled', 'btn-blocked');
    if (perm === 'granted') {
      el.notifyBtnText.textContent = 'Alerts On';
      el.requestNotifyBtn.classList.add('btn-enabled');
    } else if (perm === 'denied') {
      el.notifyBtnText.textContent = 'Alerts Blocked';
      el.requestNotifyBtn.classList.add('btn-blocked');
    } else {
      el.notifyBtnText.textContent = 'Enable Alerts';
    }
  }

  function sendDesktopNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      const note = new Notification(title, {
        body,
        tag: `habit-2027-${Date.now()}`
      });
      note.onclick = () => {
        window.focus();
        note.close();
      };
    } catch {
      // Ignore notification errors in restricted contexts
    }
  }

  function triggerAlarmBanner(habit, { isTest = false, timeLabel = null } = {}) {
    const label = timeLabel || formatTime12h(habit.alarm?.time || '09:00');
    ui.activeAlarm = {
      habitId: habit.id,
      isTest,
      habitName: habit.name,
      icon: habit.icon,
      color: habit.color,
      gradient: habit.gradient,
      timeLabel: label
    };

    el.alarmBanner.style.setProperty('--alarm-color', habit.color);
    el.alarmBanner.style.setProperty('--alarm-gradient', habit.gradient);
    el.alarmBannerTag.textContent = isTest ? 'Test Alarm Preview' : `Scheduled Reminder · ${label}`;
    el.alarmBannerTitle.textContent = `Time for ${habit.icon} ${habit.name}!`;
    el.alarmBannerSubtitle.textContent = isTest
      ? 'Your sound chime & notification system are working!'
      : 'Mark it done now or snooze for 10 minutes.';
    el.alarmDoneLabel.textContent = isTest ? 'Got it' : 'Done';
    el.alarmBanner.classList.remove('hidden');

    startChimeLoop();
    sendDesktopNotification(
      isTest ? `Test Alarm: ${habit.name}` : `Time for ${habit.name}!`,
      isTest
        ? 'Your Nitya alarm chime & desktop alerts are ready.'
        : `${label} reminder — keep your 2027 streak alive!`
    );
  }

  function hideAlarmBanner() {
    stopChimeLoop();
    ui.activeAlarm = null;
    el.alarmBanner.classList.add('hidden');
  }

  function getNextUpcomingAlarm(now) {
    const candidates = [];

    for (const h of state.habits) {
      // Check active snooze first
      const snoozeMs = alarmMeta.snoozedUntil[h.id];
      if (snoozeMs && snoozeMs > now.getTime()) {
        const diffMs = snoozeMs - now.getTime();
        candidates.push({
          habit: h,
          diffMs,
          isSnoozed: true,
          label: `Snoozed · ${Math.ceil(diffMs / 60000)}m`
        });
        continue;
      }

      if (!h.alarm || !h.alarm.enabled || !h.alarm.time) continue;
      const [hh, mm] = h.alarm.time.split(':').map(Number);
      if (Number.isNaN(hh) || Number.isNaN(mm)) continue;

      const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
      if (target <= now) {
        // Already passed today — schedule for tomorrow
        target.setDate(target.getDate() + 1);
      } else if (isDone(TODAY_KEY, h.id)) {
        // Already completed today — show tomorrow's occurrence
        target.setDate(target.getDate() + 1);
      }

      const diffMs = target.getTime() - now.getTime();
      candidates.push({
        habit: h,
        diffMs,
        isSnoozed: false,
        label: `${formatTime12h(h.alarm.time)} · ${h.name}`
      });
    }

    if (candidates.length === 0) return null;
    candidates.sort((a, b) => a.diffMs - b.diffMs);
    return candidates[0];
  }

  function updateClockAndAlarms() {
    const now = new Date();
    const clockText = formatClockTime(now);
    el.liveClockPill.textContent = clockText;
    if (el.homeDateTimePill) {
      const dateStr = now.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      el.homeDateTimePill.textContent = `${dateStr} · ${clockText}`;
    }

    // Handle midnight day rollover smoothly
    const newTodayKey = toDateKey(now);
    if (newTodayKey !== TODAY_KEY) {
      TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      TODAY_KEY = newTodayKey;
      ui.quoteIndex = getTodayQuoteIndex(TODAY);
      renderAll();
    }

    const hhmm = formatHHMM(now);
    const triggerStamp = `${TODAY_KEY} ${hhmm}`;
    const nowMs = now.getTime();

    // 1. Check expired snoozes
    let metaDirty = false;
    for (const h of state.habits) {
      const snoozeMs = alarmMeta.snoozedUntil[h.id];
      if (snoozeMs && nowMs >= snoozeMs) {
        delete alarmMeta.snoozedUntil[h.id];
        metaDirty = true;
        if (!isDone(TODAY_KEY, h.id)) {
          triggerAlarmBanner(h, { isTest: false, timeLabel: 'Snoozed Reminder' });
        }
        renderHabitCards();
      }
    }

    // 2. Check scheduled daily alarms (only trigger once per minute, skip if completed today)
    for (const h of state.habits) {
      if (!h.alarm || !h.alarm.enabled || !h.alarm.time) continue;
      if (h.alarm.time === hhmm && alarmMeta.lastTriggered[h.id] !== triggerStamp) {
        alarmMeta.lastTriggered[h.id] = triggerStamp;
        metaDirty = true;
        if (!isDone(TODAY_KEY, h.id)) {
          triggerAlarmBanner(h, { isTest: false, timeLabel: formatTime12h(h.alarm.time) });
        }
      }
    }

    if (metaDirty) saveAlarmMeta();

    // Update header Next Alarm pill
    const next = getNextUpcomingAlarm(now);
    if (!next) {
      el.nextAlarmText.textContent = 'No alarms';
      el.nextAlarmPill.classList.remove('has-snooze');
    } else {
      el.nextAlarmText.textContent = next.label;
      el.nextAlarmPill.classList.toggle('has-snooze', next.isSnoozed);
    }
  }

  /* ------------------------------------------------------------------------
     Rendering Functions
     ------------------------------------------------------------------------ */
  function renderHeader() {
    el.todayDatePill.textContent = TODAY.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const jan1 = new Date(YEAR, 0, 1);
    const diffDays = Math.ceil((jan1 - TODAY) / 86400000);
    if (TODAY.getFullYear() < YEAR && diffDays > 0) {
      el.headerSubtitle.textContent = `Daily rhythm. Steady peace. · ${diffDays}d to 2027`;
      el.seasonBadge.textContent = `Pre-2027 · T-${diffDays}d`;
      el.seasonBadge.classList.remove('hidden');
    } else if (TODAY.getFullYear() > YEAR) {
      el.headerSubtitle.textContent = 'Daily rhythm. Steady peace. · 2027 Archive';
      el.seasonBadge.textContent = '2027 Archive';
      el.seasonBadge.classList.remove('hidden');
    } else {
      const dayOfYear = Math.floor((TODAY - jan1) / 86400000) + 1;
      el.headerSubtitle.textContent = `Daily rhythm. Steady peace. · Day ${dayOfYear}/365`;
      el.seasonBadge.classList.add('hidden');
    }
  }

  function renderCheckin() {
    el.checkinSubtitle.textContent = `Quick one-click toggle for ${formatFullDate(TODAY)}`;

    const total = state.habits.length;
    const done = countDoneOnDate(TODAY_KEY);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    el.checkinCount.textContent = `${done} / ${total} done`;
    el.checkinProgressBar.style.width = `${pct}%`;

    if (total === 0) {
      el.checkinGrid.innerHTML = `
        <div class="empty-state">
          <p>No habits yet. Add your first habit to start checking in daily.</p>
          <button type="button" class="btn btn-primary btn-sm" data-open-add>+ Add Habit</button>
        </div>
      `;
      return;
    }

    el.checkinGrid.innerHTML = state.habits.map((habit) => {
      const checked = isDone(TODAY_KEY, habit.id);
      const { current } = getHabitStreaks(habit.id);
      return `
        <button type="button"
          class="checkin-pill ${checked ? 'done' : ''}"
          style="--habit-color: ${escapeHtml(habit.color)}; --habit-gradient: ${escapeHtml(habit.gradient)};"
          data-toggle-date="${TODAY_KEY}"
          data-toggle-habit="${escapeHtml(habit.id)}"
          aria-pressed="${checked}">
          <span class="checkin-check">${CHECK_SVG}</span>
          <span class="checkin-info">
            <span class="checkin-name" title="${escapeHtml(habit.name)}">${escapeHtml(habit.icon)} ${escapeHtml(habit.name)}</span>
            ${habit.subtitle ? `<span class="checkin-sub" title="${escapeHtml(habit.subtitle)}">${escapeHtml(habit.subtitle)}</span>` : ''}
          </span>
          <span class="checkin-streak" title="Current streak">🔥 ${current}d</span>
        </button>
      `;
    }).join('');
  }

  function renderStats() {
    const isCurrentWeek = YEAR_WEEKS[ui.weekIndex].some((d) => toDateKey(d) === TODAY_KEY);
    const week = getWeekStats(ui.weekIndex);
    el.weekStatLabel.textContent = isCurrentWeek ? 'This Week' : `Week ${ui.weekIndex + 1}`;
    el.weekStatMeta.textContent = `${week.done} / ${week.possible}`;
    el.weekStatPct.textContent = `${week.pct}%`;
    el.weekStatBar.style.width = `${week.pct}%`;

    const isCurrentMonth = TODAY.getFullYear() === YEAR && TODAY.getMonth() === ui.monthIndex;
    const month = getMonthStats(ui.monthIndex);
    el.monthStatLabel.textContent = isCurrentMonth ? 'This Month' : MONTH_NAMES[ui.monthIndex];
    el.monthStatMeta.textContent = `${month.done} / ${month.possible}`;
    el.monthStatPct.textContent = `${month.pct}%`;
    el.monthStatBar.style.width = `${month.pct}%`;

    const year = getYearStats();
    el.yearStatMeta.textContent = `${year.done} / ${year.possible}`;
    el.yearStatPct.textContent = `${year.pct}%`;
    el.yearStatBar.style.width = `${year.pct}%`;

    let bestVal = 0;
    let bestName = '—';
    for (const h of state.habits) {
      const s = getHabitStreaks(h.id);
      if (s.longest > bestVal) {
        bestVal = s.longest;
        bestName = h.name;
      }
    }
    el.bestStreakValue.textContent = String(bestVal);
    el.bestStreakHabit.textContent = bestVal > 0 ? bestName : '—';
    el.totalLoggedMeta.textContent = `${year.done} check-in${year.done === 1 ? '' : 's'} logged in 2027`;
  }

  function renderViewNav() {
    if (ui.view === 'week') {
      const week = YEAR_WEEKS[ui.weekIndex];
      const first = week[0];
      const last = week[6];
      const range = `${formatShortDate(first)} – ${formatShortDate(last)}`;
      const isStart = ui.weekIndex === 0;
      const isEnd = ui.weekIndex === YEAR_WEEKS.length - 1;
      const jumpIdx = getInitialWeekIndex();
      const showJump = ui.weekIndex !== jumpIdx;

      el.viewNav.innerHTML = `
        ${showJump ? `<button type="button" class="nav-sub-btn" id="jumpTodayWeek">${TODAY.getFullYear() === YEAR ? 'Today' : 'Week 1'}</button>` : ''}
        <button type="button" class="icon-btn icon-btn-sm" id="prevWeekBtn" aria-label="Previous week" ${isStart ? 'disabled' : ''}>${PREV_SVG}</button>
        <span class="nav-range-label">Wk ${ui.weekIndex + 1} · ${range}</span>
        <button type="button" class="icon-btn icon-btn-sm" id="nextWeekBtn" aria-label="Next week" ${isEnd ? 'disabled' : ''}>${NEXT_SVG}</button>
      `;

      document.getElementById('prevWeekBtn')?.addEventListener('click', () => {
        if (ui.weekIndex > 0) {
          ui.weekIndex--;
          renderAll();
        }
      });
      document.getElementById('nextWeekBtn')?.addEventListener('click', () => {
        if (ui.weekIndex < YEAR_WEEKS.length - 1) {
          ui.weekIndex++;
          renderAll();
        }
      });
      document.getElementById('jumpTodayWeek')?.addEventListener('click', () => {
        ui.weekIndex = jumpIdx;
        renderAll();
      });
    } else if (ui.view === 'month') {
      const isStart = ui.monthIndex === 0;
      const isEnd = ui.monthIndex === 11;
      const jumpIdx = getInitialMonthIndex();
      const showJump = ui.monthIndex !== jumpIdx;

      el.viewNav.innerHTML = `
        ${showJump ? `<button type="button" class="nav-sub-btn" id="jumpTodayMonth">${TODAY.getFullYear() === YEAR ? 'This Month' : 'Jan 2027'}</button>` : ''}
        <button type="button" class="icon-btn icon-btn-sm" id="prevMonthBtn" aria-label="Previous month" ${isStart ? 'disabled' : ''}>${PREV_SVG}</button>
        <span class="nav-range-label">${MONTH_NAMES[ui.monthIndex]} ${YEAR}</span>
        <button type="button" class="icon-btn icon-btn-sm" id="nextMonthBtn" aria-label="Next month" ${isEnd ? 'disabled' : ''}>${NEXT_SVG}</button>
      `;

      document.getElementById('prevMonthBtn')?.addEventListener('click', () => {
        if (ui.monthIndex > 0) {
          ui.monthIndex--;
          renderAll();
        }
      });
      document.getElementById('nextMonthBtn')?.addEventListener('click', () => {
        if (ui.monthIndex < 11) {
          ui.monthIndex++;
          renderAll();
        }
      });
      document.getElementById('jumpTodayMonth')?.addEventListener('click', () => {
        ui.monthIndex = jumpIdx;
        renderAll();
      });
    } else {
      el.viewNav.innerHTML = `<span class="nav-range-label">Jan 1 – Dec 31, ${YEAR}</span>`;
    }
  }

  function renderWeekView() {
    const days = YEAR_WEEKS[ui.weekIndex];
    const headerCells = days.map((d, idx) => {
      const key = toDateKey(d);
      const isToday = key === TODAY_KEY;
      const isOutside = d.getFullYear() !== YEAR;
      return `
        <th class="${isToday ? 'is-today' : ''} ${isOutside ? 'is-outside' : ''}" scope="col">
          <div class="day-col-head">
            <span class="day-col-name">${DAY_SHORT[idx]}</span>
            <span class="day-col-num" title="${escapeHtml(formatFullDate(d))}">${d.getDate()}</span>
          </div>
        </th>
      `;
    }).join('');

    if (state.habits.length === 0) {
      el.weekTable.innerHTML = `
        <thead>
          <tr>
            <th class="col-habit" scope="col">Habit</th>
            ${headerCells}
            <th class="col-rate" scope="col">Week</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="9" style="padding: 28px; color: var(--text-muted);">
              No habits added yet. Click <strong>New Habit</strong> to begin tracking.
            </td>
          </tr>
        </tbody>
      `;
      return;
    }

    const rows = state.habits.map((habit) => {
      let inYearTotal = 0;
      let inYearDone = 0;

      const dayCells = days.map((d) => {
        const key = toDateKey(d);
        const isOutside = d.getFullYear() !== YEAR;
        const checked = isDone(key, habit.id);
        if (!isOutside) {
          inYearTotal++;
          if (checked) inYearDone++;
        }
        return `
          <td class="${isOutside ? 'is-outside' : ''}">
            <button type="button"
              class="cell-toggle ${checked ? 'checked' : ''}"
              style="--habit-color: ${escapeHtml(habit.color)}; --habit-gradient: ${escapeHtml(habit.gradient)};"
              data-toggle-date="${key}"
              data-toggle-habit="${escapeHtml(habit.id)}"
              aria-label="${escapeHtml(habit.name)} on ${escapeHtml(formatFullDate(d))}"
              aria-pressed="${checked}">
              ${CHECK_SVG}
            </button>
          </td>
        `;
      }).join('');

      const rate = inYearTotal > 0 ? Math.round((inYearDone / inYearTotal) * 100) : 0;

      return `
        <tr>
          <td class="week-habit-cell">
            <div class="week-habit-wrap">
              <span class="habit-dot-badge" style="background: ${escapeHtml(habit.gradient)};"></span>
              <div>
                <div class="week-habit-name">${escapeHtml(habit.icon)} ${escapeHtml(habit.name)}</div>
                ${habit.subtitle ? `<div class="week-habit-sub">${escapeHtml(habit.subtitle)}</div>` : ''}
              </div>
            </div>
          </td>
          ${dayCells}
          <td class="week-rate-cell" title="${inYearDone} of ${inYearTotal} days in 2027">${rate}%</td>
        </tr>
      `;
    }).join('');

    el.weekTable.innerHTML = `
      <thead>
        <tr>
          <th class="col-habit" scope="col">Habit</th>
          ${headerCells}
          <th class="col-rate" scope="col">Week</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    `;
  }

  function renderMonthView() {
    el.monthPills.innerHTML = MONTH_SHORT.map((name, idx) => `
      <button type="button" class="month-pill ${idx === ui.monthIndex ? 'active' : ''}" data-month="${idx}">
        ${name}
      </button>
    `).join('');

    el.monthLegend.innerHTML = state.habits.map((h) => `
      <span class="legend-item">
        <span class="habit-dot-badge" style="background: ${escapeHtml(h.gradient)};"></span>
        <span>${escapeHtml(h.name)}</span>
      </span>
    `).join('');

    const firstDay = new Date(YEAR, ui.monthIndex, 1);
    const leadingBlanks = getMonDayIndex(firstDay);
    const totalDays = daysInMonth(YEAR, ui.monthIndex);
    const maxDots = 5;

    let html = '';
    for (let i = 0; i < leadingBlanks; i++) {
      html += `<div class="cal-cell-empty" aria-hidden="true"></div>`;
    }

    for (let day = 1; day <= totalDays; day++) {
      const key = `${YEAR}-${String(ui.monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = key === TODAY_KEY;
      const done = countDoneOnDate(key);
      const total = state.habits.length;
      const level = getLevel(done, total);

      const visibleHabits = state.habits.slice(0, maxDots);
      const overflow = total > maxDots ? total - maxDots : 0;

      const dots = visibleHabits.map((h) => {
        const checked = isDone(key, h.id);
        return `<span class="cal-dot ${checked ? 'done' : ''}" style="${checked ? `background: ${escapeHtml(h.gradient)};` : ''}" title="${escapeHtml(h.name)}: ${checked ? 'Done' : 'Missed'}"></span>`;
      }).join('');

      html += `
        <button type="button"
          class="cal-cell lv-${level} ${isToday ? 'is-today' : ''}"
          data-open-day="${key}"
          aria-label="${MONTH_NAMES[ui.monthIndex]} ${day}, ${YEAR}: ${done} of ${total} habits completed">
          <div class="cal-cell-top">
            <span class="cal-day-num">${day}</span>
            ${total > 0 ? `<span class="cal-ratio">${done}/${total}</span>` : ''}
          </div>
          <div class="cal-dots">
            ${dots}
            ${overflow > 0 ? `<span class="cal-more">+${overflow}</span>` : ''}
          </div>
        </button>
      `;
    }

    el.calendarGrid.innerHTML = html;
  }

  function renderHeatmapView() {
    if (ui.heatmapHabitId !== 'all' && !state.habits.some((h) => h.id === ui.heatmapHabitId)) {
      ui.heatmapHabitId = 'all';
    }

    el.heatmapFilters.innerHTML = [
      `<button type="button" class="filter-pill ${ui.heatmapHabitId === 'all' ? 'active' : ''}" data-hm-filter="all">All Habits</button>`,
      ...state.habits.map((h) => `
        <button type="button" class="filter-pill ${ui.heatmapHabitId === h.id ? 'active' : ''}" data-hm-filter="${escapeHtml(h.id)}">
          <span class="habit-dot-badge" style="background: ${escapeHtml(h.gradient)};"></span>
          <span>${escapeHtml(h.name)}</span>
        </button>
      `)
    ].join('');

    const activeHabit = ui.heatmapHabitId !== 'all'
      ? state.habits.find((h) => h.id === ui.heatmapHabitId)
      : null;

    const monthPositions = new Map();
    YEAR_WEEKS.forEach((week, colIdx) => {
      for (const d of week) {
        if (d.getFullYear() === YEAR && d.getDate() === 1) {
          monthPositions.set(colIdx, MONTH_SHORT[d.getMonth()]);
        }
      }
    });

    const monthLabelsHtml = YEAR_WEEKS.map((_, colIdx) => {
      const label = monthPositions.get(colIdx) || '';
      return `<span class="hm-month-label">${label}</span>`;
    }).join('');

    const weekdayLabelsHtml = `
      <span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span></span>
    `;

    let activeDaysCount = 0;
    let perfectDaysCount = 0;

    const cellsHtml = [];
    for (const week of YEAR_WEEKS) {
      for (const d of week) {
        if (d.getFullYear() !== YEAR) {
          cellsHtml.push(`<span class="hm-cell empty" aria-hidden="true"></span>`);
          continue;
        }
        const key = toDateKey(d);
        let level = 0;
        let inlineStyle = '';

        if (activeHabit) {
          const checked = isDone(key, activeHabit.id);
          if (checked) {
            level = 4;
            activeDaysCount++;
            perfectDaysCount++;
            inlineStyle = `style="background: ${escapeHtml(activeHabit.gradient)};"`;
          }
        } else {
          const done = countDoneOnDate(key);
          const total = state.habits.length;
          level = getLevel(done, total);
          if (done > 0) activeDaysCount++;
          if (total > 0 && done === total) perfectDaysCount++;
        }

        cellsHtml.push(`
          <button type="button"
            class="hm-cell hm-lv-${level}"
            ${inlineStyle}
            data-hm-date="${key}"
            data-open-day="${key}"
            aria-label="${escapeHtml(formatFullDate(d))}"></button>
        `);
      }
    }

    el.heatmapBoard.innerHTML = `
      <div class="hm-months">${monthLabelsHtml}</div>
      <div class="hm-weekdays" aria-hidden="true">${weekdayLabelsHtml}</div>
      <div class="hm-grid">${cellsHtml.join('')}</div>
    `;

    if (activeHabit) {
      el.heatmapSummary.innerHTML = `
        <span><strong>${activeDaysCount}</strong> / 365 days completed for <strong>${escapeHtml(activeHabit.name)}</strong> (${Math.round((activeDaysCount / 365) * 100)}%)</span>
        <span>Click any square to edit that day</span>
      `;
    } else {
      el.heatmapSummary.innerHTML = `
        <span><strong>${activeDaysCount}</strong> active days · <strong>${perfectDaysCount}</strong> perfect (100%) days out of 365</span>
        <span>Click any square to edit that day</span>
      `;
    }
  }

  function renderHabitCards() {
    if (state.habits.length === 0) {
      el.habitsGrid.innerHTML = `
        <div class="empty-state">
          <p>Create a habit like Gym, Coding, or Meditation to track streaks and alarms across 2027.</p>
          <button type="button" class="btn btn-primary btn-sm" data-open-add>+ Add Custom Habit</button>
        </div>
      `;
      return;
    }

    const nowMs = Date.now();

    el.habitsGrid.innerHTML = state.habits.map((habit) => {
      const { current, longest, total2027 } = getHabitStreaks(habit.id);
      const pct = Math.round((total2027 / YEAR_DAYS.length) * 100);
      const alarmEnabled = Boolean(habit.alarm && habit.alarm.enabled);
      const alarmTime = (habit.alarm && habit.alarm.time) || '09:00';
      const snoozeMs = alarmMeta.snoozedUntil[habit.id];
      const isSnoozed = Boolean(snoozeMs && snoozeMs > nowMs);

      const statusText = isSnoozed
        ? `Snoozed · ${Math.ceil((snoozeMs - nowMs) / 60000)}m left`
        : alarmEnabled
          ? `Daily at ${formatTime12h(alarmTime)}`
          : 'Alarm off';

      return `
        <article class="habit-card" style="--habit-color: ${escapeHtml(habit.color)}; --habit-gradient: ${escapeHtml(habit.gradient)};">
          <div class="habit-card-top">
            <div class="habit-identity">
              <div class="habit-icon-box" aria-hidden="true">${escapeHtml(habit.icon)}</div>
              <div style="min-width: 0;">
                <h3 class="habit-title" title="${escapeHtml(habit.name)}">${escapeHtml(habit.name)}</h3>
                <p class="habit-sub" title="${escapeHtml(habit.subtitle || 'Daily habit')}">${escapeHtml(habit.subtitle || 'Daily habit')}</p>
              </div>
            </div>
            <button type="button"
              class="habit-delete-btn"
              data-delete-habit="${escapeHtml(habit.id)}"
              aria-label="Delete ${escapeHtml(habit.name)}"
              title="Delete habit">
              ${TRASH_SVG}
            </button>
          </div>

          <div class="streak-pair">
            <div class="streak-box">
              <div class="streak-box-label"><span>🔥</span> Current Streak</div>
              <div class="streak-box-val">${current}<span>day${current === 1 ? '' : 's'}</span></div>
            </div>
            <div class="streak-box">
              <div class="streak-box-label"><span>🏆</span> Longest (2027)</div>
              <div class="streak-box-val">${longest}<span>day${longest === 1 ? '' : 's'}</span></div>
            </div>
          </div>

          <div class="habit-alarm-box ${alarmEnabled || isSnoozed ? 'active' : ''}">
            <div class="habit-alarm-info">
              <span class="alarm-bell-dot">${BELL_SVG}</span>
              <div class="habit-alarm-meta">
                <span class="habit-alarm-label">Reminder</span>
                <span class="habit-alarm-status ${isSnoozed ? 'snoozed' : ''}">${escapeHtml(statusText)}</span>
              </div>
            </div>
            <div class="habit-alarm-controls">
              <input type="time"
                class="alarm-time-input"
                value="${escapeHtml(alarmTime)}"
                data-alarm-time="${escapeHtml(habit.id)}"
                aria-label="Reminder time for ${escapeHtml(habit.name)}" />
              <label class="switch" title="Toggle reminder alarm">
                <input type="checkbox"
                  data-alarm-toggle="${escapeHtml(habit.id)}"
                  ${alarmEnabled ? 'checked' : ''}
                  aria-label="Enable reminder for ${escapeHtml(habit.name)}" />
                <span class="switch-slider"></span>
              </label>
            </div>
          </div>

          <div class="habit-card-foot">
            <div class="habit-year-meta">
              <span>2027 Progress</span>
              <strong>${total2027} / 365 (${pct}%)</strong>
            </div>
            <div class="progress-track progress-track-sm" aria-hidden="true">
              <div class="progress-fill" style="width: ${pct}%; background: ${escapeHtml(habit.gradient)}; box-shadow: 0 0 12px -2px ${escapeHtml(habit.color)};"></div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderDayDetailModal() {
    if (!ui.detailDateKey) return;
    const date = parseDateKey(ui.detailDateKey);
    const total = state.habits.length;
    const done = countDoneOnDate(ui.detailDateKey);
    el.dayDetailTitle.textContent = formatFullDate(date);
    el.dayDetailSubtitle.textContent = `${done} of ${total} habit${total === 1 ? '' : 's'} completed`;

    const allDone = total > 0 && done === total;
    el.dayMarkAllBtn.textContent = allDone ? 'Clear day' : 'Mark all done';
    el.dayMarkAllBtn.disabled = total === 0;

    if (total === 0) {
      el.dayDetailList.innerHTML = `<p class="section-meta">No habits created yet.</p>`;
      return;
    }

    el.dayDetailList.innerHTML = state.habits.map((h) => {
      const checked = isDone(ui.detailDateKey, h.id);
      return `
        <button type="button"
          class="checkin-pill ${checked ? 'done' : ''}"
          style="--habit-color: ${escapeHtml(h.color)}; --habit-gradient: ${escapeHtml(h.gradient)}; width: 100%;"
          data-toggle-date="${ui.detailDateKey}"
          data-toggle-habit="${escapeHtml(h.id)}"
          aria-pressed="${checked}">
          <span class="checkin-check">${CHECK_SVG}</span>
          <span class="checkin-info">
            <span class="checkin-name">${escapeHtml(h.icon)} ${escapeHtml(h.name)}</span>
          </span>
        </button>
      `;
    }).join('');
  }

  function renderQuote(animate = false) {
    const quote = DAILY_QUOTES[ui.quoteIndex] || DAILY_QUOTES[0];
    const isTodayQuote = ui.quoteIndex === getTodayQuoteIndex(TODAY);

    el.quoteCardShell.style.setProperty('--quote-border', quote.border);
    el.quoteCardShell.style.setProperty('--quote-accent', quote.accent);
    el.quoteDayTag.textContent = isTodayQuote
      ? `Today · ${ui.quoteIndex + 1}/${DAILY_QUOTES.length}`
      : `${ui.quoteIndex + 1} / ${DAILY_QUOTES.length}`;
    el.quoteTitle.textContent = quote.title;
    el.quoteAuthor.textContent = `— ${quote.author}`;
    el.quoteBody.textContent = `"${quote.text}"`;

    el.quoteDots.innerHTML = DAILY_QUOTES.map((q, idx) => `
      <button type="button"
        class="quote-dot ${idx === ui.quoteIndex ? 'active' : ''}"
        data-quote-idx="${idx}"
        role="tab"
        aria-selected="${idx === ui.quoteIndex}"
        aria-label="Show quote ${idx + 1}: ${escapeHtml(q.title)}"></button>
    `).join('');

    if (animate) {
      el.quoteContent.classList.remove('quote-animate');
      void el.quoteContent.offsetWidth;
      el.quoteContent.classList.add('quote-animate');
    }
  }

  function renderHomeView() {
    if (!el.homeQuotesGrid) return;

    const jan1 = new Date(YEAR, 0, 1);
    const diffDays = Math.ceil((jan1 - TODAY) / 86400000);
    if (el.homeSeasonBadge) {
      if (TODAY.getFullYear() < YEAR && diffDays > 0) {
        el.homeSeasonBadge.textContent = `2027 Habit & Streak Tracker · ${diffDays} day${diffDays === 1 ? '' : 's'} to 2027`;
      } else if (TODAY.getFullYear() > YEAR) {
        el.homeSeasonBadge.textContent = '2027 Year-in-Review Archive';
      } else {
        const dayOfYear = getDayOfYear(TODAY);
        el.homeSeasonBadge.textContent = `Day ${dayOfYear} of 365 · 2027`;
      }
    }

    el.homeQuotesGrid.innerHTML = DAILY_QUOTES.map((q, idx) => `
      <article class="home-quote-card" style="--hq-border: ${escapeHtml(q.border)}; --hq-accent: ${escapeHtml(q.accent)};">
        <div class="home-quote-inner">
          <div class="home-quote-head">
            <span class="home-quote-num">0${idx + 1}</span>
            <span class="home-quote-mark" aria-hidden="true">“</span>
          </div>
          <h2 class="home-quote-title">${escapeHtml(q.title)}</h2>
          <p class="home-quote-text">${escapeHtml(q.text)}</p>
          <p class="home-quote-author">— ${escapeHtml(q.author)}</p>
        </div>
      </article>
    `).join('');

    if (el.homeProgressHint) {
      const total = state.habits.length;
      const done = countDoneOnDate(TODAY_KEY);
      if (total === 0) {
        el.homeProgressHint.textContent = 'Add your first habit inside to begin tracking';
      } else if (done === total) {
        el.homeProgressHint.textContent = `All ${total} habits completed today 🎉`;
      } else {
        el.homeProgressHint.textContent = `${done} of ${total} habits checked in today`;
      }
    }
  }

  function showHomeView() {
    hideTooltip();
    el.dashboardShell.classList.add('hidden');
    el.dashboardShell.classList.remove('screen-enter');
    el.homeView.classList.remove('hidden');
    renderHomeView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showDashboardView() {
    ensureAudioContext();
    el.homeView.classList.add('hidden');
    el.dashboardShell.classList.remove('hidden');
    el.dashboardShell.classList.remove('screen-enter');
    void el.dashboardShell.offsetWidth;
    el.dashboardShell.classList.add('screen-enter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAll() {
    renderHeader();
    renderHomeView();
    renderQuote(false);
    renderCheckin();
    renderStats();
    renderViewNav();
    renderWeekView();
    renderMonthView();
    renderHeatmapView();
    renderHabitCards();
    updateNotificationButton();
    if (!el.dayDetailModal.classList.contains('hidden')) {
      renderDayDetailModal();
    }
  }

  /* ------------------------------------------------------------------------
     Modals & Notifications
     ------------------------------------------------------------------------ */
  function openModal(modal) {
    modal.classList.remove('hidden');
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    if (modal === el.dayDetailModal) {
      ui.detailDateKey = null;
    }
    if (modal === el.confirmModal) {
      ui.pendingConfirm = null;
    }
  }

  function renderAddHabitPickers() {
    el.colorPicker.innerHTML = THEME_PRESETS.map((preset) => {
      const selected = preset.color === ui.selectedPreset.color;
      return `
        <button type="button"
          class="color-swatch ${selected ? 'selected' : ''}"
          style="background: ${preset.gradient};"
          data-pick-color="${preset.color}"
          aria-label="${preset.label}"
          title="${preset.label}"
          aria-checked="${selected}"
          role="radio"></button>
      `;
    }).join('');

    el.iconPicker.innerHTML = ICON_OPTIONS.map((icon) => `
      <button type="button"
        class="emoji-btn ${icon === ui.selectedIcon ? 'selected' : ''}"
        data-pick-icon="${icon}"
        aria-label="Icon ${icon}"
        aria-checked="${icon === ui.selectedIcon}"
        role="radio">${icon}</button>
    `).join('');
  }

  function openAddHabitModal() {
    el.addHabitForm.reset();
    const used = new Set(state.habits.map((h) => h.color.toLowerCase()));
    ui.selectedPreset = THEME_PRESETS.find((p) => !used.has(p.color.toLowerCase())) || THEME_PRESETS[0];
    ui.selectedIcon = ICON_OPTIONS[state.habits.length % ICON_OPTIONS.length];
    el.habitAlarmToggle.checked = false;
    el.habitAlarmTime.value = '09:00';
    renderAddHabitPickers();
    openModal(el.addHabitModal);
    setTimeout(() => el.habitNameInput.focus(), 40);
  }

  function openConfirm(title, message, actionLabel, onConfirm) {
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    el.confirmActionBtn.textContent = actionLabel;
    ui.pendingConfirm = onConfirm;
    openModal(el.confirmModal);
  }

  let toastTimer = null;
  function showToast(message, showUndo = false) {
    clearTimeout(toastTimer);
    el.toastMessage.textContent = message;
    el.toastUndoBtn.classList.toggle('hidden', !showUndo);
    el.toast.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      el.toast.classList.add('hidden');
      ui.lastDeleted = null;
    }, showUndo ? 5500 : 3200);
  }

  /* ------------------------------------------------------------------------
     Heatmap Tooltip
     ------------------------------------------------------------------------ */
  function showTooltip(target, dateKey) {
    const d = parseDateKey(dateKey);
    const done = countDoneOnDate(dateKey);
    const total = state.habits.length;

    const listHtml = state.habits.map((h) => {
      const checked = isDone(dateKey, h.id);
      return `
        <div class="tt-item ${checked ? '' : 'missed'}">
          <span class="habit-dot-badge" style="background: ${checked ? escapeHtml(h.gradient) : 'rgba(148,163,184,0.35)'}; width: 8px; height: 8px;"></span>
          <span>${escapeHtml(h.name)} — ${checked ? 'Done' : 'Missed'}</span>
        </div>
      `;
    }).join('');

    el.heatmapTooltip.innerHTML = `
      <div class="tt-date">${escapeHtml(formatFullDate(d))}</div>
      <div class="tt-summary">${done} of ${total} completed</div>
      <div class="tt-list">${listHtml}</div>
    `;
    el.heatmapTooltip.classList.remove('hidden');

    const rect = target.getBoundingClientRect();
    const ttRect = el.heatmapTooltip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - ttRect.width / 2;
    let top = rect.top - ttRect.height - 10;

    if (left < 10) left = 10;
    if (left + ttRect.width > window.innerWidth - 10) {
      left = window.innerWidth - ttRect.width - 10;
    }
    if (top < 10) {
      top = rect.bottom + 10;
    }

    el.heatmapTooltip.style.left = `${left}px`;
    el.heatmapTooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    el.heatmapTooltip.classList.add('hidden');
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  // Daily Wisdom & Quotes controls
  el.prevQuoteBtn.addEventListener('click', () => {
    ui.quoteIndex = (ui.quoteIndex - 1 + DAILY_QUOTES.length) % DAILY_QUOTES.length;
    renderQuote(true);
  });

  el.nextQuoteBtn.addEventListener('click', () => {
    ui.quoteIndex = (ui.quoteIndex + 1) % DAILY_QUOTES.length;
    renderQuote(true);
  });

  el.quoteDots.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-quote-idx]');
    if (!dot) return;
    const nextIdx = Number(dot.dataset.quoteIdx);
    if (!Number.isNaN(nextIdx) && nextIdx !== ui.quoteIndex) {
      ui.quoteIndex = nextIdx;
      renderQuote(true);
    }
  });

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage error
    }
  }

  // Home <-> Dashboard navigation
  el.proceedToCheckinBtn.addEventListener('click', showDashboardView);
  el.goHomeBtn.addEventListener('click', showHomeView);

  // Theme toggles (Home & Dashboard header)
  el.themeToggle.addEventListener('click', toggleTheme);
  el.homeThemeToggle.addEventListener('click', toggleTheme);

  // Next Alarm pill scrolls straight to Habits & Alarms section
  el.nextAlarmPill.addEventListener('click', () => {
    el.habitsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Browser Notification Permission Request
  el.requestNotifyBtn.addEventListener('click', async () => {
    ensureAudioContext();
    if (!('Notification' in window)) {
      showToast('Browser notifications are not supported in this browser.');
      return;
    }
    if (Notification.permission === 'granted') {
      showToast('Desktop notifications are already enabled!');
      sendDesktopNotification('Nitya', 'Alerts are active and ready to remind you!');
      return;
    }
    if (Notification.permission === 'denied') {
      showToast('Alerts are blocked — allow notifications in your browser site settings.');
      return;
    }
    try {
      const result = await Notification.requestPermission();
      updateNotificationButton();
      if (result === 'granted') {
        showToast('Desktop notifications enabled! 🔔');
        sendDesktopNotification('Nitya', 'You will now receive desktop alerts for habit alarms.');
      } else {
        showToast('Permission declined — in-app banner & chimes will still work.');
      }
    } catch {
      showToast('Could not request notification permission.');
    }
  });

  // Test Alarm Button
  el.testAlarmBtn.addEventListener('click', () => {
    ensureAudioContext();
    const targetHabit = state.habits[0] || DEFAULT_HABITS[0];
    triggerAlarmBanner(targetHabit, { isTest: true, timeLabel: 'Now' });
  });

  // Alarm Banner Controls
  el.alarmDoneBtn.addEventListener('click', () => {
    const active = ui.activeAlarm;
    hideAlarmBanner();
    if (!active) return;
    if (active.isTest) {
      launchConfetti({ big: false, accentColor: active.color });
      showToast('Alarm test complete — sound & alerts work great!');
      return;
    }
    if (!isDone(TODAY_KEY, active.habitId)) {
      toggleRecord(TODAY_KEY, active.habitId, null);
    } else {
      showToast(`${active.habitName} is already done today!`);
    }
  });

  el.alarmSnoozeBtn.addEventListener('click', () => {
    const active = ui.activeAlarm;
    hideAlarmBanner();
    if (!active) return;
    if (active.isTest) {
      showToast('Snooze preview — real alarms snooze for 10 minutes!');
      return;
    }
    alarmMeta.snoozedUntil[active.habitId] = Date.now() + 10 * 60 * 1000;
    saveAlarmMeta();
    renderHabitCards();
    updateClockAndAlarms();
    showToast(`Snoozed "${active.habitName}" for 10 minutes ⏰`);
  });

  el.alarmDismissBtn.addEventListener('click', hideAlarmBanner);

  // View tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextView = btn.dataset.view;
      if (ui.view === nextView) return;
      ui.view = nextView;
      document.querySelectorAll('.tab-btn').forEach((b) => {
        const active = b.dataset.view === nextView;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.view-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.id === `panel-${nextView}`);
      });
      hideTooltip();
      renderViewNav();
    });
  });

  // Open add habit modal
  el.openAddHabitBtn.addEventListener('click', openAddHabitModal);
  el.addHabitSecondaryBtn.addEventListener('click', openAddHabitModal);

  // Add habit form submit
  el.addHabitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.habitNameInput.value.trim();
    const subtitle = el.habitSubtitleInput.value.trim();
    if (!name) return;

    const id = `habit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    state.habits.push({
      id,
      name,
      subtitle,
      color: ui.selectedPreset.color,
      gradient: ui.selectedPreset.gradient,
      icon: ui.selectedIcon,
      alarm: {
        enabled: el.habitAlarmToggle.checked,
        time: el.habitAlarmTime.value || '09:00'
      }
    });
    saveState();
    closeModal(el.addHabitModal);
    renderAll();
    updateClockAndAlarms();
    showToast(`Added "${name}"`);
  });

  // Per-habit inline alarm time & toggle change handlers
  document.addEventListener('change', (e) => {
    const timeInput = e.target.closest('[data-alarm-time]');
    if (timeInput) {
      const habitId = timeInput.dataset.alarmTime;
      const habit = state.habits.find((h) => h.id === habitId);
      if (!habit) return;
      if (!habit.alarm) habit.alarm = { enabled: false, time: '09:00' };
      habit.alarm.time = timeInput.value || '09:00';
      // Clear previous trigger stamp so editing time to upcoming minute works immediately
      delete alarmMeta.lastTriggered[habitId];
      delete alarmMeta.snoozedUntil[habitId];
      saveState();
      saveAlarmMeta();
      renderHabitCards();
      updateClockAndAlarms();
      showToast(`Reminder for "${habit.name}" set to ${formatTime12h(habit.alarm.time)}`);
      return;
    }

    const alarmToggle = e.target.closest('[data-alarm-toggle]');
    if (alarmToggle) {
      ensureAudioContext();
      const habitId = alarmToggle.dataset.alarmToggle;
      const habit = state.habits.find((h) => h.id === habitId);
      if (!habit) return;
      if (!habit.alarm) habit.alarm = { enabled: false, time: '09:00' };
      habit.alarm.enabled = alarmToggle.checked;
      if (!alarmToggle.checked && alarmMeta.snoozedUntil[habitId]) {
        delete alarmMeta.snoozedUntil[habitId];
        saveAlarmMeta();
      }
      saveState();
      renderHabitCards();
      updateClockAndAlarms();
      showToast(
        alarmToggle.checked
          ? `Alarm ON for "${habit.name}" (${formatTime12h(habit.alarm.time)})`
          : `Alarm OFF for "${habit.name}"`
      );
    }
  });

  // Delegated click handler
  document.addEventListener('click', (e) => {
    const closeTarget = e.target.closest('[data-close-modal]');
    if (closeTarget) {
      const modal = document.getElementById(closeTarget.dataset.closeModal);
      if (modal) closeModal(modal);
      return;
    }

    if (e.target.classList.contains('modal-backdrop')) {
      closeModal(e.target);
      return;
    }

    if (e.target.closest('[data-open-add]')) {
      openAddHabitModal();
      return;
    }

    const colorBtn = e.target.closest('[data-pick-color]');
    if (colorBtn) {
      const found = THEME_PRESETS.find((p) => p.color === colorBtn.dataset.pickColor);
      if (found) ui.selectedPreset = found;
      renderAddHabitPickers();
      return;
    }

    const iconBtn = e.target.closest('[data-pick-icon]');
    if (iconBtn) {
      ui.selectedIcon = iconBtn.dataset.pickIcon;
      renderAddHabitPickers();
      return;
    }

    const toggleBtn = e.target.closest('[data-toggle-date][data-toggle-habit]');
    if (toggleBtn) {
      toggleRecord(toggleBtn.dataset.toggleDate, toggleBtn.dataset.toggleHabit, toggleBtn);
      return;
    }

    const monthBtn = e.target.closest('[data-month]');
    if (monthBtn) {
      ui.monthIndex = Number(monthBtn.dataset.month);
      renderAll();
      return;
    }

    const filterBtn = e.target.closest('[data-hm-filter]');
    if (filterBtn) {
      ui.heatmapHabitId = filterBtn.dataset.hmFilter;
      renderHeatmapView();
      return;
    }

    const dayBtn = e.target.closest('[data-open-day]');
    if (dayBtn) {
      hideTooltip();
      ui.detailDateKey = dayBtn.dataset.openDay;
      renderDayDetailModal();
      openModal(el.dayDetailModal);
      return;
    }

    const deleteBtn = e.target.closest('[data-delete-habit]');
    if (deleteBtn) {
      const habitId = deleteBtn.dataset.deleteHabit;
      const habit = state.habits.find((h) => h.id === habitId);
      if (!habit) return;
      openConfirm(
        'Delete habit?',
        `Remove "${habit.name}" and its logged check-ins from your tracker? You can undo right after deleting.`,
        'Delete',
        () => {
          const index = state.habits.findIndex((h) => h.id === habitId);
          if (index < 0) return;
          const removedDates = [];
          for (const dateKey of Object.keys(state.records)) {
            if (state.records[dateKey][habitId]) {
              removedDates.push(dateKey);
              delete state.records[dateKey][habitId];
              if (Object.keys(state.records[dateKey]).length === 0) {
                delete state.records[dateKey];
              }
            }
          }
          delete alarmMeta.snoozedUntil[habitId];
          delete alarmMeta.lastTriggered[habitId];
          saveAlarmMeta();
          state.habits.splice(index, 1);
          ui.lastDeleted = { habit, index, removedDates };
          saveState();
          renderAll();
          updateClockAndAlarms();
          showToast(`Deleted "${habit.name}"`, true);
        }
      );
    }
  });

  // Mark all / clear day inside Day Detail Modal
  el.dayMarkAllBtn.addEventListener('click', () => {
    if (!ui.detailDateKey || state.habits.length === 0) return;
    const allDone = countDoneOnDate(ui.detailDateKey) === state.habits.length;
    if (allDone) {
      delete state.records[ui.detailDateKey];
    } else {
      state.records[ui.detailDateKey] = {};
      for (const h of state.habits) {
        state.records[ui.detailDateKey][h.id] = true;
      }
      if (ui.detailDateKey === TODAY_KEY) {
        launchConfetti({ big: true });
        showToast('All habits completed for today! 🎉');
      }
    }
    saveState();
    renderAll();
  });

  // Confirm modal primary button
  el.confirmActionBtn.addEventListener('click', () => {
    const fn = ui.pendingConfirm;
    closeModal(el.confirmModal);
    if (typeof fn === 'function') fn();
  });

  // Undo delete toast
  el.toastUndoBtn.addEventListener('click', () => {
    if (!ui.lastDeleted) return;
    const { habit, index, removedDates } = ui.lastDeleted;
    state.habits.splice(index, 0, habit);
    for (const dateKey of removedDates) {
      if (!state.records[dateKey]) state.records[dateKey] = {};
      state.records[dateKey][habit.id] = true;
    }
    ui.lastDeleted = null;
    el.toast.classList.add('hidden');
    saveState();
    renderAll();
    updateClockAndAlarms();
    showToast(`Restored "${habit.name}"`);
  });

  // Heatmap tooltip hover / focus events
  el.heatmapBoard.addEventListener('mouseover', (e) => {
    const cell = e.target.closest('[data-hm-date]');
    if (cell) showTooltip(cell, cell.dataset.hmDate);
  });
  el.heatmapBoard.addEventListener('mouseout', (e) => {
    if (e.target.closest('[data-hm-date]')) hideTooltip();
  });
  el.heatmapBoard.addEventListener('focusin', (e) => {
    const cell = e.target.closest('[data-hm-date]');
    if (cell) showTooltip(cell, cell.dataset.hmDate);
  });
  el.heatmapBoard.addEventListener('focusout', (e) => {
    if (e.target.closest('[data-hm-date]')) hideTooltip();
  });

  // Escape key closes open modals or stops alarm banner
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (ui.activeAlarm) {
        hideAlarmBanner();
        return;
      }
      [el.addHabitModal, el.dayDetailModal, el.confirmModal].forEach((m) => {
        if (!m.classList.contains('hidden')) closeModal(m);
      });
      hideTooltip();
    }
  });

  // Export JSON
  el.exportDataBtn.addEventListener('click', () => {
    const payload = {
      app: 'nitya-2027-habit-tracker',
      exportedAt: new Date().toISOString(),
      habits: state.habits,
      records: state.records
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nitya-2027-backup-${TODAY_KEY}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON exported');
  });

  // Import JSON (supports older v1 backups cleanly)
  el.importDataInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.habits) || typeof parsed.records !== 'object' || parsed.records === null) {
          throw new Error('Invalid format');
        }
        state = {
          habits: parsed.habits.map(normalizeHabit),
          records: parsed.records
        };
        saveState();
        renderAll();
        updateClockAndAlarms();
        showToast('Backup imported successfully');
      } catch {
        showToast('Invalid JSON backup file');
      }
      el.importDataInput.value = '';
    };
    reader.readAsText(file);
  });

  // Reset Data
  el.resetDataBtn.addEventListener('click', () => {
    openConfirm(
      'Reset all tracker data?',
      'This will restore the 4 default habits (with default alarms) and clear all saved check-ins from your browser.',
      'Reset Everything',
      () => {
        state = {
          habits: DEFAULT_HABITS.map((h) => ({ ...h, alarm: { ...h.alarm } })),
          records: {}
        };
        alarmMeta = { lastTriggered: {}, snoozedUntil: {} };
        ui.heatmapHabitId = 'all';
        hideAlarmBanner();
        saveState();
        saveAlarmMeta();
        renderAll();
        updateClockAndAlarms();
        showToast('Tracker reset to defaults');
      }
    );
  });

  // Register lightweight Service Worker for offline PWA support (HTTPS or localhost only)
  if (
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // Silently ignore registration issues
      });
    });
  }

  // Initial render & start live clock + alarm engine
  renderAll();
  updateClockAndAlarms();
  setInterval(updateClockAndAlarms, 1000);
})();
