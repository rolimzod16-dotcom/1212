import type { Lesson } from "./types";

const lesson: Lesson = {
  id: "lesson-5",
  title: "Thank You & Please",
  subtitle: "Use polite words in daily situations",
  icon: "heart",
  xpReward: 50,
  level: "A0",
  kind: "lesson",
  language: "en",
  steps: [
    {
      type: "hook",
      title: "Be Polite!",
      subtitle: "Learn important polite words and phrases",
      words: [
        "Thank you",
        "Please",
        "You're welcome",
        "No problem",
        "Excuse me",
      ],
    },
    {
      type: "learnCard",
      word: "Thank you",
      phonetic: "/θæŋk juː/",
      translation: "A polite way to say you are grateful",
      example: "Thank you for your help!",
    },
    {
      type: "learnCard",
      word: "Please",
      phonetic: "/pliːz/",
      translation: "Use this when you ask for something politely",
      example: "Can I have some water, please?",
    },
    {
      type: "learnCard",
      word: "You're welcome",
      phonetic: "/jɔːr ˈwɛlkəm/",
      translation: "A polite reply when someone says thank you",
      example: "Thank you! You're welcome.",
    },
    {
      type: "learnCard",
      word: "No problem",
      phonetic: "/nəʊ ˈprɒbləm/",
      translation: "A friendly way to say it is okay or you are happy to help",
      example: "Sorry I'm late. No problem!",
    },
    {
      type: "learnCard",
      word: "Excuse me",
      phonetic: "/ɪkˈskjuːz miː/",
      translation: "Use this to get attention or to say sorry politely",
      example: "Excuse me, where is the station?",
    },
    {
      type: "examples",
      title: "Polite phrases in action",
      dialogue: [
        { speaker: "A", text: "Excuse me, can I have a coffee please?" },
        { speaker: "B", text: "Of course. Here you are." },
        { speaker: "A", text: "Thank you!" },
        { speaker: "B", text: "You're welcome. No problem." },
      ],
    },
    {
      type: "multipleChoice",
      question: "What do you say after someone helps you?",
      options: [
        "Excuse me.",
        "Thank you.",
        "Please.",
        "How are you?",
      ],
      correctIndex: 1,
    },
    {
      type: "phraseMatch",
      instruction: "Match each polite phrase to when you use it",
      pairs: [
        { left: "Thank you", right: "After someone helps you" },
        { left: "Please", right: "When you ask for something" },
        { left: "You're welcome", right: "Reply to 'thank you'" },
        { left: "No problem", right: "To say it is okay" },
      ],
    },
    {
      type: "dialogueMatch",
      instruction: "Choose the best response",
      context: "Customer: Thank you very much!",
      options: [
        "Excuse me.",
        "You're welcome. No problem.",
        "How are you?",
        "Please.",
      ],
      correctIndex: 1,
    },
    { type: "complete" },
  ],
};

export default lesson;
