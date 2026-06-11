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
}

export const LESSONS: Lesson[] = [
  {
    id: "lesson-1",
    title: "Greetings",
    subtitle: "Say hello in English",
    icon: "hand-wave",
    xpReward: 50,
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
  },
  {
    id: "lesson-2",
    title: "My Name",
    subtitle: "Introduce yourself",
    icon: "account",
    xpReward: 50,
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
  },
  {
    id: "lesson-3",
    title: "I Am From",
    subtitle: "Talk about where you're from",
    icon: "earth",
    xpReward: 50,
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
  },
];

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getLessonIndex(id: string): number {
  return LESSONS.findIndex((l) => l.id === id);
}

export const TOTAL_LESSONS = LESSONS.length;
export const TOTAL_XP = LESSONS.reduce((sum, l) => sum + l.xpReward, 0);
