import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import Icon from "../components/Icon";
import { DARK, FONTS, LIGHT } from "../constants/theme";
import { useGame } from "../context/GameContext";

const AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCcHAJ644_MwCCQzHIT0KY0EC7r_hci_ikD1ELJlcOhoC3CQChoKMiqJWXRy9hHn7W5R41y75QWTO9BBNyqkInq-qXEx0sgNLyrknMk8PtlU2_i5lKxHEy0oUj9zdy3LiGqYbg3gz59nQXwg3dCF_fsCcQODgrUVGu6Umm937MW_LqI9Y-b3yVrZoYz6vrfvkAkAo17zqrKizuru4MCfhLqaDg34rXMEJxQXv8nhtc";

export default function Dashboard() {
  const router = useRouter();
  const { userData } = useGame();
  const [open, setOpen] = useState(true);
  const C = userData.darkMode ? DARK : LIGHT;

  // ✅ കൃത്യമായ കണക്കുകൂട്ടൽ:
  // totalPlayed = totalWin + totalFail (ഇത് എപ്പോഴും ശരിയായിരിക്കും)
  const totalAttempts = userData.totalWin + userData.totalFail;
  const accuracy =
    totalAttempts === 0
      ? 0
      : Math.round((userData.totalWin / totalAttempts) * 100);

  // Fail % = 100 - Accuracy (ഇത് എപ്പോഴും 0-100 ന് ഇടയിൽ)
  const failPercent = 100 - accuracy;

  const circumference = 2 * Math.PI * 48;
  const offset = circumference * (1 - accuracy / 100);

  const history = useMemo(() => {
    return Object.entries(userData.levelStats || {})
      .map(([k, v]) => ({ level: Number(k), ...v }))
      .sort((a, b) => b.level - a.level);
  }, [userData.levelStats]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.surface }}
      contentContainerStyle={s.scroll}
    >
      {/* Greeting card */}
      <View style={[s.card, { backgroundColor: C.white }]}>
        <View style={s.greetRow}>
          <View style={s.greetLeft}>
            <View style={{ position: "relative" }}>
              <Image source={{ uri: AVATAR }} style={s.avatar} />
              <View
                style={[s.lvlBadge, { backgroundColor: C.primaryContainer }]}
              >
                <Text
                  style={[
                    s.lvlText,
                    { color: "#004b1e", fontFamily: FONTS.displayBold },
                  ]}
                >
                  Lvl {userData.lastPlayedLevel}
                </Text>
              </View>
            </View>
            <View style={{ marginLeft: 8, flex: 1 }}>
              <Text
                style={[
                  s.greetTitle,
                  { color: C.onSurface, fontFamily: FONTS.displayBold },
                ]}
              >
                Hello, {userData.name || "Rahul"}! 👋
              </Text>
              <View style={s.greetSub}>
                <Text
                  style={{
                    color: C.primary,
                    fontFamily: FONTS.semiBold,
                    fontSize: 13,
                  }}
                >
                  തുടരൂ!
                </Text>
                <Text style={{ color: C.onVariant, fontSize: 13 }}>
                  {" "}
                  Keep the rhythm going
                </Text>
              </View>
            </View>
          </View>
          <Pressable
            onPress={() => router.push("/settings")}
            style={[s.iconBtn, { backgroundColor: C.surfaceContainer }]}
          >
            <Icon name="tune" size={20} color={C.onSurface} />
          </Pressable>
        </View>
      </View>

      {/* Mastery */}
      <View style={[s.card, { backgroundColor: C.white }]}>
        <View style={s.sectionHead}>
          <View>
            <Text
              style={[
                s.smallLabel,
                { color: C.primary, fontFamily: FONTS.displayBold },
              ]}
            >
              PROFICIENCY RADAR
            </Text>
            <Text
              style={[
                s.sectionTitle,
                { color: C.onSurface, fontFamily: FONTS.displayBold },
              ]}
            >
              Learning Mastery Status
            </Text>
          </View>
          <View style={[s.pill, { backgroundColor: C.surfaceLow }]}>
            <Icon name="info" size={14} color={C.secondary} />
            <Text
              style={{
                fontSize: 12,
                color: C.onVariant,
                fontFamily: FONTS.displayBold,
              }}
            >
              Wins / Total
            </Text>
          </View>
        </View>

        <View style={s.masteryRow}>
          <View
            style={{
              width: 144,
              height: 144,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Svg
              width={144}
              height={144}
              viewBox="0 0 120 120"
              style={{
                position: "absolute",
                transform: [{ rotate: "-90deg" }],
              }}
            >
              <Defs>
                <LinearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#22c55e" />
                  <Stop offset="100%" stopColor="#316bf3" />
                </LinearGradient>
              </Defs>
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
                stroke="url(#g)"
                strokeWidth={12}
                fill="none"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </Svg>
            <Text
              style={{
                fontSize: 26,
                fontFamily: FONTS.displayBlack,
                color: C.onSurface,
              }}
            >
              {accuracy}
              <Text style={{ fontSize: 16, color: C.primary }}>%</Text>
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: FONTS.displayBold,
                color: C.onVariant,
              }}
            >
              Accuracy
            </Text>
          </View>

          <View style={{ flex: 1, gap: 8, marginLeft: 12 }}>
            <View style={s.miniGrid}>
              <View style={[s.mini, { backgroundColor: C.surfaceLow }]}>
                <Text
                  style={[
                    s.miniLabel,
                    { color: C.onVariant, fontFamily: FONTS.displayBold },
                  ]}
                >
                  Wins / Total
                </Text>
                {/* ✅ ഇവിടെ totalAttempts ഉപയോഗിക്കുന്നു (8/1 അല്ല, 8/10 ആണ്) */}
                <Text
                  style={[
                    s.miniVal,
                    { color: C.onSurface, fontFamily: FONTS.display },
                  ]}
                >
                  {userData.totalWin} / {totalAttempts}
                </Text>
              </View>
              <View style={[s.mini, { backgroundColor: C.surfaceLow }]}>
                <Text
                  style={[
                    s.miniLabel,
                    { color: C.onVariant, fontFamily: FONTS.displayBold },
                  ]}
                >
                  Levels Done
                </Text>
                <Text
                  style={[
                    s.miniVal,
                    { color: C.primary, fontFamily: FONTS.display },
                  ]}
                >
                  {userData.completedLevels.length}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Stats header */}
      <View style={s.statsHead}>
        <Text
          style={[
            s.statsTitle,
            { color: C.onSurface, fontFamily: FONTS.display },
          ]}
        >
          Performance Overview
        </Text>
        <Text
          style={{
            color: C.secondary,
            fontFamily: FONTS.displayBold,
            fontSize: 12,
          }}
        >
          All Time
        </Text>
      </View>

      <View style={s.grid2}>
        <StatCard
          color={C}
          label="Total Wins"
          value={userData.totalWin}
          pct={`${accuracy}%`}
          bg="#6bff8f"
          fg="#002109"
          icon="check-circle"
          iconBg="rgba(34,197,94,0.15)"
          iconFg="#006e2f"
        />
        <StatCard
          color={C}
          label="Total Fails"
          value={userData.totalFail}
          pct={`${failPercent}%`}
          bg="#ffdad6"
          fg="#93000a"
          icon="replay"
          iconBg="rgba(255,218,214,0.6)"
          iconFg="#ba1a1a"
        />
        <StatCard
          color={C}
          label="Last Played"
          value={userData.lastPlayedLevel}
          pct="Active"
          bg="#dbe1ff"
          fg="#00174b"
          icon="star"
          iconBg="#dbe1ff"
          iconFg="#003ea8"
          isLevel
        />
        <StatCard
          color={C}
          label="Questions Solved"
          value={userData.totalWin + userData.totalFail}
          pct="Puzzles"
          bg="#ffddb8"
          fg="#653e00"
          icon="extension"
          iconBg="#ffddb8"
          iconFg="#653e00"
        />
      </View>

      {/* History */}
      <View style={[s.card, { backgroundColor: C.white }]}>
        <View style={s.historyHead}>
          <View style={{ flex: 1 }}>
            <Text
              style={[
                s.histTitle,
                { color: C.onSurface, fontFamily: FONTS.display },
              ]}
            >
              Level History Breakdown
            </Text>
            <Text style={{ color: C.onVariant, fontSize: 13 }}>
              Recent progression by module
            </Text>
          </View>
          <Pressable onPress={() => setOpen(!open)} style={s.toggle}>
            <Text
              style={{
                color: C.secondary,
                fontFamily: FONTS.displayBold,
                fontSize: 12,
              }}
            >
              {open ? "Hide Details" : "View Details"}
            </Text>
            <Icon
              name={open ? "expand-less" : "expand-more"}
              size={16}
              color={C.secondary}
            />
          </Pressable>
        </View>

        {open && (
          <View style={{ marginTop: 12, gap: 8 }}>
            {history.length === 0 && (
              <Text
                style={{
                  color: C.onVariant,
                  textAlign: "center",
                  paddingVertical: 12,
                }}
              >
                No levels played yet
              </Text>
            )}
            {history.map(({ level, win, fail }) => {
              const total = win + fail || 1;
              const pct = (win / total) * 100;
              return (
                <View
                  key={level}
                  style={[s.histRow, { backgroundColor: C.surfaceLow }]}
                >
                  <View style={s.histTop}>
                    <View style={s.histLeft}>
                      <View
                        style={[s.histNum, { backgroundColor: C.secondary }]}
                      >
                        <Text
                          style={{
                            color: "#fff",
                            fontSize: 11,
                            fontFamily: FONTS.displayBold,
                          }}
                        >
                          {level}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: C.onSurface,
                          fontFamily: FONTS.displayBold,
                          fontSize: 14,
                        }}
                      >
                        Level {level}
                      </Text>
                    </View>
                    <Text
                      style={{
                        color: C.primary,
                        fontFamily: FONTS.displayBold,
                        fontSize: 12,
                      }}
                    >
                      {pct === 100 ? "⭐ " : ""}
                      {win} / {total} Won
                    </Text>
                  </View>
                  <View
                    style={[s.bar, { backgroundColor: C.surfaceContainer }]}
                  >
                    <View
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        backgroundColor: C.primary,
                      }}
                    />
                    <View style={{ flex: 1, backgroundColor: "#ffdad6" }} />
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {/* CTA */}
      <Pressable
        onPress={() => router.push("/levels")}
        style={({ pressed }) => [
          s.cta,
          {
            backgroundColor: C.primaryContainer,
            transform: [{ translateY: pressed ? 4 : 0 }],
          },
        ]}
      >
        <Icon name="play-circle-filled" size={28} color="#004b1e" />
        <Text
          style={[
            s.ctaText,
            { color: "#004b1e", fontFamily: FONTS.displayBold },
          ]}
        >
          PLAY NEXT LEVEL (LVL {userData.unlockedLevel})
        </Text>
        <Icon name="graphic-eq" size={28} color="#004b1e" />
      </Pressable>
    </ScrollView>
  );
}

function StatCard({
  color: C,
  label,
  value,
  pct,
  bg,
  fg,
  icon,
  iconBg,
  iconFg,
  isLevel,
}: any) {
  return (
    <View style={[s.stat, { backgroundColor: C.white }]}>
      <View style={s.statTop}>
        <View style={[s.statIcon, { backgroundColor: iconBg }]}>
          <Icon name={icon} size={20} color={iconFg} />
        </View>
        <View style={[s.statPct, { backgroundColor: bg }]}>
          <Text
            style={{ color: fg, fontFamily: FONTS.displayBold, fontSize: 11 }}
          >
            {pct}
          </Text>
        </View>
      </View>
      <View style={{ marginTop: 8 }}>
        {isLevel ? (
          <View
            style={{ flexDirection: "row", alignItems: "baseline", gap: 4 }}
          >
            <Text
              style={{
                color: C.onVariant,
                fontFamily: FONTS.displayBold,
                fontSize: 13,
              }}
            >
              Level
            </Text>
            <Text
              style={[
                s.statVal,
                { color: C.onSurface, fontFamily: FONTS.displayBlack },
              ]}
            >
              {value}
            </Text>
          </View>
        ) : (
          <Text
            style={[
              s.statVal,
              { color: C.onSurface, fontFamily: FONTS.displayBlack },
            ]}
          >
            {value}
          </Text>
        )}
        <Text
          style={{
            color: C.onVariant,
            fontFamily: FONTS.displayBold,
            fontSize: 13,
          }}
        >
          {label}
        </Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 120,
    gap: 12,
  },
  card: { borderRadius: 12, padding: 16 },
  greetRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greetLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  lvlBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
  },
  lvlText: { fontSize: 11 },
  greetTitle: { fontSize: 18, lineHeight: 24 },
  greetSub: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  smallLabel: { fontSize: 11, letterSpacing: 0.5 },
  sectionTitle: { fontSize: 20, marginTop: 2 },
  pill: {
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    alignItems: "center",
  },
  masteryRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  miniGrid: { gap: 8 },
  mini: { padding: 10, borderRadius: 8 },
  miniLabel: { fontSize: 11 },
  miniVal: { fontSize: 18 },
  statsHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  statsTitle: { fontSize: 18 },
  grid2: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  stat: {
    width: "48.5%",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#cbd5e1",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  statTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  statPct: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  statVal: { fontSize: 26, lineHeight: 30 },
  historyHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  histTitle: { fontSize: 18 },
  toggle: { flexDirection: "row", alignItems: "center", gap: 2 },
  histRow: { padding: 8, borderRadius: 12, gap: 6 },
  histTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  histLeft: { flexDirection: "row", alignItems: "center", gap: 4 },
  histNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  bar: {
    height: 10,
    borderRadius: 999,
    overflow: "hidden",
    flexDirection: "row",
  },
  cta: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 8,
    shadowColor: "#16a34a",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  ctaText: { fontSize: 18, letterSpacing: 0.5, flex: 1, textAlign: "center" },
});
