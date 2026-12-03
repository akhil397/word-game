import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Icon from "../components/Icon";
import { DARK, FONTS, LIGHT } from "../constants/theme";
import { useGame } from "../context/GameContext";

export default function Settings() {
  const router = useRouter();
  const { userData, updateUser, resetProgress } = useGame();
  const [newName, setNewName] = useState(userData.name);
  const [saved, setSaved] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const C = userData.darkMode ? DARK : LIGHT;

  const saveName = () => {
    updateUser({ name: newName.trim() || userData.name });
    setSaved(true);
    setTimeout(() => setSaved(false), 1400);
  };

  const handleReset = () => {
    resetProgress();
    setShowReset(false);
    router.replace("/");
  };

  const dangerColor = userData.darkMode ? "#ff8a80" : C.error;
  const dangerBg = userData.darkMode
    ? "rgba(255, 138, 128, 0.1)"
    : "rgba(255,218,214,0.4)";
  const dangerShadow = userData.darkMode
    ? "rgba(255, 138, 128, 0.2)"
    : "#ffdad6";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.surface }}
      contentContainerStyle={s.scroll}
    >
      {/* Header */}
      <View style={s.header}>
        <Pressable
          onPress={() => router.replace("/dashboard")}
          style={s.backBtn}
        >
          <Icon name="close" size={24} color={C.onSurface} />
        </Pressable>
        <Text
          style={[
            s.headerTitle,
            { color: C.onSurface, fontFamily: FONTS.display },
          ]}
        >
          Settings
        </Text>
        <View style={[s.avatar, { backgroundColor: C.secondary }]}>
          <Text style={{ color: "#fff", fontFamily: FONTS.displayBold }}>
            {userData.name?.[0]?.toUpperCase() || "P"}
          </Text>
        </View>
      </View>

      {/* Profile */}
      <View
        style={[
          s.card,
          { backgroundColor: C.surfaceLow, shadowColor: "#cbd5e1" },
        ]}
      >
        <View style={s.rowBetween}>
          <Text
            style={[
              s.smallLabel,
              { color: C.onVariant, fontFamily: FONTS.displayBold },
            ]}
          >
            PLAYER PROFILE
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Icon name="verified" size={14} color={C.primary} />
            <Text
              style={{
                color: C.primary,
                fontFamily: FONTS.displayBold,
                fontSize: 12,
              }}
            >
              Active Learner
            </Text>
          </View>
        </View>

        <View style={s.profileRow}>
          <View style={{ position: "relative" }}>
            <View style={[s.bigAvatar, { backgroundColor: C.secondary }]}>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 24,
                  fontFamily: FONTS.displayBold,
                }}
              >
                {userData.name?.[0]?.toUpperCase() || "P"}
              </Text>
            </View>
          </View>

          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text
              style={{
                fontSize: 12,
                color: C.onVariant,
                fontFamily: FONTS.displayBold,
                marginBottom: 6,
              }}
            >
              Player Name
            </Text>

            {/* ✅ flex: 1 ഉപയോഗിച്ച് സ്പെയ്സ് ശരിയാക്കി */}
            <View
              style={{
                flexDirection: "row",
                gap: 8,
                alignItems: "center",
                width: "100%",
              }}
            >
              <TextInput
                value={newName}
                onChangeText={setNewName}
                onSubmitEditing={saveName}
                style={[
                  s.input,
                  {
                    backgroundColor: C.white,
                    color: C.onSurface,
                    fontFamily: FONTS.display,
                    flex: 1, // ഇവിടെ flex: 1 നൽകുന്നു
                  },
                ]}
              />
              <Pressable
                onPress={saveName}
                style={({ pressed }) => [
                  s.saveBtn,
                  {
                    backgroundColor: C.primaryContainer,
                    transform: [{ translateY: pressed ? 3 : 0 }],
                  },
                ]}
              >
                <Icon
                  name={saved ? "done-all" : "check"}
                  size={16}
                  color={C.onPrimaryContainer}
                />
                <Text
                  style={{
                    color: C.onPrimaryContainer,
                    fontFamily: FONTS.displayBold,
                    fontSize: 12,
                    marginLeft: 4,
                  }}
                >
                  {saved ? "Saved" : "Save"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      {/* Controls */}
      <View>
        <Text
          style={[
            s.sectionLabel,
            { color: C.onVariant, fontFamily: FONTS.displayBold },
          ]}
        >
          GAME CONTROLS & AUDIO
        </Text>
        <View
          style={[
            s.controlsBox,
            { backgroundColor: C.surfaceLow, shadowColor: "#cbd5e1" },
          ]}
        >
          <View style={s.ctrlRow}>
            <View style={[s.ctrlIcon, { backgroundColor: C.surfaceHighest }]}>
              <Icon name="dark-mode" size={20} color={C.onSurface} />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text
                style={{
                  color: C.onSurface,
                  fontFamily: FONTS.display,
                  fontSize: 16,
                }}
              >
                Dark Mode
              </Text>
              <Text style={{ color: C.onVariant, fontSize: 13 }}>
                Night contrast & reduced glare
              </Text>
            </View>
            <Pressable
              onPress={() => updateUser({ darkMode: !userData.darkMode })}
              style={[
                s.toggle,
                {
                  backgroundColor: userData.darkMode
                    ? C.primaryContainer
                    : C.surfaceDim,
                },
              ]}
            >
              <View
                style={[
                  s.toggleThumb,
                  {
                    transform: [{ translateX: userData.darkMode ? 22 : 0 }],
                    backgroundColor: C.white,
                  },
                ]}
              >
                <Icon
                  name={userData.darkMode ? "check" : "light-mode"}
                  size={13}
                  color={userData.darkMode ? C.primary : C.tertiary}
                />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Danger */}
      <View
        style={[
          s.danger,
          {
            backgroundColor: dangerBg,
            shadowColor: dangerShadow,
          },
        ]}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Icon name="warning" size={22} color={dangerColor} />
          <Text
            style={{
              color: dangerColor,
              fontFamily: FONTS.displayBold,
              fontSize: 17,
            }}
          >
            Reset All Progress
          </Text>
        </View>
        <Text style={{ color: C.onVariant, fontSize: 13 }}>
          Clears wins, fails, level progress, and restarts from Level 1.
        </Text>
        <Pressable
          onPress={() => setShowReset(true)}
          style={({ pressed }) => [
            s.dangerBtn,
            {
              backgroundColor: dangerColor,
              transform: [{ translateY: pressed ? 4 : 0 }],
              shadowColor: dangerShadow,
            },
          ]}
        >
          <Icon
            name="restart-alt"
            size={20}
            color={userData.darkMode ? C.surface : "#fff"}
          />
          <Text
            style={{
              color: userData.darkMode ? C.surface : "#fff",
              fontFamily: FONTS.displayBold,
              fontSize: 15,
              marginLeft: 8,
            }}
          >
            Reset Progress...
          </Text>
        </Pressable>
      </View>

      {/* Footer */}
      <View style={{ alignItems: "center", paddingVertical: 12 }}>
        <Text
          style={{
            color: C.onVariant,
            fontFamily: FONTS.displayBold,
            fontSize: 13,
          }}
        >
          WordPlay v1.2.0 • Made with ❤️
        </Text>
        <Text
          style={{ color: C.primary, fontSize: 14, opacity: 0.8, marginTop: 4 }}
        >
          ഇംഗ്ലീഷ് പഠിക്കാം സന്തോഷത്തോടെ
        </Text>
      </View>

      {/* Modal */}
      <Modal visible={showReset} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={[s.modalCard, { backgroundColor: C.white }]}>
            <View style={[s.modalIcon, { backgroundColor: C.errorContainer }]}>
              <Icon name="delete-forever" size={36} color={C.error} />
            </View>
            <Text
              style={{
                color: C.onSurface,
                fontFamily: FONTS.displayBold,
                fontSize: 22,
                marginTop: 12,
              }}
            >
              Are you sure?
            </Text>
            <Text
              style={{
                color: C.onVariant,
                textAlign: "center",
                fontSize: 13,
                marginTop: 8,
              }}
            >
              This cannot be undone. All progress will be erased.
            </Text>
            <Pressable
              onPress={handleReset}
              style={({ pressed }) => [
                s.modalConfirm,
                {
                  backgroundColor: C.error,
                  transform: [{ translateY: pressed ? 4 : 0 }],
                },
              ]}
            >
              <Text
                style={{
                  color: "#fff",
                  fontFamily: FONTS.displayBold,
                  fontSize: 15,
                }}
              >
                Yes, Wipe Everything
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setShowReset(false)}
              style={[s.modalCancel, { backgroundColor: C.surfaceContainer }]}
            >
              <Text
                style={{
                  color: C.onSurface,
                  fontFamily: FONTS.displayBold,
                  fontSize: 14,
                }}
              >
                Cancel & Keep Playing
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 100, gap: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 8,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 18 },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    padding: 16,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  smallLabel: { fontSize: 12, letterSpacing: 0.5 },
  profileRow: { flexDirection: "row", alignItems: "center", width: "100%" }, // width: 100% നൽകി
  bigAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  editBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    padding: 8,
    borderRadius: 8,
    fontSize: 16,
    minWidth: 0, // ഇത് ചേർത്തു
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 8,
    height: 40,
    flexShrink: 0, // ബട്ടൺ ചുരുങ്ങാതിരിക്കാൻ
  },
  sectionLabel: {
    fontSize: 12,
    letterSpacing: 0.5,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  controlsBox: {
    borderRadius: 12,
    padding: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  ctrlRow: { flexDirection: "row", alignItems: "center", padding: 8 },
  ctrlIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  toggle: {
    width: 52,
    height: 30,
    borderRadius: 15,
    padding: 4,
    justifyContent: "center",
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  danger: {
    padding: 16,
    borderRadius: 12,
    gap: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  dangerBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 4,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(33,49,69,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalCard: {
    width: "100%",
    maxWidth: 384,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.2,
    shadowRadius: 40,
    elevation: 20,
  },
  modalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  modalConfirm: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#93000a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  modalCancel: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
});
