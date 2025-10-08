import { WhatsAppColors } from '@/constants/theme';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform } from 'react-native';
import 'react-native-reanimated';

export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: Platform.select({
            ios: 'slide_from_right',
            android: 'fade_from_bottom',
            default: 'fade',
          }),
          contentStyle: { backgroundColor: WhatsAppColors.background },
        }}
      >
        {/* 🌿 Les pages principales (Discussions, Actus, Appels) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* 💬 Le chat sort du layout */}
        <Stack.Screen name="chat/[id]" options={{ headerShown: false }} />
      </Stack>

      <StatusBar style="light" />
    </ThemeProvider>
  );
}
