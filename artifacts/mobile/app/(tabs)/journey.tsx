import { Feather } from "@expo/vector-icons";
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

export default function JourneyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isLessonCompleted, isLessonUnlocked, courseCompletion } =
    useProgress();

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{
        paddingBottom: 120 + bottomPad,
        paddingHorizontal: 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 20 }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Your Journey
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {courseCompletion}% of course complete
        </Text>
        <View style={styles.progressBarWrapper}>
          <ProgressBar progress={courseCompletion} height={6} />
        </View>
      </View>

      {/* Lessons List */}
      <View style={styles.list}>
        {LESSONS.map((lesson, index) => {
          const completed = isLessonCompleted(lesson.id);
          const unlocked = isLessonUnlocked(lesson.id);
          const isCurrent = !completed && unlocked;

          const nodeColor = completed
            ? colors.primary
            : isCurrent
              ? colors.secondary
              : colors.locked;

          const borderColor = completed
            ? colors.primary + "40"
            : isCurrent
              ? colors.secondary + "40"
              : colors.border;

          return (
            <TouchableOpacity
              key={lesson.id}
              disabled={!unlocked}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
              activeOpacity={0.75}
            >
              <View
                style={[
                  styles.lessonRow,
                  {
                    backgroundColor: colors.card,
                    borderRadius: colors.radius,
                    borderColor,
                  },
                ]}
              >
                {/* Node */}
                <View
                  style={[
                    styles.node,
                    {
                      backgroundColor: nodeColor,
                      shadowColor: nodeColor,
                    },
                  ]}
                >
                  {completed ? (
                    <Feather name="check" size={18} color="white" />
                  ) : isCurrent ? (
                    <Text style={styles.nodeNumber}>{index + 1}</Text>
                  ) : (
                    <Feather
                      name="lock"
                      size={15}
                      color={colors.lockedForeground}
                    />
                  )}
                </View>

                {/* Info */}
                <View style={styles.info}>
                  <View style={styles.titleRow}>
                    <Text
                      style={[
                        styles.lessonTitle,
                        {
                          color: unlocked
                            ? colors.foreground
                            : colors.lockedForeground,
                        },
                      ]}
                    >
                      {lesson.title}
                    </Text>
                    {isCurrent && (
                      <View
                        style={[
                          styles.currentPill,
                          { backgroundColor: colors.secondary + "20" },
                        ]}
                      >
                        <Text
                          style={[
                            styles.currentPillText,
                            { color: colors.secondary },
                          ]}
                        >
                          CURRENT
                        </Text>
                      </View>
                    )}
                    {completed && (
                      <View
                        style={[
                          styles.currentPill,
                          { backgroundColor: colors.primary + "20" },
                        ]}
                      >
                        <Text
                          style={[
                            styles.currentPillText,
                            { color: colors.primary },
                          ]}
                        >
                          DONE
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.lessonSubtitle,
                      { color: colors.mutedForeground },
                    ]}
                  >
                    {lesson.subtitle}
                  </Text>
                  <View style={styles.metaRow}>
                    <Feather
                      name="clock"
                      size={12}
                      color={colors.mutedForeground}
                    />
                    <Text
                      style={[
                        styles.metaText,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      ~7 min
                    </Text>
                    <Text style={[styles.metaDot, { color: colors.mutedForeground }]}>
                      ·
                    </Text>
                    <Feather
                      name="star"
                      size={12}
                      color={colors.accent}
                    />
                    <Text style={[styles.metaText, { color: colors.accent }]}>
                      {lesson.xpReward} XP
                    </Text>
                  </View>
                </View>

                {/* Arrow */}
                {unlocked && !completed && (
                  <Feather
                    name="chevron-right"
                    size={20}
                    color={colors.mutedForeground}
                  />
                )}
              </View>

              {/* Connector line (not after last item) */}
              {index < LESSONS.length - 1 && (
                <View style={styles.connectorWrapper}>
                  <View
                    style={[
                      styles.connector,
                      {
                        backgroundColor: completed
                          ? colors.primary
                          : colors.border,
                      },
                    ]}
                  />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginBottom: 28 },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 4 },
  subtitle: { fontSize: 14, marginBottom: 14 },
  progressBarWrapper: { marginTop: 4 },
  list: {},
  lessonRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    gap: 14,
  },
  node: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  nodeNumber: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
  info: { flex: 1 },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
    marginBottom: 3,
  },
  lessonTitle: { fontSize: 16, fontWeight: "600" },
  lessonSubtitle: { fontSize: 13, marginBottom: 6 },
  currentPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  currentPillText: { fontSize: 9, fontWeight: "700", letterSpacing: 0.5 },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: { fontSize: 12 },
  metaDot: { fontSize: 12, marginHorizontal: 2 },
  connectorWrapper: {
    alignItems: "center",
    paddingLeft: 36,
  },
  connector: {
    width: 2,
    height: 16,
    marginVertical: 2,
  },
});
