import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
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
import { LESSONS } from "@/data/lessons";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { xp, streak, currentLessonId, courseCompletion, completedLessons } =
    useProgress();

  const currentLesson =
    LESSONS.find((l) => l.id === currentLessonId) ?? LESSONS[0];
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const handleContinue = () => {
    router.push(`/lesson/${currentLessonId}`);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{
        paddingBottom: 100 + bottomPad,
        paddingHorizontal: 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 20 }]}>
        <View>
          <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
            Welcome back!
          </Text>
          <Text style={[styles.appTitle, { color: colors.foreground }]}>
            English Quest
          </Text>
        </View>
        <View style={styles.badgesRow}>
          <View
            style={[
              styles.badge,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Feather name="zap" size={14} color={colors.streak} />
            <Text style={[styles.badgeText, { color: colors.foreground }]}>
              {streak}
            </Text>
          </View>
          <View
            style={[
              styles.badge,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Feather name="star" size={14} color={colors.xp} />
            <Text style={[styles.badgeText, { color: colors.foreground }]}>
              {xp}
            </Text>
          </View>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        onPress={handleContinue}
        activeOpacity={0.85}
        style={styles.continueWrapper}
      >
        <LinearGradient
          colors={["#58CC02", "#3DA300"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.continueButton, { borderRadius: colors.radius }]}
        >
          <Feather name="play-circle" size={22} color="white" />
          <Text style={styles.continueText}>Continue Learning</Text>
          <Feather name="chevron-right" size={20} color="rgba(255,255,255,0.8)" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Current Lesson */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
        CURRENT LESSON
      </Text>
      <TouchableOpacity onPress={handleContinue} activeOpacity={0.8}>
        <View
          style={[
            styles.lessonCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            style={[
              styles.lessonIconBox,
              { backgroundColor: colors.secondary + "20" },
            ]}
          >
            <Feather name="book-open" size={22} color={colors.secondary} />
          </View>
          <View style={styles.lessonMeta}>
            <Text style={[styles.lessonTitle, { color: colors.foreground }]}>
              {currentLesson.title}
            </Text>
            <Text
              style={[styles.lessonSubtitle, { color: colors.mutedForeground }]}
            >
              {currentLesson.subtitle}
            </Text>
          </View>
          <View
            style={[
              styles.xpPill,
              { backgroundColor: colors.accent + "20" },
            ]}
          >
            <Text style={[styles.xpPillText, { color: colors.accent }]}>
              +{currentLesson.xpReward} XP
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Course Progress */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
        COURSE PROGRESS
      </Text>
      <View
        style={[
          styles.progressCard,
          {
            backgroundColor: colors.card,
            borderRadius: colors.radius,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.progressHeader}>
          <Text style={[styles.progressTitle, { color: colors.foreground }]}>
            A0 Foundations
          </Text>
          <Text
            style={[styles.progressPercent, { color: colors.primary }]}
          >
            {courseCompletion}%
          </Text>
        </View>
        <View style={styles.progressBarWrapper}>
          <ProgressBar progress={courseCompletion} height={10} />
        </View>
        <Text
          style={[styles.progressSub, { color: colors.mutedForeground }]}
        >
          {completedLessons.length} of {LESSONS.length} lessons completed
        </Text>
      </View>

      {/* Stats Row */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
        YOUR STATS
      </Text>
      <View style={styles.statsRow}>
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="zap" size={24} color={colors.streak} />
          <Text style={[styles.statValue, { color: colors.foreground }]}>
            {streak}
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
            Day Streak
          </Text>
        </View>
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="star" size={24} color={colors.xp} />
          <Text style={[styles.statValue, { color: colors.foreground }]}>
            {xp}
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
            Total XP
          </Text>
        </View>
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <Feather name="book" size={24} color={colors.secondary} />
          <Text style={[styles.statValue, { color: colors.foreground }]}>
            {completedLessons.length}
          </Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
            Lessons Done
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: { fontSize: 13, fontWeight: "500", marginBottom: 2 },
  appTitle: { fontSize: 24, fontWeight: "700" },
  badgesRow: { flexDirection: "row", gap: 8 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: { fontSize: 14, fontWeight: "600" },
  continueWrapper: { marginBottom: 28 },
  continueButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  continueText: {
    color: "white",
    fontSize: 17,
    fontWeight: "700",
    flex: 1,
    textAlign: "center",
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  lessonCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    gap: 12,
  },
  lessonIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonMeta: { flex: 1 },
  lessonTitle: { fontSize: 16, fontWeight: "600", marginBottom: 2 },
  lessonSubtitle: { fontSize: 13 },
  xpPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  xpPillText: { fontSize: 12, fontWeight: "700" },
  progressCard: {
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  progressTitle: { fontSize: 15, fontWeight: "600" },
  progressPercent: { fontSize: 15, fontWeight: "700" },
  progressBarWrapper: { marginBottom: 8 },
  progressSub: { fontSize: 12, marginTop: 4 },
  statsRow: { flexDirection: "row", gap: 12 },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
    borderWidth: 1,
    gap: 6,
  },
  statValue: { fontSize: 22, fontWeight: "700" },
  statLabel: { fontSize: 11, fontWeight: "500", textAlign: "center" },
});
