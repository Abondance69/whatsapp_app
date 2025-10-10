import AuthProvider from '@/providers/AuthProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/react-query-client';
import { ThemeProvider, DarkTheme } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform } from 'react-native';
import Toast from 'react-native-toast-message';
import { WhatsAppColors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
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
              presentation: 'card',
              gestureEnabled: true,
            }}
          >
            <Stack.Screen 
              name="splash/index" 
              options={{ 
                headerShown: false,
                animation: 'fade',
              }} 
            />
            <Stack.Screen 
              name="auth/login" 
              options={{ 
                headerShown: false,
                animation: 'slide_from_bottom',
              }} 
            />
            <Stack.Screen 
              name="auth/register" 
              options={{ 
                headerShown: false,
                animation: 'slide_from_bottom',
              }} 
            />
            <Stack.Screen 
              name="(tabs)" 
              options={{ 
                headerShown: false,
              }} 
            />
            <Stack.Screen 
              name="chat/[id]" 
              options={{ 
                headerShown: false,
                animation: 'slide_from_right',
              }} 
            />
          </Stack>
          <StatusBar 
            style="light" 
            backgroundColor={WhatsAppColors.background}
            translucent={false}
          />
          <Toast />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}