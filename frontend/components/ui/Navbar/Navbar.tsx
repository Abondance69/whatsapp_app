import { WhatsAppColors } from '@/constants/theme';
import { usePathname } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Navbar() {
  const pathname = usePathname();

  // ne pas afficher la navbar dans un chat
  const isChatScreen = pathname.startsWith('/chat/');
  if (isChatScreen) return null;

  // liste des pages principales
  const tabs = [
    { title: 'Discussions', path: '/' },
    { title: 'Actus', path: '/actus' },
    { title: 'Appels', path: '/appels' },
  ];

  // titre dynamique selon la page
  const currentTitle =
    tabs.find((tab) => tab.path === pathname)?.title || 'Discussions';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{currentTitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: WhatsAppColors.card,
    paddingTop: 42,
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomColor: WhatsAppColors.border,
    borderBottomWidth: 0.4,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    color: WhatsAppColors.text,
    fontSize: 22,
    fontWeight: '500',
  },
});
