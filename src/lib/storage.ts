/**
 * localStorage persistence layer (Phase 1).
 *
 * PHASE 2 PLUG-IN POINT (Supabase sync):
 *   Keep these function signatures. Inside loadProgress()/saveProgress(),
 *   when FEATURES.cloudSync && user is signed in, read/write the same shape
 *   from a Supabase `progress` table instead of (or in addition to) localStorage.
 *   Components never touch storage directly — they go through useProgress/useSettings.
 */

const PREFIX = "reflexen.";

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage full / disabled — fail quietly in Phase 1 */
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* no-op */
  }
}

export const KEYS = {
  settings: "settings",
  progress: "progress",
  waitlist: "waitlist",
  payPoll: "payPoll",
} as const;
