import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface UserData {
  unlockedLevel: number;
  completedLevels: number[];
  settings: {
    music: boolean;
    theme: string;
  };
}

interface AppContextType {
  currentUser: string | null;
  userData: UserData | null;
  musicEnabled: boolean;
  theme: string;
  login: (username: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserData: (data: UserData) => Promise<void>;
  setMusicEnabled: (enabled: boolean) => void;
  setTheme: (theme: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    loadSavedUser();
  }, []);

  const loadSavedUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem("lastUser");
      if (savedUser) {
        const data = await AsyncStorage.getItem(savedUser);
        if (data) {
          const parsedData = JSON.parse(data);
          setCurrentUser(savedUser);
          setUserData(parsedData);
          setMusicEnabled(parsedData.settings.music);
          setTheme(parsedData.settings.theme);
        }
      }
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const login = async (username: string) => {
    try {
      const name = username.trim();
      setCurrentUser(name);

      let data: UserData;
      const savedData = await AsyncStorage.getItem(name);

      if (!savedData) {
        data = {
          unlockedLevel: 1,
          completedLevels: [],
          settings: { music: true, theme: "light" },
        };
        await AsyncStorage.setItem(name, JSON.stringify(data));
      } else {
        data = JSON.parse(savedData);
      }

      setUserData(data);
      setMusicEnabled(data.settings.music);
      setTheme(data.settings.theme);
      await AsyncStorage.setItem("lastUser", name);
    } catch (error) {
      console.error("Error logging in:", error);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("lastUser");
      setCurrentUser(null);
      setUserData(null);
      setMusicEnabled(true);
      setTheme("light");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const updateUserData = async (data: UserData) => {
    try {
      setUserData(data);
      if (currentUser) {
        await AsyncStorage.setItem(currentUser, JSON.stringify(data));
      }
    } catch (error) {
      console.error("Error updating user data:", error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        userData,
        musicEnabled,
        theme,
        login,
        logout,
        updateUserData,
        setMusicEnabled,
        setTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
