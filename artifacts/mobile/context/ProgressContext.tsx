import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { LESSONS } from "@/data/lessons";

interface ProgressData {
  completedLessons: string[];
  xp: number;
  streak: number;
  currentLessonId: string;
  lastActivityDate: string;
}

const DEFAULT_PROGRESS: ProgressData = {
  completedLessons: [],
  xp: 0,
  streak: 0,
  currentLessonId: "lesson-1",
  lastActivityDate: "",
};

const STORAGE_KEY = "@english_quest_progress_v1";

interface ProgressContextType {
  completedLessons: string[];
  xp: number;
  streak: number;
  currentLessonId: string;
  courseCompletion: number;
  completeLesson: (lessonId: string, xpGained: number) => Promise<void>;
  isLessonUnlocked: (lessonId: string) => boolean;
  isLessonCompleted: (lessonId: string) => boolean;
  isLoaded: boolean;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as ProgressData;
          setProgress(parsed);
        }
      } catch (_e) {
        // Use defaults on error
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  const completeLesson = useCallback(
    async (lessonId: string, xpGained: number) => {
      const current = progressRef.current;
      const today = new Date().toDateString();
      const lastDate = current.lastActivityDate;

      let newStreak = current.streak;
      if (!lastDate) {
        newStreak = 1;
      } else {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastDate === yesterday.toDateString()) {
          newStreak = current.streak + 1;
        } else if (lastDate === today) {
          newStreak = Math.max(current.streak, 1);
        } else {
          newStreak = 1;
        }
      }

      const lessonIndex = LESSONS.findIndex((l) => l.id === lessonId);
      const nextLesson = LESSONS[lessonIndex + 1];
      const nextLessonId = nextLesson ? nextLesson.id : lessonId;

      const completedSet = new Set(current.completedLessons);
      completedSet.add(lessonId);

      const newProgress: ProgressData = {
        ...current,
        completedLessons: Array.from(completedSet),
        xp: current.xp + xpGained,
        streak: newStreak,
        currentLessonId: nextLessonId,
        lastActivityDate: today,
      };

      setProgress(newProgress);
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
      } catch (_e) {
        // Silent fail
      }
    },
    []
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons]
  );

  const isLessonUnlocked = useCallback(
    (lessonId: string) => {
      if (lessonId === "lesson-1") return true;
      const lessonIndex = LESSONS.findIndex((l) => l.id === lessonId);
      if (lessonIndex <= 0) return false;
      const prevLesson = LESSONS[lessonIndex - 1];
      return progress.completedLessons.includes(prevLesson.id);
    },
    [progress.completedLessons]
  );

  const courseCompletion =
    LESSONS.length > 0
      ? Math.round((progress.completedLessons.length / LESSONS.length) * 100)
      : 0;

  return (
    <ProgressContext.Provider
      value={{
        completedLessons: progress.completedLessons,
        xp: progress.xp,
        streak: progress.streak,
        currentLessonId: progress.currentLessonId,
        courseCompletion,
        completeLesson,
        isLessonUnlocked,
        isLessonCompleted,
        isLoaded,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
