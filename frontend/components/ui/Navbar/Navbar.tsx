import { WhatsAppColors } from '@/constants/theme';
import { usePathname } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Navbar() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const isChatScreen = pathname.startsWith('/chat/');
  if (isChatScreen) return null;

  const tabs = [
    { title: 'Discussions', path: '/' },
    { title: 'Actus', path: '/actus' },
    { title: 'Appels', path: '/appels' },
  ];

  const currentTitle =
    tabs.find((tab) => tab.path === pathname)?.title || 'Discussions';

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <Text style={styles.title}>{currentTitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: WhatsAppColors.card,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomColor: WhatsAppColors.border,
    borderBottomWidth: 0.4,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  title: {
    color: WhatsAppColors.text,
    fontSize: 22,
    fontWeight: '500',
  },
});