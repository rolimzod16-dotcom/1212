import type { Lesson } from "./types";

const lesson: Lesson = {
  id: "lesson-2",
  title: "My Name",
  subtitle: "Introduce yourself",
  icon: "account",
  xpReward: 50,
  level: "A0",
  kind: "lesson",
  language: "en",
  steps: [
    {
      type: "hook",
      title: "Who Are You?",
      subtitle: "Learn to introduce yourself in English",
      words: [
        "My name is...",
        "What is your name?",
        "Nice to meet you",
        "I am...",
        "He / She is...",
      ],
    },
    {
      type: "learnCard",
      word: "My name is...",
      phonetic: "/maɪ neɪm ɪz/",
      translation: "How to tell someone your name",
      example: "My name is David.",
    },
    {
      type: "learnCard",
      word: "What is your name?",
      phonetic: "/wɒt ɪz jɔːr neɪm/",
      translation: "How to ask someone's name",
      example: "Hello! What is your name?",
    },
    {
      type: "learnCard",
      word: "Nice to meet you",
      phonetic: "/naɪs tə miːt juː/",
      translation: "A polite phrase when meeting someone new",
      example: "Nice to meet you, Sarah!",
    },
    {
      type: "learnCard",
      word: "I am...",
      phonetic: "/aɪ æm/",
      translation: "How to describe or identify yourself",
      example: "I am a student.",
    },
    {
      type: "learnCard",
      word: "He / She is...",
      phonetic: "/hiː / ʃiː ɪz/",
      translation: "How to introduce someone else",
      example: "She is my teacher.",
    },
    {
      type: "examples",
      title: "Introducing yourself",
      dialogue: [
        { speaker: "A", text: "Hello! What is your name?" },
        { speaker: "B", text: "My name is Ana. Nice to meet you!" },
        { speaker: "A", text: "Nice to meet you too! I am Carlos." },
        { speaker: "B", text: "Are you a student, Carlos?" },
        { speaker: "A", text: "Yes, I am a student." },
      ],
    },
    {
      type: "multipleChoice",
      question: "How do you tell someone your name?",
      options: [
        "You name is...",
        "Name my is...",
        "My name is...",
        "Is my name...",
      ],
      correctIndex: 2,
    },
    {
      type: "phraseMatch",
      instruction: "Match the phrase to its meaning",
      pairs: [
        { left: "My name is...", right: "Tell your name" },
        { left: "I am...", right: "Describe yourself" },
        { left: "Nice to meet you", right: "First meeting" },
        { left: "What is your name?", right: "Ask for a name" },
      ],
    },
    {
      type: "dialogueMatch",
      instruction: "Choose the correct response",
      context: "Tom: Hi! What is your name?",
      options: [
        "Goodbye!",
        "Nice to meet you.",
        "My name is Lisa.",
        "Good morning!",
      ],
      correctIndex: 2,
    },
    { type: "complete" },
  ],
};

export default lesson;
