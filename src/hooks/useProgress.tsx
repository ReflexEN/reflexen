import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProgressState, Rating } from "../types";
import { KEYS, readJSON, writeJSON } from "../lib/storage";
import { allExamples } from "../content";
import { applyRating, isDue, newCard } from "../lib/srs";
import { DAILY_GOAL } from "../config";

const EMPTY: ProgressState = {
  cards: {},
  phrasesPracticed: [],
  streak: 0,
  lastActiveDay: null,
  todayCount: 0,
  todayDay: null,
};

function todayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function dayDiff(a: string, b: string): number {
  const ms = new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime();
  return Math.round(ms / (24 * 60 * 60 * 1000));
}

type ProgressContextValue = {
  progress: ProgressState;
  /** Build a fresh drill queue of up to `size` example ids (due first, then new). */
  buildQueue: (size: number) => string[];
  /** Record a rating for an example; updates SRS + streak + daily count. */
  recordReview: (exampleId: string, phraseId: string, rating: Rating) => void;
  reset: () => void;
  dailyGoal: number;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() =>
    readJSON<ProgressState>(KEYS.progress, EMPTY),
  );

  // Roll the daily counter over at the start of a new day.
  useEffect(() => {
    const today = todayKey();
    if (progress.todayDay && progress.todayDay !== today) {
      setProgress((prev) => {
        const next = { ...prev, todayDay: today, todayCount: 0 };
        writeJSON(KEYS.progress, next);
        return next;
      });
    }
  }, [progress.todayDay]);

  const persist = useCallback((next: ProgressState) => {
    writeJSON(KEYS.progress, next);
    setProgress(next);
  }, []);

  const buildQueue = useCallback(
    (size: number): string[] => {
      const now = Date.now();
      const allIds = allExamples.map((e) => e.example.id);

      const due: string[] = [];
      const fresh: string[] = [];
      for (const id of allIds) {
        const card = progress.cards[id];
        if (!card) fresh.push(id);
        else if (isDue(card, now)) due.push(id);
      }

      // Due cards first (lowest box = most urgent), then never-seen cards.
      due.sort((a, b) => {
        const ca = progress.cards[a];
        const cb = progress.cards[b];
        return ca.due - cb.due || ca.box - cb.box;
      });
      shuffle(fresh);

      const queue = [...due, ...fresh].slice(0, size);
      // If we still have room (everything reviewed recently), top up with a shuffle.
      if (queue.length < size) {
        const remaining = allIds.filter((id) => !queue.includes(id));
        shuffle(remaining);
        queue.push(...remaining.slice(0, size - queue.length));
      }
      return queue;
    },
    [progress.cards],
  );

  const recordReview = useCallback(
    (exampleId: string, phraseId: string, rating: Rating) => {
      setProgress((prev) => {
        const now = Date.now();
        const today = todayKey();

        const card = prev.cards[exampleId] ?? newCard(exampleId, now);
        const updatedCard = applyRating(card, rating, now);

        // Streak: increment when the previous active day was yesterday,
        // keep when it's today, reset to 1 otherwise.
        let streak = prev.streak;
        if (prev.lastActiveDay === today) {
          streak = prev.streak || 1;
        } else if (prev.lastActiveDay && dayDiff(prev.lastActiveDay, today) === 1) {
          streak = prev.streak + 1;
        } else {
          streak = 1;
        }

        const todayCount =
          prev.todayDay === today ? prev.todayCount + 1 : 1;

        const phrasesPracticed = prev.phrasesPracticed.includes(phraseId)
          ? prev.phrasesPracticed
          : [...prev.phrasesPracticed, phraseId];

        const next: ProgressState = {
          ...prev,
          cards: { ...prev.cards, [exampleId]: updatedCard },
          phrasesPracticed,
          streak,
          lastActiveDay: today,
          todayCount,
          todayDay: today,
        };
        writeJSON(KEYS.progress, next);
        return next;
      });
    },
    [],
  );

  const reset = useCallback(() => {
    persist(EMPTY);
  }, [persist]);

  const value = useMemo(
    () => ({ progress, buildQueue, recordReview, reset, dailyGoal: DAILY_GOAL }),
    [progress, buildQueue, recordReview, reset],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}

function shuffle<T>(arr: T[]): void {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
