import { WhatsAppColors } from '@/constants/theme';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform } from 'react-native';
import Toast from 'react-native-toast-message';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/react-query-client';
import 'react-native-reanimated';

export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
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
          <Stack.Screen name="splash/index" options={{ headerShown: false }} />

          {/* Authentification */}
          <Stack.Screen name="auth/login" options={{ headerShown: false }} />
          <Stack.Screen name="auth/register" options={{ headerShown: false }} />

          {/* 🌿 Les pages principales (Discussions, Actus, Appels) */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

          {/* 💬 Le chat sort du layout */}
          <Stack.Screen name="chat/[id]" options={{ headerShown: false }} />
        </Stack>

        <StatusBar style="light" />
        <Toast />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
