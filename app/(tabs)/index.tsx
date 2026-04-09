import { useApp } from "@/context/AppContext";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const { login, theme } = useApp();
  const router = useRouter();

  const handleLogin = async () => {
    if (!username.trim()) {
      Alert.alert("Error", "Please enter a name");
      return;
    }
    await login(username);
    router.push("/(tabs)/explore");
  };

  return (
    <SafeAreaView
      style={[styles.container, theme === "dark" && styles.darkContainer]}
    >
      <View style={styles.card}>
        <Text style={[styles.title, theme === "dark" && styles.darkText]}>
          Language Learning App
        </Text>
        <Text
          style={[styles.subtitle, theme === "dark" && styles.darkSubtitle]}
        >
          Login to Continue
        </Text>
        <TextInput
          style={[styles.input, theme === "dark" && styles.darkInput]}
          value={username}
          onChangeText={setUsername}
          placeholder="Enter Username"
          placeholderTextColor={theme === "dark" ? "#999" : "#666"}
        />
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    justifyContent: "center", // ← ADD THIS
  },
  darkContainer: {
    backgroundColor: "#1a1a1a",
    justifyContent: "center", // ← ADD THIS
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
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  darkSubtitle: {
    color: "#aaa",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  darkInput: {
    backgroundColor: "#333",
    borderColor: "#555",
    color: "#fff",
  },
  loginButton: {
    backgroundColor: "#ef51ec",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
