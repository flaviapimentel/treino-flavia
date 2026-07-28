const KEYS = {
  sessions: "elan_sessions_v1",
  body: "elan_body_v1",
  goals: "elan_goals_v1"
};

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storageKeys = KEYS;
