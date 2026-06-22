/**
 * Lesson Template — English Quest (A0+ expansion)
 *
 * HOW TO USE THIS TEMPLATE:
 * 1. Copy this file to ../lesson-4.ts (or next number)
 * 2. Rename the variable and update all fields
 * 3. Fill in realistic A0 (or higher) content
 * 4. Run the validator in development (see below)
 * 5. Register it in the barrel (data/lessons.ts) — see comments there
 *
 * IMPORTANT:
 * - Keep the same TypeScript shape so XP, progress, unlocking, and the lesson player continue to work automatically.
 * - Do not change existing lessons 1-3.
 * - id must be unique (e.g. "lesson-4").
 * - The final step MUST be { type: "complete" } so ProgressContext can award XP.
 * - xpReward: positive integer, typically 40-60 for A0 lessons.
 * - icon: must be a valid Feather icon name from @expo/vector-icons (see https://icons.expo.fyi or use common ones: book-open, message-circle, users, etc.)
 * - level: use "A0" for current expansion phase.
 * - kind: "lesson" for normal lessons. Use "checkpoint" or "exam" for milestones/exams (data model supports it; UI treats them as lessons for now).
 * - language: "en" for English-taught content (future multi-language support uses this field).
 *
 * SUPPORTED STEP TYPES (use in any order, but hook first is recommended):
 * - hook: intro screen with list of target words/phrases
 * - learnCard: flip card with word + phonetic + translation (meaning) + example
 * - examples: dialogue reading
 * - phraseMatch: matching exercise (drag/tap pairs)
 * - dialogueMatch: choose best response in context (MCQ with context bubble)
 * - multipleChoice: standard 4-option question
 * - complete: MUST be the last step — triggers XP award + progress save
 *
 * After editing:
 *   import { validateLesson } from "../validator";
 *   import myLesson from "./lesson-4";
 *   import { LESSONS } from "../lessons";
 *   const result = validateLesson(myLesson, LESSONS);
 *   if (!result.valid) console.warn(result.errors);
 */

import type { Lesson } from "../types";

const lesson: Lesson = {
  // REQUIRED: unique identifier. Use "lesson-N" for normal lessons.
  id: "lesson-4",

  // REQUIRED: short title shown in lists and headers.
  title: "Example Lesson Title",

  // REQUIRED: one-sentence description shown under the title.
  subtitle: "What the learner will be able to do after this lesson",

  // REQUIRED: Feather icon name (string). Keep consistent with existing lessons.
  icon: "book-open",

  // REQUIRED: positive integer XP awarded on completion.
  // Typical A0 range: 40-60. Higher levels may use 60-100.
  xpReward: 50,

  // RECOMMENDED: CEFR level. Use "A0" for the current expansion.
  // Other valid values: "A1", "A2", "B1", "B2"
  level: "A0",

  // RECOMMENDED: lesson kind. Defaults to "lesson".
  // "checkpoint" — milestone review lesson
  // "exam" — formal test (still uses same player UI for now)
  kind: "lesson",

  // RECOMMENDED: primary language being taught.
  // Use "en" for English content. Future lessons for other target languages use this field.
  language: "en",

  // REQUIRED: ordered list of interactive steps.
  // The player advances sequentially. The very last step must be of type "complete".
  steps: [
    // --- HOOK (recommended first step) ---
    // Shows a friendly intro + list of key language items the lesson will cover.
    {
      type: "hook",
      title: "Hook Title",
      subtitle: "Short explanation of what will be learned",
      words: [
        "Target phrase 1",
        "Target phrase 2",
        "Target word 3",
      ],
    },

    // --- LEARN CARD (core vocabulary presentation) ---
    // Flip card. Front = word/phonetic. Back = meaning (translation) + example sentence.
    // Repeat this step for each new item.
    {
      type: "learnCard",
      word: "Hello",
      phonetic: "/həˈloʊ/",
      translation: "A standard greeting used any time of day",
      example: "Hello! How are you?",
    },

    // --- EXAMPLES (dialogue / reading) ---
    // Present a short natural dialogue using the target language.
    {
      type: "examples",
      title: "Examples in context",
      dialogue: [
        { speaker: "A", text: "Hello! How are you today?" },
        { speaker: "B", text: "I'm fine, thank you. And you?" },
      ],
    },

    // --- MULTIPLE CHOICE (comprehension / form check) ---
    {
      type: "multipleChoice",
      question: "Which option is a correct greeting?",
      options: [
        "Goodbye!",
        "Hello!",
        "See you!",
        "Thanks!",
      ],
      correctIndex: 1,
    },

    // --- PHRASE MATCH (pairing / memory) ---
    {
      type: "phraseMatch",
      instruction: "Match each English phrase to its meaning",
      pairs: [
        { left: "Hello", right: "Standard greeting" },
        { left: "Thank you", right: "Express gratitude" },
      ],
    },

    // --- DIALOGUE MATCH (contextual response choice) ---
    {
      type: "dialogueMatch",
      instruction: "Choose the best response",
      context: "Maria: Hi! How are you?",
      options: [
        "Goodbye!",
        "Hi! I'm great, thanks!",
        "See you tomorrow.",
        "Yes, please.",
      ],
      correctIndex: 1,
    },

    // --- COMPLETE (MANDATORY LAST STEP) ---
    // Do not add any steps after this.
    // The LessonScreen detects this type and calls completeLesson(lesson.id, lesson.xpReward).
    { type: "complete" },
  ],
};

export default lesson;
