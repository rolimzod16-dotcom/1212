// Scalable lesson content types for English Quest
// Supports 300+ lessons, CEFR levels A0-B2, checkpoints, exams, XP, streaks, multi-language content.

export type CEFRLevel = "A0" | "A1" | "A2" | "B1" | "B2";

export type LessonKind = "lesson" | "checkpoint" | "exam";

export type HookStep = {
  type: "hook";
  title: string;
  subtitle: string;
  words: string[];
};

export type LearnCardStep = {
  type: "learnCard";
  word: string;
  phonetic: string;
  translation: string;
  example: string;
};

export type ExamplesStep = {
  type: "examples";
  title: string;
  dialogue: Array<{ speaker: "A" | "B"; text: string }>;
};

export type PhraseMatchStep = {
  type: "phraseMatch";
  instruction: string;
  pairs: Array<{ left: string; right: string }>;
};

export type DialogueMatchStep = {
  type: "dialogueMatch";
  instruction: string;
  context: string;
  options: string[];
  correctIndex: number;
};

export type MultipleChoiceStep = {
  type: "multipleChoice";
  question: string;
  options: string[];
  correctIndex: number;
};

export type CompleteStep = { type: "complete" };

export type LessonStep =
  | HookStep
  | LearnCardStep
  | ExamplesStep
  | PhraseMatchStep
  | DialogueMatchStep
  | MultipleChoiceStep
  | CompleteStep;

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  xpReward: number;
  steps: LessonStep[];
  // New scalable fields (backwards compatible)
  level?: CEFRLevel;
  kind?: LessonKind; // default "lesson"
  language?: string; // taught language, e.g. "en". Supports future multi-target-language content.
}

export interface LevelInfo {
  id: CEFRLevel;
  name: string;
  description?: string;
  // lesson ids in order for this level (supports checkpoints/exams mixed in)
  lessonIds: string[];
}

export const LEVELS: Record<CEFRLevel, LevelInfo> = {
  A0: {
    id: "A0",
    name: "Foundations",
    description: "Basic greetings, introductions, and everyday essentials",
    lessonIds: ["lesson-1", "lesson-2", "lesson-3", "lesson-4", "lesson-5", "lesson-6"],
  },
  A1: { id: "A1", name: "Beginner", description: "Everyday situations and simple conversations", lessonIds: [] },
  A2: { id: "A2", name: "Elementary", description: "Travel, work, and social topics", lessonIds: [] },
  B1: { id: "B1", name: "Intermediate", description: "Complex topics, opinions, and fluency building", lessonIds: [] },
  B2: { id: "B2", name: "Upper Intermediate", description: "Advanced discussions, nuance, and exam prep", lessonIds: [] },
};

export function getLevelInfo(level: CEFRLevel): LevelInfo {
  return LEVELS[level];
}

export function getAllLevels(): LevelInfo[] {
  return Object.values(LEVELS);
}
