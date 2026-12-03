import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Icon from "../components/Icon";
import { DARK, FONTS, LIGHT } from "../constants/theme";
import { useGame } from "../context/GameContext";
import { TOTAL_LEVELS } from "../data/questions";

const LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCSK4AghPoapw69650FmuhPGIUN-gDmBpH55uEUymDQk34IpFFpIBkGhqylLX07bbpa0JVKcqKqaebffs66tTEYq5cAyNbi54KTAYBiGCp6-dtb9m5rez4kT6tXONThZXKEv67T_8Ba9uVfO-DCnNWNUnPL7b7mOBt5gaRSmLvBIxMyc6VwBJvjuUCQT5ZSMSh1BzF71B6tVZvDO7MGkr013r9KDPx1LX-2XwtGxDU";

export default function Levels() {
  const router = useRouter();
  const { userData, updateUser } = useGame();
  const [selected, setSelected] = useState<number>(userData.unlockedLevel);
  const C = userData.darkMode ? DARK : LIGHT;

  const levels = Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1);

  const statusOf = (n: number) => {
    if (userData.completedLevels.includes(n)) return "passed";
    if (n === userData.unlockedLevel) return "current";
    if (n < userData.unlockedLevel) return "passed";
    return "locked";
  };

  // ✅ ലെവൽ അമർത്തുമ്പോൾ നേരിട്ട് ഗെയിം പേജിലേക്ക് പോകുന്നു
  const handleSelect = (n: number, status: string) => {
    if (status === "locked") return;
    setSelected(n);
    updateUser({ lastPlayedLevel: n }); // ലെവൽ അപ്ഡേറ്റ് ചെയ്യുന്നു
    router.push("/game"); // ഗെയിം പേജിലേക്ക് പോകുന്നു
  };

  // ✅ CTA ബട്ടൺ അമർത്തുമ്പോൾ അവസാനം കളിച്ച ലെവൽ റെസ്യൂം ചെയ്യുന്നു
  const handleContinue = () => {
    const levelToPlay = selected || userData.lastPlayedLevel;
    updateUser({ lastPlayedLevel: levelToPlay });
    router.push("/game");
  };

  const ctaMode = statusOf(selected) === "passed" ? "replay" : "resume";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.surface }}
      contentContainerStyle={s.scroll}
    >
      {/* Header */}
      <View style={s.header}>
        <View style={s.brand}>
          <Image source={{ uri: LOGO }} style={s.logo} />
          <Text
            style={[
              s.brandText,
              { color: C.primary, fontFamily: FONTS.displayBlack },
            ]}
          >
            WordPlay
          </Text>
        </View>
        <View style={[s.avatar, { backgroundColor: C.secondary }]}>
          <Text style={{ color: "#fff", fontFamily: FONTS.displayBold }}>
            {userData.name?.[0]?.toUpperCase() || "P"}
          </Text>
        </View>
      </View>

      {/* Title */}
      <View style={s.title}>
        <Text
          style={[
            s.titleH,
            { color: C.onSurface, fontFamily: FONTS.displayBlack },
          ]}
        >
          Choose Level
        </Text>
        <Text style={{ color: C.onVariant, fontSize: 14 }}>
          10 Questions per Level • Replay anytime
        </Text>
      </View>

      {/* Progress */}
      <View style={[s.progressBox, { backgroundColor: C.surfaceContainer }]}>
        <View style={s.progressTop}>
          <Icon name="star" size={20} color={C.primary} />
          <Text
            style={[
              s.progressText,
              { color: C.onSurface, fontFamily: FONTS.displayBold },
            ]}
          >
            {userData.completedLevels.length} / {TOTAL_LEVELS} Levels Done
          </Text>
        </View>
        <View style={[s.barOuter, { backgroundColor: C.surfaceHighest }]}>
          <View
            style={[
              s.barInner,
              {
                width: `${(userData.completedLevels.length / TOTAL_LEVELS) * 100}%`,
                backgroundColor: C.primaryContainer,
              },
            ]}
          />
        </View>
        <Text
          style={[
            s.progressBottom,
            { color: C.onVariant, fontFamily: FONTS.displayBold },
          ]}
        >
          {Math.round((userData.completedLevels.length / TOTAL_LEVELS) * 100)}%
          Mastered
        </Text>
      </View>

      {/* Grid */}
      <View style={s.grid}>
        {levels.map((n) => {
          const status = statusOf(n);
          const isBoss = n === TOTAL_LEVELS;
          const stat = userData.levelStats?.[n] || { win: 0, fail: 0 };

          if (status === "passed") {
            return (
              <Pressable
                key={n}
                onPress={() => handleSelect(n, status)}
                style={({ pressed }) => [
                  s.cell,
                  {
                    backgroundColor: C.secondaryContainer,
                    transform: [{ translateY: pressed ? 4 : 0 }],
                    shadowColor: "#003ea8",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 1,
                    shadowRadius: 0,
                    elevation: 4,
                  },
                ]}
              >
                <View style={s.cellTop}>
                  <View style={s.check}>
                    <Icon name="check" size={16} color="#fff" />
                  </View>
                  <View style={{ flexDirection: "row", gap: 2 }}>
                    <Icon name="star" size={12} color={C.tertiaryFixed} />
                    <Icon name="star" size={12} color={C.tertiaryFixed} />
                    <Icon name="star" size={12} color={C.tertiaryFixed} />
                  </View>
                </View>
                <Text
                  style={[
                    s.levelNum,
                    { color: "#fff", fontFamily: FONTS.displayBlack },
                  ]}
                >
                  {String(n).padStart(2, "0")}
                </Text>
                <View style={s.passedLabel}>
                  <Text
                    style={[
                      s.passedLabelText,
                      { fontFamily: FONTS.displayBold },
                    ]}
                  >
                    {stat.win}/10 Done
                  </Text>
                </View>
              </Pressable>
            );
          }

          if (status === "current") {
            return (
              <Pressable
                key={n}
                onPress={() => handleSelect(n, status)}
                style={({ pressed }) => [
                  s.cell,
                  {
                    backgroundColor: C.primaryContainer,
                    borderWidth: 4,
                    borderColor: C.primaryFixed,
                    transform: [{ translateY: pressed ? 4 : 0 }],
                    shadowColor: "#005321",
                    shadowOffset: { width: 0, height: 5 },
                    shadowOpacity: 1,
                    shadowRadius: 0,
                    elevation: 5,
                  },
                ]}
              >
                <View style={s.cellTop}>
                  <View style={[s.nowBadge, { backgroundColor: C.white }]}>
                    <Text
                      style={{
                        color: C.primary,
                        fontFamily: FONTS.displayBlack,
                        fontSize: 10,
                        letterSpacing: 0.5,
                      }}
                    >
                      NOW
                    </Text>
                  </View>
                  <Icon name="play-circle-filled" size={18} color="#fff" />
                </View>
                <Text
                  style={[
                    s.levelNum,
                    {
                      color: "#fff",
                      fontFamily: FONTS.displayBlack,
                      fontSize: 32,
                    },
                  ]}
                >
                  {String(n).padStart(2, "0")}
                </Text>
                <View style={[s.inprogress, { backgroundColor: C.white }]}>
                  <View
                    style={[s.dot, { backgroundColor: C.primaryContainer }]}
                  />
                  <Text
                    style={{
                      color: C.primaryContainer,
                      fontFamily: FONTS.displayBlack,
                      fontSize: 10,
                    }}
                  >
                    In Progress
                  </Text>
                </View>
              </Pressable>
            );
          }

          return (
            <View
              key={n}
              style={[
                s.cell,
                {
                  backgroundColor: C.surfaceHigh,
                  shadowColor: "#cbdbf5",
                  shadowOffset: { width: 0, height: 3 },
                  shadowOpacity: 1,
                  shadowRadius: 0,
                  elevation: 3,
                  opacity: 0.7,
                },
              ]}
            >
              <View style={s.cellTop}>
                <View />
                <Icon
                  name={isBoss ? "military-tech" : "lock"}
                  size={18}
                  color={isBoss ? C.tertiaryContainer : C.outline}
                />
              </View>
              <Text
                style={[
                  s.levelNum,
                  {
                    color: C.outline,
                    opacity: 0.4,
                    fontFamily: FONTS.displayBlack,
                  },
                ]}
              >
                {String(n).padStart(2, "0")}
              </Text>
              <View
                style={[s.lockedLabel, { backgroundColor: C.surfaceContainer }]}
              >
                <Text
                  style={{
                    color: C.outline,
                    fontFamily: FONTS.display,
                    fontSize: 10,
                  }}
                >
                  {isBoss ? "Boss Exam" : "Locked"}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Tip */}
      <View style={[s.tip, { backgroundColor: C.surfaceLow }]}>
        <View style={[s.tipIcon, { backgroundColor: C.tertiaryFixed }]}>
          <Icon name="lightbulb" size={20} color={C.onTertiaryFixed} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: C.onSurface,
              fontFamily: FONTS.displayBold,
              fontSize: 14,
            }}
          >
            Pro Tip
          </Text>
          <Text style={{ color: C.onVariant, fontSize: 13, marginTop: 2 }}>
            Replaying passed levels boosts your overall Mastery % and keeps your
            streak alive!
          </Text>
        </View>
      </View>

      {/* CTA */}
      <Pressable
        onPress={handleContinue}
        style={({ pressed }) => [
          s.cta,
          {
            backgroundColor:
              ctaMode === "replay" ? C.secondaryContainer : C.primaryContainer,
            transform: [{ translateY: pressed ? 4 : 0 }],
            shadowColor: ctaMode === "replay" ? "#003ea8" : "#005321",
          },
        ]}
      >
        <Text
          style={[
            s.ctaText,
            {
              color:
                ctaMode === "replay" ? C.onSecContainer : C.onPrimaryContainer,
              fontFamily: FONTS.displayBold,
            },
          ]}
        >
          {ctaMode === "replay"
            ? `Replay Level ${selected}`
            : `Resume Level ${selected}`}
        </Text>
        <Icon
          name={ctaMode === "replay" ? "replay" : "arrow-forward"}
          size={22}
          color={ctaMode === "replay" ? C.onSecContainer : C.onPrimaryContainer}
        />
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 120 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 6 },
  logo: { width: 32, height: 32, borderRadius: 8 },
  brandText: { fontSize: 18 },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { alignItems: "center", paddingVertical: 12, gap: 4 },
  titleH: { fontSize: 26, letterSpacing: -0.3 },
  progressBox: { padding: 16, borderRadius: 12, marginBottom: 16 },
  progressTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  progressText: { fontSize: 14 },
  barOuter: { width: "100%", height: 12, borderRadius: 999, padding: 2 },
  barInner: { height: "100%", borderRadius: 999 },
  progressBottom: { fontSize: 12, marginTop: 6 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 16 },
  cell: {
    width: "31%",
    aspectRatio: 1,
    borderRadius: 12,
    padding: 8,
    justifyContent: "space-between",
    alignItems: "center",
  },
  cellTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  levelNum: { fontSize: 24 },
  passedLabel: {
    width: "100%",
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
  },
  passedLabelText: { color: "#fff", fontSize: 11 },
  nowBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 999 },
  inprogress: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    paddingVertical: 2,
    borderRadius: 999,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  lockedLabel: {
    width: "100%",
    paddingVertical: 2,
    borderRadius: 999,
    alignItems: "center",
  },
  tip: {
    flexDirection: "row",
    gap: 8,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  tipIcon: { padding: 8, borderRadius: 999, alignSelf: "flex-start" },
  cta: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  ctaText: { fontSize: 16, letterSpacing: 0.3 },
});
