import { questions } from "@/constants/questions";
import { useApp } from "@/context/AppContext";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import React, { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function GameScreen() {
  const { level } = useLocalSearchParams();
  const levelNumber = parseInt(level as string);
  const router = useRouter();
  const { userData, updateUserData, currentUser, theme } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [levelQuestions, setLevelQuestions] = useState([]);
  const [answerArray, setAnswerArray] = useState([]);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(600);
  const [isComplete, setIsComplete] = useState(false);

  // Load questions for this level
  useEffect(() => {
    const startIdx = (levelNumber - 1) * 10;
    const endIdx = Math.min(levelNumber * 10, questions.length);
    const levelQs = questions.slice(startIdx, endIdx);
    setLevelQuestions(levelQs);
    setCurrentIndex(0);
    setTimeLeft(600);
    setIsComplete(false);
  }, [levelNumber]);

  // Shuffle options when question changes
  useEffect(() => {
    if (levelQuestions.length > 0 && currentIndex < levelQuestions.length) {
      const currentQ = levelQuestions[currentIndex];
      setShuffledOptions([...currentQ.options].sort(() => Math.random() - 0.5));
      setAnswerArray([]);
    }
  }, [currentIndex, levelQuestions]);

  // Timer
  useEffect(() => {
    if (timeLeft > 0 && levelQuestions.length > 0 && !isComplete) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            Alert.alert(
              "Time's Up!",
              "You ran out of time. Please try the level again.",
              [{ text: "OK", onPress: () => router.back() }],
            );
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, levelQuestions, isComplete]);

  const speak = (text) => {
    Speech.speak(text, {
      language: "en-US",
      pitch: 1,
      rate: 0.9,
    });
  };

  const addWord = (word) => {
    setAnswerArray([...answerArray, word]);
  };

  const undo = () => {
    setAnswerArray(answerArray.slice(0, -1));
  };

  const finishLevel = async () => {
    if (!userData || !currentUser) return;

    setIsComplete(true);

    const updatedData = { ...userData };

    // Add current level to completed if not already there
    if (!updatedData.completedLevels.includes(levelNumber)) {
      updatedData.completedLevels.push(levelNumber);
    }

    // Unlock next level if this is the current unlocked level
    if (levelNumber === updatedData.unlockedLevel && levelNumber < 10) {
      updatedData.unlockedLevel++;
    }

    // Save to storage
    await updateUserData(updatedData);

    // Show success message
    Alert.alert(
      "Level Complete!",
      `Congratulations! You completed Level ${levelNumber}\n\nNext level has been unlocked!`,
      [{ text: "OK", onPress: () => router.back() }],
    );
  };

  const submitAnswer = () => {
    if (answerArray.length === 0) {
      Alert.alert("Error", "Please build a sentence first!");
      return;
    }

    const nextIndex = currentIndex + 1;

    if (nextIndex < levelQuestions.length) {
      // More questions exist, go to next
      setCurrentIndex(nextIndex);
      setTimeLeft(600);
    } else {
      // This was the LAST question, finish level
      finishLevel();
    }
  };

  const getProgress = () => {
    return (currentIndex / (levelQuestions.length || 1)) * 100;
  };

  if (levelQuestions.length === 0) {
    return (
      <SafeAreaView
        style={[styles.container, theme === "dark" && styles.darkContainer]}
      >
        <View style={styles.card}>
          <Text style={theme === "dark" && styles.darkText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = levelQuestions[currentIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <SafeAreaView
      style={[styles.container, theme === "dark" && styles.darkContainer]}
    >
      <ScrollView>
        <View
          style={[
            styles.card,
            theme === "dark" && { backgroundColor: "#2a2a2a" },
          ]}
        >
          <View style={styles.header}>
            <Text
              style={[styles.levelText, theme === "dark" && styles.darkText]}
            >
              Level {levelNumber}
            </Text>
            <TouchableOpacity
              style={styles.speakButton}
              onPress={() => speak(currentQuestion.english)}
            >
              <Text style={styles.speakButtonText}>🔊 Hear</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.timer, theme === "dark" && styles.darkText]}>
            ⏱ {minutes}:{seconds.toString().padStart(2, "0")}
          </Text>

          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${getProgress()}%` }]}
            />
          </View>

          <Text
            style={[styles.malayalamText, theme === "dark" && styles.darkText]}
          >
            {currentQuestion.malayalam}
          </Text>

          <View
            style={[
              styles.answerBox,
              theme === "dark" && {
                borderColor: "#4CAF50",
                backgroundColor: "#333",
              },
            ]}
          >
            <Text
              style={[styles.answerText, theme === "dark" && styles.darkText]}
            >
              {answerArray.join(" ") || "Tap words to build sentence..."}
            </Text>
          </View>

          <TouchableOpacity style={styles.undoButton} onPress={undo}>
            <Text style={styles.undoButtonText}>↩ Undo</Text>
          </TouchableOpacity>

          <View style={styles.optionsContainer}>
            {shuffledOptions.map((word, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.wordButton}
                onPress={() => addWord(word)}
              >
                <Text style={styles.wordButtonText}>{word}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={submitAnswer}>
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
} // ← THIS CLOSING BRACE WAS MISSING!

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  darkContainer: {
    backgroundColor: "#1a1a1a",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    margin: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  levelText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  darkText: {
    color: "#fff",
  },
  speakButton: {
    backgroundColor: "#FF9800",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  speakButtonText: {
    color: "white",
    fontWeight: "600",
  },
  timer: {
    fontSize: 16,
    marginBottom: 10,
    color: "#666",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    marginBottom: 20,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
  },
  malayalamText: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
    fontWeight: "500",
  },
  answerBox: {
    borderWidth: 2,
    borderColor: "#4CAF50",
    borderRadius: 8,
    padding: 15,
    minHeight: 70,
    marginBottom: 15,
    backgroundColor: "transparent",
  },
  answerText: {
    fontSize: 16,
    color: "#333",
  },
  undoButton: {
    backgroundColor: "#FF9800",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  undoButtonText: {
    color: "white",
    fontWeight: "600",
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 20,
  },
  wordButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    margin: 5,
  },
  wordButtonText: {
    color: "white",
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  submitButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
