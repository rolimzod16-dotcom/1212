import type { Lesson } from "./types";

const lesson: Lesson = {
  id: "lesson-3",
  title: "I Am From",
  subtitle: "Talk about where you're from",
  icon: "earth",
  xpReward: 50,
  level: "A0",
  kind: "lesson",
  language: "en",
  steps: [
    {
      type: "hook",
      title: "Where Are You From?",
      subtitle: "Learn to talk about your home country",
      words: [
        "I am from...",
        "Where are you from?",
        "I live in...",
        "My country is...",
        "I was born in...",
      ],
    },
    {
      type: "learnCard",
      word: "I am from...",
      phonetic: "/aɪ æm frɒm/",
      translation: "How to say your country of origin",
      example: "I am from Mexico.",
    },
    {
      type: "learnCard",
      word: "Where are you from?",
      phonetic: "/wɛr ɑːr juː frɒm/",
      translation: "How to ask about someone's origin",
      example: "Where are you from?",
    },
    {
      type: "learnCard",
      word: "I live in...",
      phonetic: "/aɪ lɪv ɪn/",
      translation: "How to say where you currently live",
      example: "I live in New York.",
    },
    {
      type: "learnCard",
      word: "My country is...",
      phonetic: "/maɪ ˈkʌntri ɪz/",
      translation: "How to mention your country",
      example: "My country is Brazil.",
    },
    {
      type: "learnCard",
      word: "I was born in...",
      phonetic: "/aɪ wɒz bɔːrn ɪn/",
      translation: "How to say where you were born",
      example: "I was born in Tokyo.",
    },
    {
      type: "examples",
      title: "Talking about origins",
      dialogue: [
        { speaker: "A", text: "Hi! Where are you from?" },
        { speaker: "B", text: "I am from Mexico. And you?" },
        { speaker: "A", text: "I am from Spain. I live in Madrid." },
        { speaker: "B", text: "Oh, Madrid is a beautiful city!" },
        { speaker: "A", text: "Yes! I was born in Seville." },
      ],
    },
    {
      type: "multipleChoice",
      question: "How do you say where you are from?",
      options: [
        "I from am...",
        "Am from I...",
        "From I am...",
        "I am from...",
      ],
      correctIndex: 3,
    },
    {
      type: "phraseMatch",
      instruction: "Match the phrase to its meaning",
      pairs: [
        { left: "I am from...", right: "Your origin" },
        { left: "I live in...", right: "Current home" },
        { left: "My country is...", right: "Your country" },
        { left: "I was born in...", right: "Birthplace" },
      ],
    },
    {
      type: "dialogueMatch",
      instruction: "Choose the correct response",
      context: "Pedro: Where are you from?",
      options: [
        "I live here.",
        "I am from Japan.",
        "Nice to meet you.",
        "Good evening!",
      ],
      correctIndex: 1,
    },
    { type: "complete" },
  ],
};

export default lesson;
