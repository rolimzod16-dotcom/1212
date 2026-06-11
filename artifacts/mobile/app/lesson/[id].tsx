import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/context/ProgressContext";
import type {
  DialogueMatchStep,
  ExamplesStep,
  HookStep,
  LearnCardStep,
  LessonStep,
  MultipleChoiceStep,
  PhraseMatchStep,
} from "@/data/lessons";
import { LESSONS } from "@/data/lessons";
import { useColors } from "@/hooks/useColors";

// ─── Types ───────────────────────────────────────────────────────────────────

type StepProps = {
  onComplete: () => void;
  colors: ReturnType<typeof useColors>;
};

// ─── Hook Step ───────────────────────────────────────────────────────────────

function HookStepView({
  step,
  onComplete,
  colors,
}: StepProps & { step: HookStep }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.stepContainer,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <View style={styles.hookIconWrapper}>
        <LinearGradient
          colors={[colors.secondary, colors.primary]}
          style={styles.hookIconBg}
        >
          <Feather name="book-open" size={40} color="white" />
        </LinearGradient>
      </View>
      <Text style={[styles.hookTitle, { color: colors.foreground }]}>
        {step.title}
      </Text>
      <Text style={[styles.hookSubtitle, { color: colors.mutedForeground }]}>
        {step.subtitle}
      </Text>

      <View style={[styles.wordsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.wordsLabel, { color: colors.mutedForeground }]}>
          IN THIS LESSON
        </Text>
        {step.words.map((word, i) => (
          <View
            key={i}
            style={[
              styles.wordRow,
              i < step.words.length - 1 && {
                borderBottomWidth: 1,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.wordDot,
                { backgroundColor: colors.primary },
              ]}
            />
            <Text style={[styles.wordText, { color: colors.foreground }]}>
              {word}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        onPress={onComplete}
        activeOpacity={0.85}
        style={styles.ctaWrapper}
      >
        <LinearGradient
          colors={["#58CC02", "#3DA300"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.ctaButton, { borderRadius: colors.radius }]}
        >
          <Text style={styles.ctaText}>Let's Go!</Text>
          <Feather name="arrow-right" size={18} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Learn Card Step ─────────────────────────────────────────────────────────

function LearnCardStepView({
  step,
  onComplete,
  colors,
}: StepProps & { step: LearnCardStep }) {
  const flipAnim = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = useState(false);
  const useNative = Platform.OS !== "web";

  const handleFlip = () => {
    if (flipped) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.spring(flipAnim, {
      toValue: 1,
      friction: 6,
      tension: 60,
      useNativeDriver: useNative,
    }).start(() => setFlipped(true));
  };

  const frontRotate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });
  const backRotate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["180deg", "360deg"],
  });

  return (
    <View style={styles.stepContainer}>
      <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>
        {flipped ? "Great! Tap Continue" : "Tap the card to reveal"}
      </Text>

      <TouchableOpacity
        onPress={handleFlip}
        activeOpacity={0.9}
        style={styles.cardTapArea}
      >
        {/* Front */}
        <Animated.View
          style={[
            styles.flashCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
              transform: [{ rotateY: frontRotate }],
              backfaceVisibility: "hidden",
            },
          ]}
        >
          <Text style={[styles.cardWord, { color: colors.foreground }]}>
            {step.word}
          </Text>
          <Text
            style={[styles.cardPhonetic, { color: colors.mutedForeground }]}
          >
            {step.phonetic}
          </Text>
          <View
            style={[
              styles.tapHintPill,
              { backgroundColor: colors.primary + "20" },
            ]}
          >
            <Feather name="rotate-cw" size={13} color={colors.primary} />
            <Text
              style={[styles.tapHintText, { color: colors.primary }]}
            >
              Tap to flip
            </Text>
          </View>
        </Animated.View>

        {/* Back */}
        <Animated.View
          style={[
            styles.flashCard,
            styles.flashCardBack,
            {
              backgroundColor: colors.primary + "15",
              borderColor: colors.primary + "40",
              borderRadius: colors.radius,
              transform: [{ rotateY: backRotate }],
              backfaceVisibility: "hidden",
            },
          ]}
        >
          <Text
            style={[styles.cardTranslation, { color: colors.foreground }]}
          >
            {step.translation}
          </Text>
          <View
            style={[
              styles.exampleBox,
              { backgroundColor: colors.card, borderRadius: 10 },
            ]}
          >
            <Text
              style={[styles.exampleLabel, { color: colors.mutedForeground }]}
            >
              EXAMPLE
            </Text>
            <Text
              style={[styles.exampleText, { color: colors.foreground }]}
            >
              {step.example}
            </Text>
          </View>
        </Animated.View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onComplete}
        activeOpacity={0.85}
        disabled={!flipped}
        style={[styles.ctaWrapper, !flipped && { opacity: 0.4 }]}
      >
        <LinearGradient
          colors={["#58CC02", "#3DA300"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.ctaButton, { borderRadius: colors.radius }]}
        >
          <Text style={styles.ctaText}>Continue</Text>
          <Feather name="arrow-right" size={18} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

// ─── Examples Step ───────────────────────────────────────────────────────────

function ExamplesStepView({
  step,
  onComplete,
  colors,
}: StepProps & { step: ExamplesStep }) {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.stepContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.activityTitle, { color: colors.foreground }]}>
        {step.title}
      </Text>
      <Text style={[styles.activitySubtitle, { color: colors.mutedForeground }]}>
        Read the dialogue carefully
      </Text>

      <View
        style={[
          styles.dialogueCard,
          { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius },
        ]}
      >
        {step.dialogue.map((line, i) => {
          const isA = line.speaker === "A";
          return (
            <View
              key={i}
              style={[
                styles.dialogueLine,
                isA ? styles.dialogueLineLeft : styles.dialogueLineRight,
              ]}
            >
              <View
                style={[
                  styles.speakerBubble,
                  {
                    backgroundColor: isA
                      ? colors.secondary + "25"
                      : colors.primary + "25",
                    borderRadius: 14,
                    borderBottomLeftRadius: isA ? 4 : 14,
                    borderBottomRightRadius: isA ? 14 : 4,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.speakerLabel,
                    { color: isA ? colors.secondary : colors.primary },
                  ]}
                >
                  {isA ? "Person A" : "Person B"}
                </Text>
                <Text style={[styles.speechText, { color: colors.foreground }]}>
                  {line.text}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <TouchableOpacity
        onPress={onComplete}
        activeOpacity={0.85}
        style={styles.ctaWrapper}
      >
        <LinearGradient
          colors={["#58CC02", "#3DA300"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.ctaButton, { borderRadius: colors.radius }]}
        >
          <Text style={styles.ctaText}>Got it!</Text>
          <Feather name="arrow-right" size={18} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── Multiple Choice Step ─────────────────────────────────────────────────────

function MultipleChoiceStepView({
  step,
  onComplete,
  colors,
}: StepProps & { step: MultipleChoiceStep }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const isCorrect = selected === step.correctIndex;

  const handleCheck = () => {
    if (selected === null) return;
    setChecked(true);
    if (selected === step.correctIndex) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  };

  const handleContinue = () => {
    if (isCorrect) {
      onComplete();
    } else {
      setSelected(null);
      setChecked(false);
    }
  };

  const getOptionStyle = (index: number) => {
    if (!checked) {
      return selected === index
        ? { borderColor: colors.secondary, backgroundColor: colors.secondary + "15" }
        : { borderColor: colors.border, backgroundColor: colors.card };
    }
    if (index === step.correctIndex)
      return { borderColor: colors.primary, backgroundColor: colors.primary + "15" };
    if (selected === index)
      return { borderColor: colors.destructive, backgroundColor: colors.destructive + "15" };
    return { borderColor: colors.border, backgroundColor: colors.card };
  };

  return (
    <View style={styles.stepContainer}>
      <Text style={[styles.activityTitle, { color: colors.foreground }]}>
        Choose the correct answer
      </Text>
      <Text
        style={[styles.questionText, { color: colors.foreground }]}
      >
        {step.question}
      </Text>

      <Animated.View
        style={[
          styles.optionsList,
          { transform: [{ translateX: shakeAnim }] },
        ]}
      >
        {step.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => !checked && setSelected(index)}
            activeOpacity={0.75}
          >
            <View
              style={[
                styles.optionRow,
                getOptionStyle(index),
                { borderRadius: colors.radius },
              ]}
            >
              <View
                style={[
                  styles.optionBullet,
                  {
                    backgroundColor:
                      !checked && selected === index
                        ? colors.secondary
                        : checked && index === step.correctIndex
                          ? colors.primary
                          : checked && selected === index
                            ? colors.destructive
                            : colors.muted,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.optionBulletText,
                    {
                      color:
                        selected === index || (checked && index === step.correctIndex)
                          ? "white"
                          : colors.mutedForeground,
                    },
                  ]}
                >
                  {String.fromCharCode(65 + index)}
                </Text>
              </View>
              <Text
                style={[
                  styles.optionText,
                  {
                    color:
                      checked && index === step.correctIndex
                        ? colors.primary
                        : checked && selected === index && !isCorrect
                          ? colors.destructive
                          : colors.foreground,
                    fontWeight:
                      checked && index === step.correctIndex ? "600" : "400",
                  },
                ]}
              >
                {option}
              </Text>
              {checked && index === step.correctIndex && (
                <Feather name="check-circle" size={18} color={colors.primary} />
              )}
              {checked && selected === index && !isCorrect && (
                <Feather name="x-circle" size={18} color={colors.destructive} />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {checked && (
        <View
          style={[
            styles.feedbackBanner,
            {
              backgroundColor: isCorrect
                ? colors.primary + "20"
                : colors.destructive + "20",
              borderColor: isCorrect ? colors.primary : colors.destructive,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Feather
            name={isCorrect ? "check-circle" : "x-circle"}
            size={18}
            color={isCorrect ? colors.primary : colors.destructive}
          />
          <Text
            style={[
              styles.feedbackText,
              { color: isCorrect ? colors.primary : colors.destructive },
            ]}
          >
            {isCorrect ? "Correct! Well done!" : "Not quite. Try again!"}
          </Text>
        </View>
      )}

      <TouchableOpacity
        onPress={checked ? handleContinue : handleCheck}
        activeOpacity={0.85}
        disabled={selected === null}
        style={[styles.ctaWrapper, selected === null && { opacity: 0.4 }]}
      >
        <LinearGradient
          colors={
            checked && !isCorrect
              ? ["#FF4B4B", "#CC2200"]
              : ["#58CC02", "#3DA300"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.ctaButton, { borderRadius: colors.radius }]}
        >
          <Text style={styles.ctaText}>
            {checked ? (isCorrect ? "Continue" : "Try Again") : "Check"}
          </Text>
          <Feather
            name={checked && !isCorrect ? "refresh-cw" : "arrow-right"}
            size={18}
            color="white"
          />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

// ─── Phrase Match Step ────────────────────────────────────────────────────────

function PhraseMatchStepView({
  step,
  onComplete,
  colors,
}: StepProps & { step: PhraseMatchStep }) {
  const shuffledRight = useMemo(
    () => [...step.pairs.map((p) => p.right)].sort(() => Math.random() - 0.5),
    []
  );

  const [leftSel, setLeftSel] = useState<string | null>(null);
  const [rightSel, setRightSel] = useState<string | null>(null);
  const [matchedL, setMatchedL] = useState<Set<string>>(new Set());
  const [matchedR, setMatchedR] = useState<Set<string>>(new Set());
  const [wrongFlash, setWrongFlash] = useState(false);

  const tryMatch = useCallback(
    (left: string, right: string) => {
      const pair = step.pairs.find((p) => p.left === left);
      if (pair && pair.right === right) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        const nl = new Set(matchedL).add(left);
        const nr = new Set(matchedR).add(right);
        setMatchedL(nl);
        setMatchedR(nr);
        setLeftSel(null);
        setRightSel(null);
        if (nl.size === step.pairs.length) {
          setTimeout(onComplete, 600);
        }
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setWrongFlash(true);
        setTimeout(() => {
          setWrongFlash(false);
          setLeftSel(null);
          setRightSel(null);
        }, 500);
      }
    },
    [matchedL, matchedR, step.pairs, onComplete]
  );

  const handleLeft = (item: string) => {
    if (matchedL.has(item)) return;
    const next = item;
    setLeftSel(next);
    if (rightSel) tryMatch(next, rightSel);
  };

  const handleRight = (item: string) => {
    if (matchedR.has(item)) return;
    const next = item;
    setRightSel(next);
    if (leftSel) tryMatch(leftSel, next);
  };

  const getLeftStyle = (item: string) => {
    if (matchedL.has(item))
      return { borderColor: colors.primary, backgroundColor: colors.primary + "20" };
    if (leftSel === item && wrongFlash)
      return { borderColor: colors.destructive, backgroundColor: colors.destructive + "15" };
    if (leftSel === item)
      return { borderColor: colors.secondary, backgroundColor: colors.secondary + "15" };
    return { borderColor: colors.border, backgroundColor: colors.card };
  };

  const getRightStyle = (item: string) => {
    if (matchedR.has(item))
      return { borderColor: colors.primary, backgroundColor: colors.primary + "20" };
    if (rightSel === item && wrongFlash)
      return { borderColor: colors.destructive, backgroundColor: colors.destructive + "15" };
    if (rightSel === item)
      return { borderColor: colors.secondary, backgroundColor: colors.secondary + "15" };
    return { borderColor: colors.border, backgroundColor: colors.card };
  };

  const progress = (matchedL.size / step.pairs.length) * 100;

  return (
    <View style={styles.stepContainer}>
      <Text style={[styles.activityTitle, { color: colors.foreground }]}>
        {step.instruction}
      </Text>
      <Text style={[styles.activitySubtitle, { color: colors.mutedForeground }]}>
        Tap one from each column to match
      </Text>

      <View style={[styles.matchProgress, { marginBottom: 16 }]}>
        <ProgressBar
          progress={progress}
          height={6}
          color={colors.primary}
          backgroundColor={colors.muted}
        />
        <Text style={[styles.matchProgressText, { color: colors.mutedForeground }]}>
          {matchedL.size}/{step.pairs.length} matched
        </Text>
      </View>

      <View style={styles.matchColumns}>
        {/* Left column */}
        <View style={styles.matchColumn}>
          {step.pairs.map((pair) => (
            <TouchableOpacity
              key={pair.left}
              onPress={() => handleLeft(pair.left)}
              activeOpacity={0.75}
              disabled={matchedL.has(pair.left)}
            >
              <View
                style={[
                  styles.matchItem,
                  getLeftStyle(pair.left),
                  { borderRadius: 12 },
                ]}
              >
                {matchedL.has(pair.left) && (
                  <Feather name="check" size={13} color={colors.primary} />
                )}
                <Text
                  style={[
                    styles.matchItemText,
                    {
                      color: matchedL.has(pair.left)
                        ? colors.primary
                        : colors.foreground,
                    },
                  ]}
                  numberOfLines={2}
                >
                  {pair.left}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Divider */}
        <View
          style={[styles.matchDivider, { backgroundColor: colors.border }]}
        />

        {/* Right column */}
        <View style={styles.matchColumn}>
          {shuffledRight.map((right) => (
            <TouchableOpacity
              key={right}
              onPress={() => handleRight(right)}
              activeOpacity={0.75}
              disabled={matchedR.has(right)}
            >
              <View
                style={[
                  styles.matchItem,
                  getRightStyle(right),
                  { borderRadius: 12 },
                ]}
              >
                {matchedR.has(right) && (
                  <Feather name="check" size={13} color={colors.primary} />
                )}
                <Text
                  style={[
                    styles.matchItemText,
                    {
                      color: matchedR.has(right)
                        ? colors.primary
                        : colors.foreground,
                    },
                  ]}
                  numberOfLines={2}
                >
                  {right}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

// ─── Dialogue Match Step ──────────────────────────────────────────────────────

function DialogueMatchStepView({
  step,
  onComplete,
  colors,
}: StepProps & { step: DialogueMatchStep }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const isCorrect = selected === step.correctIndex;

  const handleCheck = () => {
    if (selected === null) return;
    setChecked(true);
    if (selected === step.correctIndex) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  };

  const handleContinue = () => {
    if (isCorrect) {
      onComplete();
    } else {
      setSelected(null);
      setChecked(false);
    }
  };

  const getOptionStyle = (index: number) => {
    if (!checked) {
      return selected === index
        ? { borderColor: colors.secondary, backgroundColor: colors.secondary + "15" }
        : { borderColor: colors.border, backgroundColor: colors.card };
    }
    if (index === step.correctIndex)
      return { borderColor: colors.primary, backgroundColor: colors.primary + "15" };
    if (selected === index)
      return { borderColor: colors.destructive, backgroundColor: colors.destructive + "15" };
    return { borderColor: colors.border, backgroundColor: colors.card };
  };

  return (
    <View style={styles.stepContainer}>
      <Text style={[styles.activityTitle, { color: colors.foreground }]}>
        {step.instruction}
      </Text>

      {/* Context bubble */}
      <View
        style={[
          styles.contextBubble,
          {
            backgroundColor: colors.secondary + "20",
            borderColor: colors.secondary + "40",
            borderRadius: colors.radius,
          },
        ]}
      >
        <Feather name="message-circle" size={16} color={colors.secondary} />
        <Text style={[styles.contextText, { color: colors.foreground }]}>
          {step.context}
        </Text>
      </View>

      <Text style={[styles.responseLabel, { color: colors.mutedForeground }]}>
        Choose the best response:
      </Text>

      <Animated.View
        style={[
          styles.optionsList,
          { transform: [{ translateX: shakeAnim }] },
        ]}
      >
        {step.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => !checked && setSelected(index)}
            activeOpacity={0.75}
          >
            <View
              style={[
                styles.optionRow,
                getOptionStyle(index),
                { borderRadius: colors.radius },
              ]}
            >
              <View
                style={[
                  styles.optionBullet,
                  {
                    backgroundColor:
                      !checked && selected === index
                        ? colors.secondary
                        : checked && index === step.correctIndex
                          ? colors.primary
                          : checked && selected === index
                            ? colors.destructive
                            : colors.muted,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.optionBulletText,
                    {
                      color:
                        selected === index ||
                        (checked && index === step.correctIndex)
                          ? "white"
                          : colors.mutedForeground,
                    },
                  ]}
                >
                  {String.fromCharCode(65 + index)}
                </Text>
              </View>
              <Text
                style={[
                  styles.optionText,
                  {
                    color:
                      checked && index === step.correctIndex
                        ? colors.primary
                        : checked && selected === index && !isCorrect
                          ? colors.destructive
                          : colors.foreground,
                    fontWeight:
                      checked && index === step.correctIndex ? "600" : "400",
                  },
                ]}
              >
                {option}
              </Text>
              {checked && index === step.correctIndex && (
                <Feather name="check-circle" size={18} color={colors.primary} />
              )}
              {checked && selected === index && !isCorrect && (
                <Feather name="x-circle" size={18} color={colors.destructive} />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {checked && (
        <View
          style={[
            styles.feedbackBanner,
            {
              backgroundColor: isCorrect
                ? colors.primary + "20"
                : colors.destructive + "20",
              borderColor: isCorrect ? colors.primary : colors.destructive,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Feather
            name={isCorrect ? "check-circle" : "x-circle"}
            size={18}
            color={isCorrect ? colors.primary : colors.destructive}
          />
          <Text
            style={[
              styles.feedbackText,
              { color: isCorrect ? colors.primary : colors.destructive },
            ]}
          >
            {isCorrect ? "Perfect response!" : "Not quite. Try again!"}
          </Text>
        </View>
      )}

      <TouchableOpacity
        onPress={checked ? handleContinue : handleCheck}
        activeOpacity={0.85}
        disabled={selected === null}
        style={[styles.ctaWrapper, selected === null && { opacity: 0.4 }]}
      >
        <LinearGradient
          colors={
            checked && !isCorrect
              ? ["#FF4B4B", "#CC2200"]
              : ["#58CC02", "#3DA300"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.ctaButton, { borderRadius: colors.radius }]}
        >
          <Text style={styles.ctaText}>
            {checked ? (isCorrect ? "Continue" : "Try Again") : "Check"}
          </Text>
          <Feather
            name={checked && !isCorrect ? "refresh-cw" : "arrow-right"}
            size={18}
            color="white"
          />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

// ─── Complete Screen ──────────────────────────────────────────────────────────

function CompleteScreenView({
  lessonTitle,
  xpGained,
  courseCompletion,
  onNext,
  colors,
  insets,
}: {
  lessonTitle: string;
  xpGained: number;
  courseCompletion: number;
  onNext: () => void;
  colors: ReturnType<typeof useColors>;
  insets: ReturnType<typeof useSafeAreaInsets>;
}) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View
      style={[
        styles.completeContainer,
        { backgroundColor: colors.background, paddingTop: topPad },
      ]}
    >
      <LinearGradient
        colors={["#111827", "#1A2A1A", "#111827"]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View
        style={[
          styles.completeContent,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        {/* Star burst */}
        <View style={styles.trophyWrapper}>
          <LinearGradient
            colors={["#FF9600", "#FFD700"]}
            style={styles.trophyCircle}
          >
            <Feather name="award" size={52} color="white" />
          </LinearGradient>
          <View style={[styles.trophyRing, { borderColor: "#FF9600" + "40" }]} />
        </View>

        <Text style={[styles.completeTitle, { color: colors.foreground }]}>
          Lesson Complete!
        </Text>
        <Text style={[styles.completeLessonName, { color: colors.mutedForeground }]}>
          {lessonTitle}
        </Text>

        {/* XP Badge */}
        <View
          style={[
            styles.xpBadge,
            { backgroundColor: colors.accent + "20", borderColor: colors.accent + "40" },
          ]}
        >
          <Feather name="star" size={20} color={colors.accent} />
          <Text style={[styles.xpBadgeText, { color: colors.accent }]}>
            +{xpGained} XP
          </Text>
        </View>

        {/* Course progress */}
        <View
          style={[
            styles.courseProgressCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <View style={styles.courseProgressHeader}>
            <Text style={[styles.courseProgressLabel, { color: colors.foreground }]}>
              Course Progress
            </Text>
            <Text style={[styles.courseProgressPct, { color: colors.primary }]}>
              {courseCompletion}%
            </Text>
          </View>
          <ProgressBar progress={courseCompletion} height={10} />
        </View>
      </Animated.View>

      {/* CTA */}
      <View
        style={[styles.completeCta, { paddingBottom: bottomPad + 24 }]}
      >
        <TouchableOpacity onPress={onNext} activeOpacity={0.85}>
          <LinearGradient
            colors={["#58CC02", "#3DA300"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.ctaButton, { borderRadius: colors.radius }]}
          >
            <Text style={styles.ctaText}>Continue</Text>
            <Feather name="arrow-right" size={18} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Step Router ──────────────────────────────────────────────────────────────

function StepRouter({
  step,
  onComplete,
  colors,
}: {
  step: LessonStep;
  onComplete: () => void;
  colors: ReturnType<typeof useColors>;
}) {
  if (step.type === "hook")
    return <HookStepView step={step} onComplete={onComplete} colors={colors} />;
  if (step.type === "learnCard")
    return (
      <LearnCardStepView step={step} onComplete={onComplete} colors={colors} />
    );
  if (step.type === "examples")
    return (
      <ExamplesStepView step={step} onComplete={onComplete} colors={colors} />
    );
  if (step.type === "multipleChoice")
    return (
      <MultipleChoiceStepView
        step={step}
        onComplete={onComplete}
        colors={colors}
      />
    );
  if (step.type === "phraseMatch")
    return (
      <PhraseMatchStepView
        step={step}
        onComplete={onComplete}
        colors={colors}
      />
    );
  if (step.type === "dialogueMatch")
    return (
      <DialogueMatchStepView
        step={step}
        onComplete={onComplete}
        colors={colors}
      />
    );
  return null;
}

// ─── Main Lesson Screen ───────────────────────────────────────────────────────

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { completeLesson, courseCompletion } = useProgress();

  const [stepIndex, setStepIndex] = useState(0);
  const completionTriggered = useRef(false);

  const lessonId = Array.isArray(id) ? id[0] : (id ?? "lesson-1");
  const lesson = LESSONS.find((l) => l.id === lessonId);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  if (!lesson) {
    return (
      <View
        style={[
          styles.screen,
          { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={[styles.activityTitle, { color: colors.foreground }]}>
          Lesson not found
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: colors.secondary, marginTop: 12 }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const steps = lesson.steps;
  const currentStep = steps[stepIndex];

  // Trigger progress save when we reach the complete step
  useEffect(() => {
    if (currentStep?.type === "complete" && !completionTriggered.current) {
      completionTriggered.current = true;
      completeLesson(lesson.id, lesson.xpReward);
    }
  }, [currentStep?.type]);

  const handleStepComplete = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  // Progress bar value (0–100)
  const nonCompleteCount = steps.filter((s) => s.type !== "complete").length;
  const lessonProgress =
    nonCompleteCount > 0 ? (stepIndex / nonCompleteCount) * 100 : 100;

  // Complete screen
  if (currentStep?.type === "complete") {
    return (
      <CompleteScreenView
        lessonTitle={lesson.title}
        xpGained={lesson.xpReward}
        courseCompletion={courseCompletion}
        onNext={() => router.replace("/")}
        colors={colors}
        insets={insets}
      />
    );
  }

  return (
    <View
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      {/* Top bar */}
      <View
        style={[
          styles.topBar,
          {
            paddingTop: topPad + 8,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.closeBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Feather name="x" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.topBarProgress}>
          <ProgressBar
            progress={lessonProgress}
            height={8}
            color={colors.primary}
          />
        </View>
        <View style={[styles.stepCounter, { backgroundColor: colors.card }]}>
          <Text
            style={[styles.stepCounterText, { color: colors.mutedForeground }]}
          >
            {stepIndex + 1}/{steps.length}
          </Text>
        </View>
      </View>

      {/* Step content — key forces remount on step change */}
      <View style={styles.stepArea}>
        <StepRouter
          key={stepIndex}
          step={currentStep}
          onComplete={handleStepComplete}
          colors={colors}
        />
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
    borderBottomWidth: 1,
  },
  closeBtn: { padding: 4 },
  topBarProgress: { flex: 1 },
  stepCounter: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  stepCounterText: { fontSize: 12, fontWeight: "600" },
  stepArea: { flex: 1 },

  // Shared step container
  stepContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    gap: 0,
  },

  // Hook step
  hookIconWrapper: { alignItems: "center", marginBottom: 20, marginTop: 8 },
  hookIconBg: {
    width: 84,
    height: 84,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  hookTitle: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  hookSubtitle: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  wordsCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 28,
  },
  wordsLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 12,
  },
  wordRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  wordDot: { width: 8, height: 8, borderRadius: 4 },
  wordText: { fontSize: 15, fontWeight: "500" },

  // Learn card
  cardHint: {
    fontSize: 13,
    textAlign: "center",
    marginBottom: 16,
    marginTop: 4,
  },
  cardTapArea: { flex: 1, marginBottom: 20 },
  flashCard: {
    flex: 1,
    minHeight: 220,
    borderWidth: 1,
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  flashCardBack: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    gap: 14,
  },
  cardWord: { fontSize: 36, fontWeight: "700", textAlign: "center" },
  cardPhonetic: {
    fontSize: 16,
    textAlign: "center",
    fontStyle: "italic",
  },
  tapHintPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },
  tapHintText: { fontSize: 13, fontWeight: "500" },
  cardTranslation: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 26,
  },
  exampleBox: {
    padding: 14,
    width: "100%",
    marginTop: 8,
  },
  exampleLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 4,
  },
  exampleText: { fontSize: 14, lineHeight: 20, fontStyle: "italic" },

  // Examples step
  activityTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  activitySubtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  dialogueCard: {
    borderWidth: 1,
    padding: 16,
    gap: 10,
    marginBottom: 24,
  },
  dialogueLine: { width: "100%" },
  dialogueLineLeft: { alignItems: "flex-start" },
  dialogueLineRight: { alignItems: "flex-end" },
  speakerBubble: { padding: 12, maxWidth: "80%" },
  speakerLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  speechText: { fontSize: 14, lineHeight: 20 },

  // Multiple choice / dialogue match
  questionText: {
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
    marginBottom: 20,
  },
  optionsList: { gap: 10, marginBottom: 16 },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderWidth: 1.5,
    gap: 12,
  },
  optionBullet: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  optionBulletText: { fontSize: 13, fontWeight: "700" },
  optionText: { flex: 1, fontSize: 15, lineHeight: 20 },
  feedbackBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  feedbackText: { fontSize: 14, fontWeight: "600", flex: 1 },

  // Dialogue match
  contextBubble: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  contextText: { fontSize: 15, flex: 1, lineHeight: 22, fontStyle: "italic" },
  responseLabel: { fontSize: 13, marginBottom: 12 },

  // Phrase match
  matchProgress: { gap: 6 },
  matchProgressText: { fontSize: 12, textAlign: "right", marginTop: 4 },
  matchColumns: {
    flexDirection: "row",
    gap: 10,
    flex: 1,
  },
  matchColumn: { flex: 1, gap: 10 },
  matchDivider: { width: 1, marginVertical: 4 },
  matchItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 12,
    borderWidth: 1.5,
    minHeight: 52,
  },
  matchItemText: { fontSize: 13, fontWeight: "500", flex: 1 },

  // CTA button
  ctaWrapper: { marginTop: "auto", paddingTop: 8 },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  ctaText: { color: "white", fontSize: 16, fontWeight: "700", flex: 1, textAlign: "center" },

  // Complete screen
  completeContainer: { flex: 1, justifyContent: "space-between" },
  completeContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  trophyWrapper: { alignItems: "center", justifyContent: "center", marginBottom: 8 },
  trophyCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  trophyRing: {
    position: "absolute",
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 2,
  },
  completeTitle: { fontSize: 30, fontWeight: "700", textAlign: "center" },
  completeLessonName: { fontSize: 16, textAlign: "center" },
  xpBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
  },
  xpBadgeText: { fontSize: 20, fontWeight: "700" },
  courseProgressCard: {
    width: "100%",
    padding: 16,
    borderWidth: 1,
    gap: 10,
    marginTop: 8,
  },
  courseProgressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  courseProgressLabel: { fontSize: 14, fontWeight: "600" },
  courseProgressPct: { fontSize: 14, fontWeight: "700" },
  completeCta: { paddingHorizontal: 20 },
});
