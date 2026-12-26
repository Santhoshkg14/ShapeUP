const PREFIX = 'shapeup_v2_';

export const STORAGE_KEYS = {
  USER: `${PREFIX}user`,
  USERS_DB: `${PREFIX}users_db`,
  WORKOUT_LOG: `${PREFIX}workout_log`,
  WEIGHT_HISTORY: `${PREFIX}weight_history`,
  GOAL: `${PREFIX}goal`,
  HABITS: `${PREFIX}habits`,
  WATER: `${PREFIX}water`,
  GROCERY: `${PREFIX}grocery`,
  BOOKINGS: `${PREFIX}bookings`,
  INQUIRIES: `${PREFIX}inquiries`,
  BMI_HISTORY: `${PREFIX}bmi_history`,
  NEWSLETTER: `${PREFIX}newsletter`,
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

export function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
}

export function getLastNDates(n = 7) {
  const dates = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const offset = d.getTimezoneOffset();
    const local = new Date(d.getTime() - offset * 60000);
    dates.push({
      iso: local.toISOString().slice(0, 10),
      dayShort: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      isToday: i === 0,
    });
  }
  return dates;
}

export function formatShortDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
