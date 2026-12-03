import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { DARK, FONTS, LIGHT } from "../constants/theme";
import { useGame } from "../context/GameContext";
import Icon from "./Icon";

const ITEMS = [
  { path: "/dashboard", label: "Home", icon: "dashboard" as const },
  { path: "/levels", label: "Levels", icon: "map" as const },
  { path: "/settings", label: "Settings", icon: "settings" as const },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { userData } = useGame();
  const C = userData.darkMode ? DARK : LIGHT;

  return (
    <View
      style={[
        s.bar,
        { backgroundColor: C.surface, borderTopColor: C.surfaceHigh },
      ]}
    >
      {ITEMS.map((it) => {
        const active = pathname === it.path;
        return (
          <Pressable
            key={it.path}
            onPress={() => router.replace(it.path as any)}
            style={s.item}
          >
            <Icon
              name={it.icon}
              size={24}
              color={active ? C.primary : C.onVariant}
            />
            <Text
              style={[
                s.label,
                {
                  color: active ? C.primary : C.onVariant,
                  fontFamily: FONTS.displayBold,
                },
              ]}
            >
              {it.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 8,
    paddingBottom: 24,
    borderTopWidth: 1,
  },
  item: { alignItems: "center", paddingHorizontal: 16, minWidth: 60 },
  label: { fontSize: 12, marginTop: 2 },
});
