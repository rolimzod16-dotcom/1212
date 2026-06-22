import type { Lesson } from "./types";

const lesson: Lesson = {
  id: "lesson-6",
  title: "I Don't Understand",
  subtitle: "Ask people to repeat or explain simply",
  icon: "help-circle",
  xpReward: 50,
  level: "A0",
  kind: "lesson",
  language: "en",
  steps: [
    {
      type: "hook",
      title: "When You Don't Understand",
      subtitle: "Learn useful phrases to ask for help",
      words: [
        "I don't understand.",
        "Can you repeat that?",
        "Can you speak slowly?",
        "What does this mean?",
        "Sorry, can you say that again?",
      ],
    },
    {
      type: "learnCard",
      word: "I don't understand.",
      phonetic: "/aɪ dəʊnt ˌʌndərˈstænd/",
      translation: "Say this when you do not understand what someone said",
      example: "I'm sorry, I don't understand.",
    },
    {
      type: "learnCard",
      word: "Can you repeat that?",
      phonetic: "/kæn juː rɪˈpiːt ðæt/",
      translation: "Ask someone to say something again",
      example: "Can you repeat that, please?",
    },
    {
      type: "learnCard",
      word: "Can you speak slowly?",
      phonetic: "/kæn juː spiːk ˈsləʊli/",
      translation: "Ask the person to talk more slowly",
      example: "Sorry, can you speak slowly?",
    },
    {
      type: "learnCard",
      word: "What does this mean?",
      phonetic: "/wɒt dəz ðɪs miːn/",
      translation: "Ask for the meaning of a word or sentence",
      example: "What does 'please' mean?",
    },
    {
      type: "learnCard",
      word: "Sorry, can you say that again?",
      phonetic: "/ˈsɒri kæn juː seɪ ðæt əˈɡen/",
      translation: "A polite way to ask someone to repeat",
      example: "Sorry, can you say that again?",
    },
    {
      type: "examples",
      title: "Asking for help with understanding",
      dialogue: [
        { speaker: "A", text: "The meeting is at three o'clock in the main hall." },
        { speaker: "B", text: "Sorry, I don't understand. Can you speak slowly?" },
        { speaker: "A", text: "Of course. The meeting... is at three o'clock." },
        { speaker: "B", text: "Thank you. Can you repeat that?" },
      ],
    },
    {
      type: "multipleChoice",
      question: "What do you say if someone speaks too fast?",
      options: [
        "Thank you.",
        "Can you speak slowly?",
        "You're welcome.",
        "My name is John.",
      ],
      correctIndex: 1,
    },
    {
      type: "phraseMatch",
      instruction: "Match the phrase to what it helps you do",
      pairs: [
        { left: "I don't understand.", right: "Say you do not get it" },
        { left: "Can you repeat that?", right: "Ask them to say it again" },
        { left: "Can you speak slowly?", right: "Ask them to slow down" },
        { left: "What does this mean?", right: "Ask for the meaning" },
      ],
    },
    {
      type: "dialogueMatch",
      instruction: "Choose the best response",
      context: "Teacher: The test is tomorrow morning at nine.",
      options: [
        "Thank you.",
        "Sorry, can you say that again? I don't understand.",
        "How are you?",
        "Please.",
      ],
      correctIndex: 1,
    },
    { type: "complete" },
  ],
};

export default lesson;
