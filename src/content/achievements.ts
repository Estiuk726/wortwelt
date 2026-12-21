export interface AchievementDef {
  key: string;
  title: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { key: "first-lesson", title: "Erste Schritte", description: "Complete your first lesson." },
  { key: "lessons-10", title: "Auf dem Weg", description: "Complete 10 lessons." },
  { key: "lessons-30", title: "Fleißig", description: "Complete 30 lessons." },
  { key: "a1-complete", title: "A1 geschafft", description: "Complete every A1 lesson." },
  { key: "a2-complete", title: "A2 geschafft", description: "Complete every A2 lesson." },
  { key: "streak-3", title: "Drei Tage am Stück", description: "Study 3 days in a row." },
  { key: "streak-7", title: "Eine ganze Woche", description: "Study 7 days in a row." },
  { key: "streak-30", title: "Ein Monat Deutsch", description: "Study 30 days in a row." },
  { key: "words-50", title: "50 Wörter", description: "Know 50 words (in review or mastered)." },
  { key: "words-200", title: "200 Wörter", description: "Know 200 words." },
  { key: "reviews-100", title: "Wiederholung", description: "Complete 100 flashcard reviews." },
  { key: "first-writing", title: "Erster Text", description: "Submit your first writing task." },
  { key: "first-scenario", title: "Im echten Leben", description: "Finish a real-life scenario." },
  { key: "grammar-5", title: "Grammatik-Profi", description: "Reach a solid level in 5 grammar topics." },
  { key: "mistakes-10", title: "Aus Fehlern lernen", description: "Fix 10 earlier mistakes." },
];

export const ACHIEVEMENT_BY_KEY = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.key, a]));
