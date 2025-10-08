import Navbar from '@/components/ui/Navbar/Navbar';
import { WhatsAppColors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <>
      <Navbar />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: WhatsAppColors.card,
            borderTopColor: WhatsAppColors.border,
          },
          tabBarActiveTintColor: WhatsAppColors.tabActive,
          tabBarInactiveTintColor: WhatsAppColors.tabInactive,
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Discussions',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="chatbubbles" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="actus"
          options={{
            title: 'Actus',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="newspaper" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="appels"
          options={{
            title: 'Appels',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="call-outline" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </>

  );
}
