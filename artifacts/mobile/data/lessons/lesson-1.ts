import type { Lesson } from "./types";

const lesson: Lesson = {
  id: "lesson-1",
  title: "Greetings",
  subtitle: "Say hello in English",
  icon: "hand-wave",
  xpReward: 50,
  level: "A0",
  kind: "lesson",
  language: "en",
  steps: [
    {
      type: "hook",
      title: "Say Hello!",
      subtitle: "Learn the most common English greetings",
      words: ["Hello", "Hi", "Good morning", "Goodbye", "Thank you"],
    },
    {
      type: "learnCard",
      word: "Hello",
      phonetic: "/həˈloʊ/",
      translation: "A standard greeting used any time of day",
      example: "Hello! How are you?",
    },
    {
      type: "learnCard",
      word: "Hi",
      phonetic: "/haɪ/",
      translation: "A casual, friendly greeting",
      example: "Hi! Nice to see you!",
    },
    {
      type: "learnCard",
      word: "Good morning",
      phonetic: "/ɡʊd ˈmɔːrnɪŋ/",
      translation: "A greeting used before noon",
      example: "Good morning! Did you sleep well?",
    },
    {
      type: "learnCard",
      word: "Goodbye",
      phonetic: "/ˌɡʊdˈbaɪ/",
      translation: "What you say when leaving someone",
      example: "Goodbye! See you tomorrow.",
    },
    {
      type: "learnCard",
      word: "Thank you",
      phonetic: "/ˈθæŋk juː/",
      translation: "How you express gratitude",
      example: "Thank you for your help!",
    },
    {
      type: "examples",
      title: "Greetings in action",
      dialogue: [
        { speaker: "A", text: "Good morning, Anna!" },
        { speaker: "B", text: "Good morning! How are you?" },
        { speaker: "A", text: "I'm great, thank you!" },
        { speaker: "B", text: "Goodbye! Have a nice day!" },
        { speaker: "A", text: "Goodbye! See you tomorrow!" },
      ],
    },
    {
      type: "multipleChoice",
      question: "Which greeting do you use before noon?",
      options: ["Good evening", "Good morning", "Goodbye", "Good night"],
      correctIndex: 1,
    },
    {
      type: "phraseMatch",
      instruction: "Match each word to its meaning",
      pairs: [
        { left: "Hello", right: "Standard greeting" },
        { left: "Hi", right: "Casual greeting" },
        { left: "Goodbye", right: "When you leave" },
        { left: "Thank you", right: "Express thanks" },
      ],
    },
    {
      type: "dialogueMatch",
      instruction: "Choose the correct response",
      context: "Maria: Hi! How are you?",
      options: [
        "Good morning, class!",
        "Hi! I'm fine, thanks!",
        "Goodbye!",
        "Yes, please.",
      ],
      correctIndex: 1,
    },
    { type: "complete" },
  ],
};

export default lesson;
