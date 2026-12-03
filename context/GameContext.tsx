import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { DEFAULT_USER_DATA, TOTAL_LEVELS } from "../data/questions";

const STORAGE_KEY = "wordplay:user";

type UserData = typeof DEFAULT_USER_DATA;

interface GameContextType {
  userData: UserData;
  updateUser: (patch: Partial<UserData>) => void;
  resetProgress: () => void;
  hydrated: boolean;
  completeLevel: (level: number, winCount: number, totalPlayed: number) => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData>(DEFAULT_USER_DATA);
  const [hydrated, setHydrated] = useState(false);

  // Load on mount
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setUserData({ ...DEFAULT_USER_DATA, ...JSON.parse(raw) });
        }
      } catch (e) {
        console.error("Load user error:", e);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // Persist on change
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData)).catch((e) =>
      console.error("Save user error:", e),
    );
  }, [userData, hydrated]);

  const updateUser = (patch: Partial<UserData>) =>
    setUserData((prev) => ({ ...prev, ...patch }));

  const resetProgress = () =>
    setUserData((prev) => ({
      ...DEFAULT_USER_DATA,
      name: prev.name,
      darkMode: prev.darkMode,
    }));

  // ✅ ലെവൽ പൂർത്തിയാകുമ്പോൾ വിവരങ്ങൾ അപ്ഡേറ്റ് ചെയ്യാൻ ഉള്ള ഹെൽപ്പർ
  const completeLevel = (
    level: number,
    winCount: number,
    totalPlayed: number,
  ) => {
    setUserData((prev) => {
      const passed = winCount >= Math.ceil(totalPlayed / 2);
      const newLevelStats = {
        ...prev.levelStats,
        [level]: { win: winCount, fail: totalPlayed - winCount },
      };

      // ലെവൽ 3 എന്ന പരിധി മാറ്റി TOTAL_LEVELS വരെ അൺലോക്ക് ചെയ്യാൻ അനുവദിക്കുന്നു
      const nextUnlocked = passed
        ? Math.max(prev.unlockedLevel, Math.min(level + 1, TOTAL_LEVELS))
        : prev.unlockedLevel;

      const newCompleted = passed
        ? Array.from(new Set([...prev.completedLevels, level]))
        : prev.completedLevels;

      return {
        ...prev,
        totalPlayed: prev.totalPlayed + 1,
        totalWin: prev.totalWin + winCount,
        totalFail: prev.totalFail + (totalPlayed - winCount),
        lastPlayedLevel: level,
        resultType: passed ? "pass" : "fail",
        unlockedLevel: nextUnlocked,
        completedLevels: newCompleted,
        levelStats: newLevelStats,
      };
    });
  };

  return (
    <GameContext.Provider
      value={{ userData, updateUser, resetProgress, hydrated, completeLevel }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be inside GameProvider");
  return ctx;
}
