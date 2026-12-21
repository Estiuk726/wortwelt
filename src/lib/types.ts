import type { CefrLevel, Gender, MistakeCategory, SkillId } from "@/content/types";
import type { StoredCard, VocabStatus } from "./srs";

export type SkillLevel = "new" | "learning" | "weak" | "solid" | "mastered";

export interface SkillStat {
  attempts: number;
  correct: number;
  mastery: number; // 0..1 (Bayesian, recency-weighted)
  level: SkillLevel;
  recentAccuracy: number | null; // last 10
  previousAccuracy: number | null; // the 10 before
  lastAt: string | null;
  /** Median response time in ms over recent correct answers. */
  medianMs: number | null;
}

export interface CardView {
  wordId: string;
  status: VocabStatus;
  due: string;
  source: string;
  addedAt: string;
  note: string | null;
  custom: { de: string; gender?: Gender; plural?: string | null; en: string; example?: string; exampleEn?: string } | null;
  card: StoredCard;
}

export interface Insight {
  kind: "weak" | "improving" | "persistent" | "mastered" | "declining";
  skill: SkillId;
  title: string;
  detail: string;
}

export interface PlanItem {
  id: string;
  kind: "lesson" | "review" | "grammar" | "mistakes" | "listening" | "speaking" | "reading" | "writing";
  title: string;
  detail: string;
  minutes: number;
  href: string;
  done: boolean;
}

export interface DayStat {
  day: string;
  seconds: number;
  xp: number;
  lessons: number;
  reviews: number;
  exercises: number;
  listening: number;
  speaking: number;
  writing: number;
}

export interface JourneyStop {
  id: "grammar" | "vocabulary" | "listening" | "speaking" | "review";
  title: string;
  detail: string;
  done: number;
  target: number;
  href: string;
}

export interface Challenge {
  title: string;
  why: string;
  href: string;
  skill: SkillId | null;
}

export interface LearnerState {
  user: { id: string; name: string; email: string };
  profile: {
    level: CefrLevel;
    startLesson: string | null;
    dailyGoalMinutes: number;
    explanationLang: string;
    timezone: string;
    onboarded: boolean;
    xp: number;
    ttsRate: number;
    placement: PlacementResult | null;
  };
  lessons: Record<string, { status: "in_progress" | "completed"; bestScore: number; lastScore: number; attempts: number; bookmarked: boolean; completedAt: string | null }>;
  cards: CardView[];
  dueCount: number;
  skills: Partial<Record<SkillId, SkillStat>>;
  mistakes: {
    byCategory: Partial<Record<MistakeCategory, number>>;
    byCategoryPrev: Partial<Record<MistakeCategory, number>>;
    open: { exerciseId: string; skill: SkillId; category: MistakeCategory | null; lastAt: string; wrongCount: number }[];
    resolvedRecently: number;
  };
  insights: Insight[];
  today: DayStat & { goalMet: boolean };
  days: DayStat[]; // last 28 days, oldest first
  streak: { current: number; best: number };
  nextLessonId: string | null;
  plan: PlanItem[];
  /** Today's five practice stops, counted from today's real activity. */
  journey: JourneyStop[];
  /** One personalised recommendation with the reason behind it, or null if there isn't enough data. */
  challenge: Challenge | null;
  /** Words added to the deck per day over the last 28 days (oldest first). */
  wordsAdded: number[];
  achievements: { key: string; earnedAt: string }[];
  completions: { kind: string; ref: string; score: number | null; createdAt: string }[];
  totals: {
    lessonsCompleted: number;
    a1Completed: number;
    a1Total: number;
    a2Completed: number;
    a2Total: number;
    wordsKnown: number;
    wordsInReview: number;
    retention30d: number | null;
    reviews30d: number;
    grammarMastered: number;
    grammarTotal: number;
    listeningDone: number;
    speakingDone: number;
    writingDone: number;
    accuracy7d: number | null;
    accuracyPrev7d: number | null;
  };
  ai: { configured: boolean; model: string };
  mail: { configured: boolean };
}

export interface PlacementResult {
  a1: number;
  a2: number;
  estimated: "A0" | "A1" | "A2";
  strengths: SkillId[];
  weaknesses: SkillId[];
  startLesson: string;
  takenAt: string;
}

export interface AttemptResponse {
  correct: boolean;
  expected: string;
  note?: string;
  why?: string;
  category?: MistakeCategory;
  selfGradable?: boolean;
  checklist?: { label: string; ok: boolean }[];
  xp: number;
  addedWord?: string;
}
