const PROFILE_KEY = 'alkalean_profile_';
const PROGRESS_KEY = 'alkalean_progress_';
const JOURNAL_KEY = 'alkalean_journal_';
const HYDRATION_KEY = 'alkalean_hydration_';

const getCurrentEmail = () => {
    return localStorage.getItem('alkalean_email') || 'default';
};

// Local calendar day: toISOString() rolls over at 7-8pm in US time zones.
export const localDate = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const saveProfile = (data) => {
  localStorage.setItem(PROFILE_KEY + getCurrentEmail(), JSON.stringify(data));
};

export const getProfile = () => {
  const data = localStorage.getItem(PROFILE_KEY + getCurrentEmail());
  return data ? JSON.parse(data) : null;
};

export const saveProgress = (data) => {
  localStorage.setItem(PROGRESS_KEY + getCurrentEmail(), JSON.stringify(data));
};

const nextProtocolDay = (completedDays) => {
  for (let d = 1; d <= 30; d++) if (!completedDays.includes(d)) return d;
  return 30;
};

export const getProgress = () => {
  const data = localStorage.getItem(PROGRESS_KEY + getCurrentEmail());
  if (data) {
      const parsed = JSON.parse(data);
      if (!parsed.completedDays) parsed.completedDays = [];
      if (!parsed.dailyHabits) parsed.dailyHabits = { water: false, steps: false, supplements: false };
      if (!parsed.badges) parsed.badges = [];
      if (!parsed.phase) parsed.phase = 1;
      if (parsed.habitsDate !== localDate()) parsed.dailyHabits = { water: false, steps: false, supplements: false };
      parsed.currentDay = nextProtocolDay(parsed.completedDays);
      return parsed;
  }
  return {
    currentDay: 1,
    streak: 0,
    lastLoginDate: null,
    bodyLog: [],
    completedDays: [],
    dailyHabits: { water: false, steps: false, supplements: false },
    badges: [],
    phase: 1
  };
};

export const toggleDayCompletion = (day) => {
    const progress = getProgress();
    if (progress.completedDays.includes(day)) {
        progress.completedDays = progress.completedDays.filter(d => d !== day);
    } else {
        progress.completedDays.push(day);
        progress.lastLoginDate = new Date().toISOString();

    }

    const sorted = [...progress.completedDays].sort((a, b) => a - b);
    let streak = sorted.length > 0 ? 1 : 0;
    for (let i = sorted.length - 1; i > 0; i--) {
        if (sorted[i] - sorted[i-1] === 1) streak++;
        else break;
    }
    progress.streak = streak;
    checkBadges(progress);

    updatePhase(progress);
    saveProgress(progress);
    return progress;
};

const checkBadges = (progress) => {
    const badges = progress.badges || [];
    const count = progress.completedDays.length;

    const badgeDefs = [
        { id: 'first_day', condition: count >= 1 },
        { id: 'week_1', condition: count >= 7 },
        { id: 'streak_3', condition: progress.streak >= 3 },
        { id: 'streak_7', condition: progress.streak >= 7 },
        { id: 'streak_14', condition: progress.streak >= 14 },
        { id: 'half_way', condition: count >= 15 },
        { id: 'week_3', condition: count >= 21 },
        { id: 'complete', condition: count >= 30 },
    ];

    badgeDefs.forEach(b => {
        if (b.condition && !badges.includes(b.id)) {
            badges.push(b.id);
        }
    });

    progress.badges = badges;
};

const updatePhase = (progress) => {
    const count = progress.completedDays.length;
    if (count >= 22) progress.phase = 4;
    else if (count >= 15) progress.phase = 3;
    else if (count >= 8) progress.phase = 2;
    else progress.phase = 1;
};

export const saveDailyHabits = (habits) => {
    const progress = getProgress();
    progress.dailyHabits = habits;
    progress.habitsDate = localDate();
    saveProgress(progress);
};

export const getJournal = () => {
    const data = localStorage.getItem(JOURNAL_KEY + getCurrentEmail());
    return data ? JSON.parse(data) : [];
};

export const saveJournalEntry = (entry) => {
    const journal = getJournal();
    journal.unshift({ ...entry, date: new Date().toISOString() });
    localStorage.setItem(JOURNAL_KEY + getCurrentEmail(), JSON.stringify(journal));
};

export const getHydration = () => {
    const today = localDate();
    const data = localStorage.getItem(HYDRATION_KEY + getCurrentEmail());
    if (data) {
        const parsed = JSON.parse(data);
        if (parsed.date === today) return parsed;
    }
    return { date: today, glasses: 0 };
};

export const saveHydration = (glasses) => {
    const today = localDate();
    localStorage.setItem(HYDRATION_KEY + getCurrentEmail(), JSON.stringify({ date: today, glasses }));
};

export const hasSeenWelcome = () => {
    return localStorage.getItem('alkalean_welcomed_' + getCurrentEmail()) === 'true';
};

export const markWelcomeSeen = () => {
    localStorage.setItem('alkalean_welcomed_' + getCurrentEmail(), 'true');
};

const UNITS_KEY = 'alkalean_units';

export const getUnits = () => {
    return localStorage.getItem(UNITS_KEY) || 'imperial';
};

export const setUnits = (system) => {
    localStorage.setItem(UNITS_KEY, system);
};

export const switchUnits = (system) => {
    if (system === getUnits()) return;
    const convert = (v) => {
        if (v === '' || v == null || isNaN(v)) return v;
        const n = Number(system === 'metric' ? lbsToKg(Number(v)) : kgToLbs(Number(v)));
        // One decimal of rounding would turn 150 lbs into 149.9 after a round trip
        return system === 'imperial' && Math.abs(n - Math.round(n)) <= 0.11 ? Math.round(n) : n;
    };
    const profile = getProfile();
    if (profile) saveProfile({ ...profile, unitSystem: system, weight: convert(profile.weight), goalWeight: convert(profile.goalWeight) });
    const history = JSON.parse(localStorage.getItem('alkalean_weight_history') || '[]');
    localStorage.setItem('alkalean_weight_history', JSON.stringify(history.map(e => ({ ...e, weight: convert(e.weight) }))));
    setUnits(system);
};

export const lbsToKg = (lbs) => (lbs * 0.453592).toFixed(1);
export const kgToLbs = (kg) => (kg / 0.453592).toFixed(1);
export const ozToMl = (oz) => Math.round(oz * 29.5735);
export const mlToOz = (ml) => (ml / 29.5735).toFixed(1);

export const weightLabel = (system) => system === 'metric' ? 'kg' : 'lbs';
export const volumeLabel = (system) => system === 'metric' ? 'ml' : 'oz';

export const displayWeight = (lbs, system) => {
    if (system === 'metric') return lbsToKg(lbs);
    return Number(lbs).toFixed(1);
};

export const convertRecipeUnits = (text, system) => {
    if (system !== 'metric') return text;
    return text.replace(/(\d+(?:\.\d+)?)\s*oz\b/gi, (_, n) => `${ozToMl(Number(n))}ml`);
};
