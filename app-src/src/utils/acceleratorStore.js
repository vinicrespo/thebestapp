import { localDate } from './storage';
import { TOTAL_DAYS, LEVERS } from '../data/accelerator';

const LEGACY_KEY = 'alkalean_gut_progress';
const key = () => 'alkalean_accelerator_' + (localStorage.getItem('alkalean_email') || 'default');

const EMPTY = { setup: null, days: {}, checkins: {}, waist: [], lessons: [] };

export const loadAccelerator = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(key()));
    if (saved) return { ...EMPTY, ...saved };
  } catch { /* corrupted entry: start clean */ }

  // Customers from the first version keep their place in the 60 days
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY));
    if (legacy?.day > 1) {
      const days = {};
      for (let d = 1; d < legacy.day; d++) days[d] = { levers: {}, done: true, legacy: true };
      return { ...EMPTY, days };
    }
  } catch { /* no usable legacy data */ }
  return { ...EMPTY };
};

export const saveAccelerator = (state) => localStorage.setItem(key(), JSON.stringify(state));

export const leverCount = (day) => LEVERS.filter(l => day?.levers?.[l.id]).length;

export const getCurrentDay = (state) => {
  const today = localDate();
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const entry = state.days[d];
    if (!entry?.done || entry.date === today) return d;
  }
  return TOTAL_DAYS;
};

export const getStats = (state) => {
  const entries = Object.values(state.days);
  const done = entries.filter(d => d.done);
  const scored = entries.filter(d => !d.legacy && leverCount(d) > 0);
  return {
    daysDone: done.length,
    workouts: entries.filter(d => d.levers?.move).length,
    perfect: entries.filter(d => leverCount(d) === LEVERS.length).length,
    average: scored.length ? (scored.reduce((s, d) => s + leverCount(d), 0) / scored.length).toFixed(1) : '0',
  };
};
