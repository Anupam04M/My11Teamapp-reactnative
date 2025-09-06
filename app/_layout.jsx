import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { useMatchStore } from "../store/matchStore"; // ✅ adjust path if needed

export default function RootLayout() {
  const initUser = useMatchStore((s) => s.initUser);

  useEffect(() => {
    initUser(); // ✅ restore user from AsyncStorage at app startup
  }, []);

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
