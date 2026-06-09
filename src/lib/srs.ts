import type { Rating, SrsCard } from "../types";

/**
 * Lightweight Leitner-box SRS.
 *  - 5 boxes. Higher box = longer wait.
 *  - Again → box 1, Good → +1 box, Easy → +2 boxes.
 */
const MAX_BOX = 5;

// Interval (in ms) before a card in each box becomes due again.
const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const BOX_INTERVALS: Record<number, number> = {
  1: 1 * MINUTE,
  2: 10 * MINUTE,
  3: 1 * HOUR,
  4: 1 * DAY,
  5: 3 * DAY,
};

export function newCard(exampleId: string, now = Date.now()): SrsCard {
  return { exampleId, box: 1, due: now, reps: 0 };
}

export function clampBox(box: number): number {
  return Math.max(1, Math.min(MAX_BOX, box));
}

export function applyRating(
  card: SrsCard,
  rating: Rating,
  now = Date.now(),
): SrsCard {
  let box = card.box;
  if (rating === "again") box = 1;
  else if (rating === "good") box = clampBox(card.box + 1);
  else box = clampBox(card.box + 2); // easy

  const interval = BOX_INTERVALS[box] ?? DAY;
  return {
    ...card,
    box,
    reps: card.reps + 1,
    lastRating: rating,
    due: now + interval,
  };
}

/** Is this card due for review now? */
export function isDue(card: SrsCard, now = Date.now()): boolean {
  return card.due <= now;
}
