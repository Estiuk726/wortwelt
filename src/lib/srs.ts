/**
 * Spaced repetition built on FSRS (ts-fsrs). Cards are stored as JSON per user+word.
 * Learning status is derived from the FSRS state so it always reflects real recall history.
 */
import { fsrs, createEmptyCard, Rating, State, type Card, type Grade } from "ts-fsrs";

export type VocabStatus = "new" | "learning" | "review" | "difficult" | "mastered";
export type ReviewRating = "again" | "hard" | "good" | "easy";

const scheduler = fsrs({ request_retention: 0.9, maximum_interval: 365, enable_fuzz: true });

export interface StoredCard {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

export function newCard(now = new Date()): StoredCard {
  return serialize(createEmptyCard(now));
}

function serialize(c: Card): StoredCard {
  return {
    due: c.due.toISOString(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review?.toISOString(),
  };
}

function hydrate(s: StoredCard): Card {
  return {
    ...s,
    due: new Date(s.due),
    last_review: s.last_review ? new Date(s.last_review) : undefined,
    state: s.state as State,
  };
}

const RATING: Record<ReviewRating, Grade> = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy };

export function review(card: StoredCard, rating: ReviewRating, now = new Date()): StoredCard {
  const { card: next } = scheduler.next(hydrate(card), now, RATING[rating]);
  return serialize(next);
}

/** Preview the next interval for each rating – shown on the rating buttons. */
export function preview(card: StoredCard, now = new Date()): Record<ReviewRating, string> {
  const p = scheduler.repeat(hydrate(card), now);
  const fmt = (d: Date) => {
    const mins = Math.round((d.getTime() - now.getTime()) / 60000);
    if (mins < 60) return `${Math.max(1, mins)} min`;
    const h = Math.round(mins / 60);
    if (h < 24) return `${h} h`;
    const days = Math.round(h / 24);
    if (days < 30) return `${days} d`;
    return `${Math.round(days / 30)} mo`;
  };
  return {
    again: fmt(p[Rating.Again].card.due),
    hard: fmt(p[Rating.Hard].card.due),
    good: fmt(p[Rating.Good].card.due),
    easy: fmt(p[Rating.Easy].card.due),
  };
}

export function statusOf(card: StoredCard): VocabStatus {
  if (card.state === State.New) return "new";
  if (card.lapses >= 2 || card.difficulty >= 7.5) return "difficult";
  if (card.state === State.Review && card.stability >= 21) return "mastered";
  if (card.state === State.Review) return "review";
  return "learning";
}

export function isDue(card: StoredCard, now = new Date()): boolean {
  return new Date(card.due).getTime() <= now.getTime();
}
