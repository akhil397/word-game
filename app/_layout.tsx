import {
  NotoSans_400Regular,
  NotoSans_500Medium,
  NotoSans_600SemiBold,
  NotoSans_700Bold,
  useFonts,
} from "@expo-google-fonts/noto-sans";
import {
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
} from "@expo-google-fonts/outfit";
import { Stack, usePathname, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import BottomNav from "../components/BottomNav";
import { DARK, LIGHT } from "../constants/theme";
import { GameProvider, useGame } from "../context/GameContext";

function Shell() {
  const { userData, hydrated } = useGame();
  const pathname = usePathname();
  const router = useRouter();
  const C = userData.darkMode ? DARK : LIGHT;

  useEffect(() => {
    if (!hydrated) return;
    if (pathname === "/" && userData.name) {
      router.replace("/dashboard");
    }
  }, [hydrated, userData.name, pathname]);

  if (!hydrated) {
    return (
      <View style={[s.center, { backgroundColor: C.surface }]}>
        <ActivityIndicator size="large" color={C.primary} />
      </View>
    );
  }

  const showNav = ["/dashboard", "/levels", "/settings"].includes(pathname);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: C.surface }}
      edges={["top"]}
    >
      <StatusBar style={userData.darkMode ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
      {showNav && <BottomNav />}
    </SafeAreaView>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    NotoSans_400Regular,
    NotoSans_500Medium,
    NotoSans_600SemiBold,
    NotoSans_700Bold,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
  });

  if (!loaded) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color={LIGHT.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <GameProvider>
        <Shell />
      </GameProvider>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
