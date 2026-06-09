/* ---- Content data model (as specified in the brief) ---- */

export type Example = {
  id: string;
  lines: string[]; // 2 short spoken lines, e.g. ["A: ...", "B: ..."]
  linking?: string; // optional connected-speech tip, e.g. "hear-you → /ˈhɪərjə/"
};

export type Phrase = {
  id: string;
  phrase: string; // English phrase shown as the headword
  coreConcept: string; // SIMPLE English explanation (concept, not translation)
  vietContext: string; // ONE Vietnamese sentence describing the situation
  examples: Example[]; // EXACTLY 5 per phrase
};

export type Context = {
  id: string;
  title: string; // English title
  titleVi: string; // Vietnamese title
  phrases: Phrase[];
};

/* ---- App-internal types ---- */

export type Accent = "en-US" | "en-GB";
export type Theme = "dark" | "light";
export type Speed = 0.75 | 1;

/**
 * Native-language layer for the on-screen explanations (the situation
 * description and context subtitles). The core English content never changes.
 * "ja" is defined for future use; see src/i18n.ts to enable it.
 */
export type UiLang = "vi" | "ko" | "ja";

export type Settings = {
  accent: Accent;
  speed: Speed;
  theme: Theme;
  lang: UiLang;
};

export type Rating = "again" | "good" | "easy";

/** One Leitner SRS record per Example. */
export type SrsCard = {
  exampleId: string;
  box: number; // 1..5 (1 = seen soonest)
  due: number; // epoch ms when next due
  reps: number;
  lastRating?: Rating;
};

export type ProgressState = {
  cards: Record<string, SrsCard>;
  phrasesPracticed: string[]; // unique phrase ids ever revealed in a drill
  streak: number;
  lastActiveDay: string | null; // YYYY-MM-DD
  todayCount: number; // drill items completed today
  todayDay: string | null; // YYYY-MM-DD the count belongs to
};
