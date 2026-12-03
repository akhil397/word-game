import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Icon from "../components/Icon";
import { DARK, FONTS, LIGHT, R } from "../constants/theme";
import { useGame } from "../context/GameContext";

const LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCSK4AghPoapw69650FmuhPGIUN-gDmBpH55uEUymDQk34IpFFpIBkGhqylLX07bbpa0JVKcqKqaebffs66tTEYq5cAyNbi54KTAYBiGCp6-dtb9m5rez4kT6tXONThZXKEv67T_8Ba9uVfO-DCnNWNUnPL7b7mOBt5gaRSmLvBIxMyc6VwBJvjuUCQT5ZSMSh1BzF71B6tVZvDO7MGkr013r9KDPx1LX-2XwtGxDU";

export default function Welcome() {
  const router = useRouter();
  const { userData, updateUser } = useGame();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const C = userData.darkMode ? DARK : LIGHT;

  const start = () => {
    const n = name.trim() || "Explorer";
    setLoading(true);
    setTimeout(() => {
      updateUser({ name: n });
      router.replace("/dashboard");
    }, 500);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.surface }}
      contentContainerStyle={s.scroll}
    >
      {/* Top bar */}
      <View style={s.topbar}>
        <View style={s.brand}>
          <Image source={{ uri: LOGO }} style={s.logo} />
          <View>
            <Text
              style={[
                s.brandTitle,
                { color: C.secondary, fontFamily: FONTS.display },
              ]}
            >
              Word<Text style={{ color: C.primaryContainer }}>Play</Text>
            </Text>
            <Text
              style={[
                s.brandSub,
                { color: C.outline, fontFamily: FONTS.displayBold },
              ]}
            >
              ഇംഗ്ലീഷ് പഠിക്കാം
            </Text>
          </View>
        </View>
      </View>

      {/* Hero */}
      <View style={[s.hero, { backgroundColor: C.surfaceContainer }]}>
        <View style={[s.heroBadge, { backgroundColor: C.white }]}>
          <Icon name="auto-awesome" size={14} color={C.primary} />
          <Text
            style={[
              s.heroBadgeText,
              { color: C.primary, fontFamily: FONTS.display },
            ]}
          >
            വേഗത്തിൽ പഠിക്കാം • Easy & Fast
          </Text>
        </View>
        <Text
          style={[
            s.heroTitle,
            { color: C.onSurface, fontFamily: FONTS.displayBlack },
          ]}
        >
          How to Play WordPlay
        </Text>
        <Text
          style={[
            s.heroText,
            { color: C.onVariant, fontFamily: FONTS.regular },
          ]}
        >
          Master English through Malayalam sentence puzzles in minutes a day!
        </Text>
      </View>

      {/* Step 1 */}
      <View style={[s.step, { backgroundColor: C.white }]}>
        <View style={[s.stepNum, { backgroundColor: C.secondaryFixed }]}>
          <Text
            style={[
              s.stepNumText,
              { color: C.onSecFixed, fontFamily: FONTS.displayBold },
            ]}
          >
            1
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={s.stepHead}>
            <Text
              style={[
                s.stepTitle,
                { color: C.onSurface, fontFamily: FONTS.display },
              ]}
            >
              See Malayalam Prompt
            </Text>
            <Icon name="visibility" size={18} color={C.secondary} />
          </View>
          <Text
            style={[
              s.stepBody,
              { color: C.onVariant, fontFamily: FONTS.regular },
            ]}
          >
            Read the target sentence in natural Malayalam script.
          </Text>
          <View style={[s.malChip, { backgroundColor: C.surfaceContainer }]}>
            <Text style={{ color: C.onSurface, fontSize: 15 }}>
              "ഞാൻ ഇന്ന് വരും"
            </Text>
          </View>
        </View>
      </View>

      {/* Step 2 */}
      <View style={[s.step, { backgroundColor: C.white }]}>
        <View style={[s.stepNum, { backgroundColor: C.primaryFixed }]}>
          <Text
            style={[
              s.stepNumText,
              { color: C.onPrimaryFixed, fontFamily: FONTS.displayBold },
            ]}
          >
            2
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={s.stepHead}>
            <Text
              style={[
                s.stepTitle,
                { color: C.onSurface, fontFamily: FONTS.display },
              ]}
            >
              Tap English Words
            </Text>
            <Icon name="touch-app" size={18} color={C.primaryContainer} />
          </View>
          <Text
            style={[
              s.stepBody,
              { color: C.onVariant, fontFamily: FONTS.regular },
            ]}
          >
            Select jumbled words in the correct grammatical order.
          </Text>
          <View style={s.chipRow}>
            {["I", "will", "come", "today"].map((c) => (
              <View
                key={c}
                style={[s.chip, { backgroundColor: C.surfaceHigh }]}
              >
                <Text
                  style={{
                    fontFamily: FONTS.displayBold,
                    fontSize: 12,
                    color: C.onSurface,
                  }}
                >
                  {c}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Step 3 */}
      <View style={[s.step, { backgroundColor: C.white }]}>
        <View style={[s.stepNum, { backgroundColor: C.tertiaryFixed }]}>
          <Text
            style={[
              s.stepNumText,
              { color: C.onTertiaryFixed, fontFamily: FONTS.displayBold },
            ]}
          >
            3
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={s.stepHead}>
            <Text
              style={[
                s.stepTitle,
                { color: C.onSurface, fontFamily: FONTS.display },
              ]}
            >
              Complete 10 Questions
            </Text>
            <Icon name="military-tech" size={18} color={C.tertiaryContainer} />
          </View>
          <Text
            style={[
              s.stepBody,
              { color: C.onVariant, fontFamily: FONTS.regular },
            ]}
          >
            Finish rounds to unlock levels, maintain streaks, and boost score.
          </Text>
          <View style={s.rewardRow}>
            <Icon name="lock-open" size={16} color={C.secondary} />
            <Text
              style={{
                color: C.secondary,
                fontSize: 12,
                fontFamily: FONTS.displayBold,
              }}
            >
              New Stage
            </Text>
          </View>
        </View>
      </View>

      {/* Name card */}
      <View style={[s.nameCard, { backgroundColor: C.white }]}>
        <View style={s.nameHead}>
          <View style={[s.nameIcon, { backgroundColor: C.secondaryFixed }]}>
            <Icon name="face" size={16} color={C.onSecFixed} />
          </View>
          <Text
            style={[
              s.nameLabel,
              { color: C.onSurface, fontFamily: FONTS.display },
            ]}
          >
            What's your name, explorer?
          </Text>
        </View>
        <View style={[s.inputWrap, { backgroundColor: C.surfaceContainer }]}>
          <Icon name="badge" size={20} color={C.outline} />
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Rahul, Ananya..."
            placeholderTextColor={C.outline}
            onSubmitEditing={start}
            returnKeyType="go"
            style={[s.input, { color: C.onSurface, fontFamily: FONTS.regular }]}
          />
        </View>
        <Pressable
          onPress={start}
          disabled={loading}
          style={({ pressed }) => [
            s.startBtn,
            {
              backgroundColor: C.primaryContainer,
              transform: [{ translateY: pressed ? 4 : 0 }],
            },
          ]}
        >
          {loading ? (
            <>
              <Text
                style={[
                  s.startText,
                  {
                    color: C.onPrimaryContainer,
                    fontFamily: FONTS.displayBold,
                  },
                ]}
              >
                Starting...
              </Text>
              <ActivityIndicator size="small" color={C.onPrimaryContainer} />
            </>
          ) : (
            <>
              <Text
                style={[
                  s.startText,
                  {
                    color: C.onPrimaryContainer,
                    fontFamily: FONTS.displayBold,
                  },
                ]}
              >
                Start Playing
              </Text>
              <Icon
                name="arrow-forward"
                size={20}
                color={C.onPrimaryContainer}
              />
            </>
          )}
        </Pressable>
      </View>

      <View style={s.note}>
        <Icon name="cloud-done" size={16} color={C.outline} />
        <Text
          style={{
            fontSize: 13,
            color: C.outline,
            textAlign: "center",
            marginLeft: 6,
          }}
        >
          Already played? Progress is saved automatically on this device.
        </Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: 16, paddingBottom: 40 },
  topbar: { paddingVertical: 12 },
  brand: { flexDirection: "row", alignItems: "center", gap: 8 },
  logo: { width: 40, height: 40, borderRadius: 12 },
  brandTitle: { fontSize: 18, lineHeight: 22 },
  brandSub: { fontSize: 12, marginTop: 2 },
  hero: { borderRadius: R.lg, padding: 20, marginBottom: 20, gap: 8 },
  heroBadge: {
    flexDirection: "row",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: R.pill,
    alignSelf: "flex-start",
    alignItems: "center",
  },
  heroBadgeText: { fontSize: 12 },
  heroTitle: { fontSize: 26, lineHeight: 32, letterSpacing: -0.3 },
  heroText: { fontSize: 14, lineHeight: 20 },
  step: {
    flexDirection: "row",
    gap: 14,
    padding: 14,
    borderRadius: R.md,
    marginBottom: 12,
  },
  stepNum: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: { fontSize: 20 },
  stepHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stepTitle: { fontSize: 17 },
  stepBody: { fontSize: 13, marginTop: 2, lineHeight: 19 },
  malChip: {
    marginTop: 8,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
  chip: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  rewardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 8,
  },
  nameCard: { borderRadius: R.lg, padding: 16, marginBottom: 16, marginTop: 4 },
  nameHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  nameIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  nameLabel: { fontSize: 17 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: R.md,
    marginBottom: 16,
    height: 48,
  },
  input: { flex: 1, marginLeft: 8, fontSize: 16 },
  startBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: R.md,
    shadowColor: "#16a34a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  startText: { fontSize: 16, letterSpacing: 0.3 },
  note: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
});
