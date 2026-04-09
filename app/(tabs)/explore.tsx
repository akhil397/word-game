import { useApp } from "@/context/AppContext";
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ExploreScreen() {
  const { userData, theme } = useApp();
  const router = useRouter();

  return (
    <SafeAreaView
      style={[styles.container, theme === "dark" && styles.darkContainer]}
    >
      <ScrollView>
        <View style={styles.card}>
          {/* Settings Button at TOP */}
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => router.push("/modal")}
          >
            <Text style={styles.settingsButtonText}>⚙ Settings</Text>
          </TouchableOpacity>

          <Text style={[styles.title, theme === "dark" && styles.darkText]}>
            Select Level
          </Text>

          <Text
            style={[
              styles.welcomeText,
              theme === "dark" && styles.darkSubtitle,
            ]}
          >
            Welcome back! Choose a level to continue learning.
          </Text>

          <View style={styles.levelContainer}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => {
              const isCompleted = userData?.completedLevels.includes(level);
              const isUnlocked = level <= (userData?.unlockedLevel || 1);

              let buttonStyle = styles.levelButton;

              if (isCompleted) {
                buttonStyle = { ...buttonStyle, ...styles.completedButton };
              } else if (isUnlocked) {
                buttonStyle = { ...buttonStyle, ...styles.unlockedButton };
              } else {
                buttonStyle = { ...buttonStyle, ...styles.lockedButton };
              }

              return (
                <TouchableOpacity
                  key={level}
                  style={buttonStyle}
                  disabled={!isUnlocked}
                  onPress={() => router.push(`/game/${level}`)}
                >
                  <Text style={styles.levelButtonText}>
                    Level {level} {isCompleted && "✓"}
                  </Text>
                  {isCompleted && (
                    <Text style={styles.completedText}>Completed</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
  },
  darkContainer: {
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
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
  settingsButton: {
    backgroundColor: "#FF9800",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
    alignSelf: "flex-end",
    paddingHorizontal: 20,
  },
  settingsButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  darkText: {
    color: "#fff",
  },
  welcomeText: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  darkSubtitle: {
    color: "#aaa",
  },
  levelContainer: {
    gap: 15,
    marginBottom: 20,
  },
  levelButton: {
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  unlockedButton: {
    backgroundColor: "#4CAF50",
  },
  completedButton: {
    backgroundColor: "#2196F3",
  },
  lockedButton: {
    backgroundColor: "#ccc",
  },
  levelButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  completedText: {
    color: "white",
    fontSize: 12,
    marginTop: 5,
  },
});
