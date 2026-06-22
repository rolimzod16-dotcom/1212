/**
 * Lesson Validator (Development only)
 *
 * Usage:
 *   import { validateLesson } from "@/data/lessons/validator";
 *   import lesson from "./lesson-4";
 *   import { LESSONS } from "../lessons"; // the barrel
 *
 *   const result = validateLesson(lesson, LESSONS);
 *   if (!result.valid) {
 *     console.error("Invalid lesson:", result.errors);
 *   }
 *
 * This function is a no-op (always returns valid) in production builds.
 * Call it during development when authoring or importing new lessons.
 */

import type { Lesson } from "./types";

const VALID_LEVELS = ["A0", "A1", "A2", "B1", "B2"] as const;
const VALID_KINDS = ["lesson", "checkpoint", "exam"] as const;
const VALID_STEP_TYPES = ["hook", "learnCard", "examples", "phraseMatch", "dialogueMatch", "multipleChoice", "complete"] as const;

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateLesson(lesson: unknown, existingLessons: Lesson[] = []): ValidationResult {
  // Development only — silently succeed in production
  if (typeof __DEV__ !== "undefined" && !__DEV__) {
    return { valid: true, errors: [] };
  }

  const errors: string[] = [];

  if (!lesson || typeof lesson !== "object") {
    errors.push("Lesson must be a non-null object");
    return { valid: false, errors };
  }

  const l = lesson as Record<string, any>;

  // Required fields
  if (typeof l.id !== "string" || l.id.trim() === "") {
    errors.push("id is required and must be a non-empty string (e.g. 'lesson-4')");
  }
  if (typeof l.title !== "string" || l.title.trim() === "") {
    errors.push("title is required and must be a non-empty string");
  }
  if (typeof l.subtitle !== "string" || l.subtitle.trim() === "") {
    errors.push("subtitle is required and must be a non-empty string");
  }
  if (typeof l.icon !== "string" || l.icon.trim() === "") {
    errors.push("icon is required (use a valid @expo/vector-icons/Feather name, e.g. 'book-open')");
  }
  if (typeof l.xpReward !== "number" || !Number.isInteger(l.xpReward) || l.xpReward <= 0) {
    errors.push("xpReward is required and must be a positive integer (e.g. 50)");
  }
  if (!Array.isArray(l.steps) || l.steps.length === 0) {
    errors.push("steps is required and must be a non-empty array of step objects");
  }

  // Unique ID (when existing list provided)
  if (typeof l.id === "string" && existingLessons.some((ex) => ex.id === l.id)) {
    errors.push(`id "${l.id}" already exists in the registry`);
  }

  // Optional but validated fields
  if (l.level !== undefined && !VALID_LEVELS.includes(l.level)) {
    errors.push(`level must be one of: ${VALID_LEVELS.join(", ")} (or omit for default)`);
  }
  if (l.kind !== undefined && !VALID_KINDS.includes(l.kind)) {
    errors.push(`kind must be one of: ${VALID_KINDS.join(", ")} (defaults to "lesson")`);
  }
  if (l.language !== undefined && typeof l.language !== "string") {
    errors.push("language must be a string (e.g. 'en') if provided");
  }

  // Step structure validation
  if (Array.isArray(l.steps)) {
    let hasComplete = false;

    l.steps.forEach((step: any, index: number) => {
      if (!step || typeof step !== "object") {
        errors.push(`steps[${index}] must be an object`);
        return;
      }
      const stepType = step.type;
      if (typeof stepType !== "string" || !VALID_STEP_TYPES.includes(stepType as any)) {
        errors.push(`steps[${index}] has invalid or missing "type". Valid: ${VALID_STEP_TYPES.join(", ")}`);
        return;
      }

      switch (stepType) {
        case "hook":
          if (typeof step.title !== "string" || typeof step.subtitle !== "string" || !Array.isArray(step.words)) {
            errors.push(`steps[${index}] (hook): title, subtitle (strings) and words (string[]) are required`);
          }
          break;

        case "learnCard":
          if (
            typeof step.word !== "string" ||
            typeof step.phonetic !== "string" ||
            typeof step.translation !== "string" ||
            typeof step.example !== "string"
          ) {
            errors.push(`steps[${index}] (learnCard): word, phonetic, translation, example (all strings) are required`);
          }
          break;

        case "examples":
          if (typeof step.title !== "string" || !Array.isArray(step.dialogue)) {
            errors.push(`steps[${index}] (examples): title (string) and dialogue (array of {speaker: "A"|"B", text: string}) are required`);
          }
          break;

        case "phraseMatch":
          if (typeof step.instruction !== "string" || !Array.isArray(step.pairs)) {
            errors.push(`steps[${index}] (phraseMatch): instruction (string) and pairs (array of {left: string, right: string}) are required`);
          }
          break;

        case "dialogueMatch":
        case "multipleChoice":
          const qField = stepType === "dialogueMatch" ? "instruction" : "question";
          if (typeof step[qField] !== "string" || !Array.isArray(step.options) || typeof step.correctIndex !== "number") {
            errors.push(`steps[${index}] (${stepType}): ${qField} (string), options (string[]), correctIndex (number) are required`);
          } else if (step.correctIndex < 0 || step.correctIndex >= step.options.length) {
            errors.push(`steps[${index}] (${stepType}): correctIndex out of range for options array`);
          }
          break;

        case "complete":
          hasComplete = true;
          break;
      }
    });

    // Heuristic: lessons typically end with a complete step
    if (!hasComplete) {
      errors.push("steps should include a final { type: 'complete' } step (required for progress saving)");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
