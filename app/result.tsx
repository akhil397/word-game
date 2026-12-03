import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Icon from "../components/Icon";
import { DARK, FONTS, LIGHT } from "../constants/theme";
import { useGame } from "../context/GameContext";

export default function Result() {
  const router = useRouter();
  const { userData } = useGame();
  const C = userData.darkMode ? DARK : LIGHT;

  const passed = userData.resultType === "pass";
  const level = userData.lastPlayedLevel;
  const stat = userData.levelStats?.[level] || { win: 0, fail: 0 };
  const total = stat.win + stat.fail || 1;
  const accuracy = Math.round((stat.win / total) * 100);

  const circumference = 2 * Math.PI * 48;
  const offset = circumference * (1 - accuracy / 100);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.surface }}
      contentContainerStyle={s.scroll}
    >
      {/* Hero */}
      <View style={s.hero}>
        <View style={[s.mascot, { backgroundColor: C.white }]}>
          <Text style={{ fontSize: 64 }}>{passed ? "🏆" : "💪"}</Text>
        </View>

        <View
          style={[
            s.pill,
            {
              backgroundColor: passed
                ? C.primaryContainer
                : C.tertiaryContainer,
            },
          ]}
        >
          <Text
            style={[
              s.pillText,
              {
                color: passed ? C.onPrimaryContainer : "#fff",
                fontFamily: FONTS.displayBold,
              },
            ]}
          >
            {passed ? "PASSED" : "LEVEL FAILED"}
          </Text>
        </View>

        <Text
          style={[s.h2, { color: C.onSurface, fontFamily: FONTS.displayBlack }]}
        >
          {passed ? "Great Job!" : "Almost There!"}
        </Text>
        <Text style={[s.heroText, { color: C.onVariant }]}>
          {passed
            ? `You crushed Level ${level}. Next challenge unlocked!`
            : `You scored ${stat.win}/10. Score 5+ to pass.`}
        </Text>
      </View>

      {/* Score card */}
      <View style={[s.scoreCard, { backgroundColor: C.white }]}>
        <View style={s.scoreRow}>
          <View
            style={{
              width: 112,
              height: 112,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Svg
              width={112}
              height={112}
              viewBox="0 0 120 120"
              style={{
                position: "absolute",
                transform: [{ rotate: "-90deg" }],
              }}
            >
              <Circle
                cx="60"
                cy="60"
                r="48"
                stroke={C.surfaceContainer}
                strokeWidth={12}
                fill="none"
              />
              <Circle
                cx="60"
                cy="60"
                r="48"
                stroke={passed ? C.primaryContainer : C.tertiaryContainer}
                strokeWidth={12}
                fill="none"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </Svg>
            <Text
              style={{
                fontSize: 24,
                color: passed ? C.primary : C.tertiary,
                fontFamily: FONTS.displayBlack,
              }}
            >
              {accuracy}%
            </Text>
            <Text
              style={{
                fontSize: 11,
                color: C.onVariant,
                fontFamily: FONTS.displayBold,
              }}
            >
              Accuracy
            </Text>
          </View>

          <View style={{ flex: 1, gap: 8 }}>
            <View style={[s.reward, { backgroundColor: C.surfaceLow }]}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <View
                  style={[
                    s.rewardIcon,
                    { backgroundColor: C.tertiaryContainer },
                  ]}
                >
                  <Icon name="bolt" size={16} color="#fff" />
                </View>
                <Text
                  style={{
                    color: C.onSurface,
                    fontFamily: FONTS.displayBold,
                    fontSize: 14,
                  }}
                >
                  Correct
                </Text>
              </View>
              <Text
                style={{
                  color: C.tertiary,
                  fontFamily: FONTS.display,
                  fontSize: 20,
                }}
              >
                {stat.win}
              </Text>
            </View>
            <View style={[s.reward, { backgroundColor: C.surfaceLow }]}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <View
                  style={[s.rewardIcon, { backgroundColor: C.errorContainer }]}
                >
                  <Icon name="close" size={16} color={C.onErrorContainer} />
                </View>
                <Text
                  style={{
                    color: C.onSurface,
                    fontFamily: FONTS.displayBold,
                    fontSize: 14,
                  }}
                >
                  Wrong
                </Text>
              </View>
              <Text
                style={{
                  color: C.error,
                  fontFamily: FONTS.display,
                  fontSize: 20,
                }}
              >
                {stat.fail}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={{ gap: 8, marginTop: 16 }}>
        {passed ? (
          <Pressable
            onPress={() => router.replace("/levels")}
            style={({ pressed }) => [
              s.btn,
              {
                backgroundColor: C.primaryContainer,
                transform: [{ translateY: pressed ? 4 : 0 }],
                shadowColor: "#16a34a",
              },
            ]}
          >
            <Icon name="arrow-forward" size={22} color={C.onPrimaryContainer} />
            <Text
              style={[
                s.btnText,
                { color: C.onPrimaryContainer, fontFamily: FONTS.displayBold },
              ]}
            >
              Next Level
            </Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => router.replace("/game")}
            style={({ pressed }) => [
              s.btn,
              {
                backgroundColor: C.secondaryContainer,
                transform: [{ translateY: pressed ? 4 : 0 }],
                shadowColor: "#003ea8",
              },
            ]}
          >
            <Icon name="replay" size={22} color={C.onSecContainer} />
            <Text
              style={[
                s.btnText,
                { color: C.onSecContainer, fontFamily: FONTS.displayBold },
              ]}
            >
              Try Again
            </Text>
          </Pressable>
        )}

        <Pressable
          onPress={() => router.replace("/levels")}
          style={({ pressed }) => [
            s.btn,
            {
              backgroundColor: C.surfaceHigh,
              transform: [{ translateY: pressed ? 4 : 0 }],
              shadowColor: "#b4c5ff",
            },
          ]}
        >
          <Icon name="map" size={22} color={C.onSecFixed} />
          <Text
            style={[
              s.btnText,
              { color: C.onSecFixed, fontFamily: FONTS.displayBold },
            ]}
          >
            Back to Levels
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 40 },
  hero: { alignItems: "center", paddingVertical: 16 },
  mascot: {
    width: 144,
    height: 144,
    borderRadius: 72,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: "#ef9900",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  pillText: { fontSize: 12, letterSpacing: 0.5 },
  h2: { fontSize: 26, letterSpacing: -0.3 },
  heroText: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 4,
    paddingHorizontal: 20,
  },
  scoreCard: {
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    shadowColor: "#0b1c30",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
  },
  scoreRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  reward: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
  },
  rewardIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  btnText: { fontSize: 16 },
});
