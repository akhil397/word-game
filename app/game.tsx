import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Icon from "../components/Icon";
import { DARK, FONTS, LIGHT } from "../constants/theme";
import { useGame } from "../context/GameContext";
import { QUESTIONS, QUESTIONS_PER_LEVEL } from "../data/questions";

const LEVEL_TIME = 600;

export default function Game() {
  const router = useRouter();
  const { userData, updateUser } = useGame();
  const C = userData.darkMode ? DARK : LIGHT;

  const level = userData.lastPlayedLevel;
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string[]>([]);
  const [used, setUsed] = useState<number[]>([]);
  const [shuffled, setShuffled] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(LEVEL_TIME);
  const [winCount, setWinCount] = useState(0);
  const timer = useRef<NodeJS.Timeout | null>(null);
  const winRef = useRef(0);

  const startIdx = (level - 1) * QUESTIONS_PER_LEVEL;
  const currentQ = QUESTIONS[startIdx + index];

  useEffect(() => {
    if (!currentQ) return;
    const arr = [...currentQ.options].sort(() => Math.random() - 0.5);
    setShuffled(arr);
    setAnswer([]);
    setUsed([]);
  }, [index, level]);

  useEffect(() => {
    timer.current = setInterval(() => {
      setTimeLeft((p) => {
        if (p <= 1) {
          clearInterval(timer.current!);
          setTimeout(finish, 0);
          return 0;
        }
        return p - 1;
      });
    }, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line
  }, []);

  const speak = () => {
    if (!currentQ) return;
    Speech.stop();
    Speech.speak(currentQ.english, { language: "en-US", rate: 0.9 });
  };

  const handleWord = (w: string, i: number) => {
    if (used.includes(i)) return;
    setAnswer([...answer, w]);
    setUsed([...used, i]);
  };

  const undo = () => {
    if (!answer.length) return;
    setAnswer(answer.slice(0, -1));
    setUsed(used.slice(0, -1));
  };

  const submit = () => {
    if (!answer.length || !currentQ) return;
    const user = answer.join(" ").trim();
    const correct = currentQ.english.trim();
    const ok = user === correct;

    if (ok) {
      winRef.current += 1;
      setWinCount((n) => n + 1);
      Alert.alert("✅ Correct!", "Great job!");
    } else {
      Alert.alert("❌ Wrong", `Your answer: ${user}\nCorrect: ${correct}`);
    }

    if (index + 1 < QUESTIONS_PER_LEVEL) {
      setIndex(index + 1);
    } else {
      finish(winRef.current, index + 1);
    }
  };

  const finish = (wins?: number, played?: number) => {
    if (timer.current) clearInterval(timer.current);
    const w = wins ?? winRef.current;
    const total = played ?? index + 1;
    const passed = w >= Math.ceil(QUESTIONS_PER_LEVEL / 2);

    updateUser({
      totalPlayed: userData.totalPlayed + 1,
      totalWin: userData.totalWin + w,
      totalFail: userData.totalFail + (total - w),
      lastPlayedLevel: level,
      resultType: passed ? "pass" : "fail",
      unlockedLevel: passed
        ? Math.max(userData.unlockedLevel, Math.min(level + 1, 3))
        : userData.unlockedLevel,
      completedLevels: passed
        ? Array.from(new Set([...userData.completedLevels, level]))
        : userData.completedLevels,
      levelStats: {
        ...userData.levelStats,
        [level]: { win: w, fail: total - w },
      },
    });
    router.replace("/result");
  };

  if (!currentQ) return null;

  const timerPct = (timeLeft / LEVEL_TIME) * 100;
  const progressPct = (index / QUESTIONS_PER_LEVEL) * 100;
  const timerColor =
    timeLeft <= 10
      ? C.error
      : timeLeft <= 30
        ? C.tertiaryContainer
        : C.primaryContainer;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.surface }}
      contentContainerStyle={s.scroll}
    >
      {/* Topbar */}
      <View style={s.topbar}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Icon
            name="timer"
            size={20}
            color={timeLeft <= 10 ? C.error : C.onVariant}
          />
          <Text
            style={[
              s.timerText,
              {
                color: timeLeft <= 10 ? C.error : C.onSurface,
                fontFamily: FONTS.displayBold,
              },
            ]}
          >
            {timeLeft}s
          </Text>
        </View>
        <Text
          style={[
            s.levelInfo,
            { color: C.onVariant, fontFamily: FONTS.displayBold },
          ]}
        >
          LEVEL {level} • {index + 1}/{QUESTIONS_PER_LEVEL}
        </Text>
      </View>

      {/* Timer bar */}
      <View style={[s.barOuter, { backgroundColor: C.surfaceContainer }]}>
        <View
          style={{
            width: `${timerPct}%`,
            height: "100%",
            backgroundColor: timerColor,
          }}
        />
      </View>
      {/* Progress bar */}
      <View
        style={[
          s.barOuter,
          { backgroundColor: C.surfaceContainer, marginTop: 6 },
        ]}
      >
        <View
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: C.primaryContainer,
          }}
        />
      </View>

      {/* Prompt */}
      <View style={[s.promptCard, { backgroundColor: C.white }]}>
        <Text
          style={[
            s.promptLabel,
            { color: C.primaryContainer, fontFamily: FONTS.displayBold },
          ]}
        >
          MALAYALAM
        </Text>
        <Text style={[s.promptText, { color: C.onSurface }]}>
          {currentQ.malayalam}
        </Text>
      </View>

      {/* Answer box */}
      <View
        style={[
          s.answerBox,
          { borderColor: C.border, backgroundColor: C.white },
        ]}
      >
        {answer.length === 0 ? (
          <Text
            style={{
              color: C.onVariant,
              fontStyle: "italic",
              fontSize: 13,
              alignSelf: "center",
              marginVertical: 30,
            }}
          >
            Tap words to build the sentence
          </Text>
        ) : (
          answer.map((w, i) => (
            <View
              key={i}
              style={[
                s.answerChip,
                { backgroundColor: C.surfaceLow, borderColor: C.border },
              ]}
            >
              <Text style={{ color: C.onSurface, fontWeight: "500" }}>{w}</Text>
            </View>
          ))
        )}
      </View>

      {/* Actions */}
      <View style={s.actionRow}>
        <Pressable
          onPress={speak}
          style={[s.softBtn, { backgroundColor: C.surfaceLow }]}
        >
          <Icon name="volume-up" size={20} color={C.onSurface} />
          <Text
            style={{
              color: C.onSurface,
              fontFamily: FONTS.displayBold,
              marginLeft: 6,
            }}
          >
            Listen
          </Text>
        </Pressable>
        <Pressable
          onPress={undo}
          disabled={answer.length === 0}
          style={[
            s.softBtn,
            {
              backgroundColor: C.surfaceLow,
              opacity: answer.length === 0 ? 0.5 : 1,
            },
          ]}
        >
          <Icon name="undo" size={20} color={C.onSurface} />
          <Text
            style={{
              color: C.onSurface,
              fontFamily: FONTS.displayBold,
              marginLeft: 6,
            }}
          >
            Undo
          </Text>
        </Pressable>
      </View>

      {/* Words grid */}
      <View style={s.wordGrid}>
        {shuffled.map((w, i) => {
          const isUsed = used.includes(i);
          return (
            <Pressable
              key={`${w}-${i}`}
              onPress={() => handleWord(w, i)}
              disabled={isUsed}
              style={({ pressed }) => [
                s.wordChip,
                {
                  backgroundColor: isUsed ? C.surfaceContainer : C.white,
                  borderColor: isUsed ? "transparent" : C.border,
                  opacity: isUsed ? 0.5 : 1,
                  transform: [{ scale: pressed && !isUsed ? 0.95 : 1 }],
                },
              ]}
            >
              <Text
                style={{
                  color: isUsed ? C.outline : C.onSurface,
                  fontWeight: "500",
                  fontSize: 15,
                }}
              >
                {w}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Submit */}
      <Pressable
        onPress={submit}
        disabled={!answer.length}
        style={({ pressed }) => [
          s.submitBtn,
          {
            backgroundColor: answer.length
              ? C.primaryContainer
              : C.surfaceContainer,
            shadowColor: "#16a34a",
            transform: [{ translateY: pressed && answer.length ? 4 : 0 }],
          },
        ]}
      >
        <Text
          style={{
            color: answer.length ? C.onPrimaryContainer : C.onVariant,
            fontFamily: FONTS.displayBold,
            fontSize: 18,
          }}
        >
          Submit Answer
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 60 },
  topbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timerText: { fontSize: 15 },
  levelInfo: { fontSize: 11, letterSpacing: 0.5 },
  barOuter: { height: 8, borderRadius: 999, overflow: "hidden", marginTop: 8 },
  promptCard: {
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
    alignItems: "center",
  },
  promptLabel: { fontSize: 11, letterSpacing: 0.5, marginBottom: 6 },
  promptText: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 28,
  },
  answerBox: {
    minHeight: 100,
    borderWidth: 2,
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  answerChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  actionRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  softBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  wordGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
    justifyContent: "center",
  },
  wordChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  submitBtn: {
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
});
