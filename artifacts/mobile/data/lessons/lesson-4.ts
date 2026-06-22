import type { Lesson } from "./types";

const lesson: Lesson = {
  id: "lesson-4",
  title: "How Are You?",
  subtitle: "Ask and answer about how you feel",
  icon: "message-circle",
  xpReward: 50,
  level: "A0",
  kind: "lesson",
  language: "en",
  steps: [
    {
      type: "hook",
      title: "How Are You?",
      subtitle: "Learn to ask and answer about feelings",
      words: [
        "How are you?",
        "I'm fine.",
        "I'm good.",
        "Not bad.",
        "Great!",
        "I'm okay.",
      ],
    },
    {
      type: "learnCard",
      word: "How are you?",
      phonetic: "/haʊ ɑːr juː/",
      translation: "A common way to ask someone about their feelings or health",
      example: "Hello! How are you?",
    },
    {
      type: "learnCard",
      word: "I'm fine.",
      phonetic: "/aɪm faɪn/",
      translation: "A polite way to say you are okay",
      example: "I'm fine, thank you.",
    },
    {
      type: "learnCard",
      word: "I'm good.",
      phonetic: "/aɪm ɡʊd/",
      translation: "A positive way to say you feel well",
      example: "I'm good, how about you?",
    },
    {
      type: "learnCard",
      word: "Not bad.",
      phonetic: "/nɒt bæd/",
      translation: "A way to say things are okay, not great but not bad",
      example: "How are you? Not bad, thanks.",
    },
    {
      type: "learnCard",
      word: "Great!",
      phonetic: "/ɡreɪt/",
      translation: "A happy way to say you feel very good",
      example: "I'm great today!",
    },
    {
      type: "examples",
      title: "Asking about feelings",
      dialogue: [
        { speaker: "A", text: "Hi! How are you?" },
        { speaker: "B", text: "I'm fine, thank you. And you?" },
        { speaker: "A", text: "I'm good. Not bad at all." },
        { speaker: "B", text: "Great! See you later." },
      ],
    },
    {
      type: "multipleChoice",
      question: "What do you say when you feel very happy?",
      options: [
        "Not bad.",
        "I'm okay.",
        "Great!",
        "How are you?",
      ],
      correctIndex: 2,
    },
    {
      type: "phraseMatch",
      instruction: "Match the question or answer to its meaning",
      pairs: [
        { left: "How are you?", right: "Ask about feelings" },
        { left: "I'm fine.", right: "I feel okay" },
        { left: "Great!", right: "I feel very good" },
        { left: "Not bad.", right: "Things are okay" },
      ],
    },
    {
      type: "dialogueMatch",
      instruction: "Choose the best response",
      context: "Tom: Hi Anna! How are you today?",
      options: [
        "Goodbye!",
        "I'm fine, thanks. How are you?",
        "My name is Lisa.",
        "I am from Japan.",
      ],
      correctIndex: 1,
    },
    { type: "complete" },
  ],
};

export default lesson;
