/**
 * English Quest — Scalable Lesson Architecture (prepared for 300+ lessons)
 *
 * Lessons are now stored separately (one file per lesson) under ./lessons/
 * for easier maintenance, reviews, and future expansion across CEFR levels.
 *
 * - Supports A0 / A1 / A2 / B1 / B2
 * - Lesson metadata includes level, kind (lesson|checkpoint|exam), language
 * - XP / streaks / progress already supported via ProgressContext
 * - Backwards compatible: existing imports of LESSONS, findLesson, types continue to work
 *
 * === HOW TO ADD A NEW LESSON (SAFE REGISTRY PROCESS) ===
 * 1. Create a new file in ./lessons/ using the template:
 *      cp templates/lesson-template.ts lessons/lesson-4.ts
 *    Edit the copy: change id, title, subtitle, content, level, kind, language, xpReward, steps.
 *    Keep the exact same TypeScript interface (see types.ts).
 *
 * 2. Import the new lesson in this file (add one line below the existing imports):
 *      import lesson4 from "./lessons/lesson-4";
 *
 * 3. Add the imported lesson to the LESSONS array (in the desired play order):
 *      export const LESSONS: Lesson[] = [lesson1, lesson2, lesson3, lesson4];
 *    Order in this array controls unlock sequence and "next lesson" logic.
 *
 * 4. (Recommended) Update LEVELS in ./lessons/types.ts so the new lesson appears under the correct CEFR level:
 *      A0: {
 *        ...
 *        lessonIds: ["lesson-1", "lesson-2", "lesson-3", "lesson-4"],
 *      },
 *
 * 5. (Development only) Validate before committing:
 *      import { validateLesson } from "./lessons/validator";
 *      const result = validateLesson(lesson4, LESSONS);
 *      if (!result.valid) console.error(result.errors);
 *
 * NEVER edit lesson-1.ts / lesson-2.ts / lesson-3.ts.
 * NEVER change the order of existing lessons in the array unless you also update progress data handling.
 * The ProgressContext, Journey, Home, and Lesson player all consume the exported LESSONS array and helpers.
 */

export * from "./lessons/types";

// === LESSON REGISTRY ===
// Add new lessons by following the 4-step process documented in the header above.
// Only append new imports and array entries — do not remove or reorder existing ones.

// Import lessons stored separately (add new files here + to the array for 300+ scale)
import lesson1 from "./lessons/lesson-1";
import lesson2 from "./lessons/lesson-2";
import lesson3 from "./lessons/lesson-3";
import lesson4 from "./lessons/lesson-4";
import lesson5 from "./lessons/lesson-5";
import lesson6 from "./lessons/lesson-6";

import type { Lesson } from "./lessons/types";

export const LESSONS: Lesson[] = [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6];

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getLessonIndex(id: string): number {
  return LESSONS.findIndex((l) => l.id === id);
}

export const TOTAL_LESSONS = LESSONS.length;
export const TOTAL_XP = LESSONS.reduce((sum, l) => sum + l.xpReward, 0);

// Convenience re-exports for consumers that only need the array
export { default as lesson1 } from "./lessons/lesson-1";
export { default as lesson2 } from "./lessons/lesson-2";
export { default as lesson3 } from "./lessons/lesson-3";
export { default as lesson4 } from "./lessons/lesson-4";
export { default as lesson5 } from "./lessons/lesson-5";
export { default as lesson6 } from "./lessons/lesson-6";

// Development helper — re-exported for easy use from the template instructions.
// Only active in __DEV__. See ./lessons/validator.ts
export { validateLesson } from "./lessons/validator";
