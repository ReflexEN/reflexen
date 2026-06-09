/**
 * App-wide configuration.
 *
 * Change APP_NAME here to rename the product everywhere in one place.
 */
export const APP_NAME = "ReflexEN";

export const TAGLINE = "Hear it. Get it. No translation.";

/**
 * FEATURES — single source of truth for what is enabled.
 *
 * PHASE 2 PLUG-IN POINTS:
 *  - `gating`      → flip to `true` to start locking premium screens behind <Paywall>.
 *  - `mp3Audio`    → flip to `true` once pre-generated MP3s exist (see src/lib/speech.ts).
 *  - `cloudSync`   → flip to `true` once Supabase auth + progress sync is wired
 *                    (see src/lib/storage.ts plug-in comments).
 *  - `waitlist`    → email waitlist form on Home.
 *  - `payPoll`     → "Would you pay?" micro-poll on Home.
 */
export const FEATURES = {
  gating: false,
  mp3Audio: false,
  cloudSync: false,
  waitlist: true,
  payPoll: true,
} as const;

/**
 * PHASE 1: everyone is "premium" so nothing is locked. The <Paywall> wrapper
 * and FEATURES.gating are already wired, so Phase 2 is just: set isPremium from
 * real subscription state (Stripe/Supabase) and flip FEATURES.gating to true.
 */
export const isPremium = true;

/** Default daily goal (number of drill items). Used by Progress ring. */
export const DAILY_GOAL = 20;

/** Number of items in one Reflex Drill session. */
export const DRILL_SESSION_SIZE = 10;
