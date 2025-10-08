import { WhatsAppColors } from '@/constants/theme';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    { title: 'Discussions', path: '/' },
    { title: 'Actus', path: '/actus' },
    { title: 'Appels', path: '/appels' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{
        tabs.find((tab: any) => tab.path === pathname)?.title
      }</Text>

      {/* <View style={styles.tabs}>
        {tabs.map((tab: any) => {
          const isActive = pathname === tab.path;
          return (
            <TouchableOpacity
              key={tab.path}
              onPress={() => router.push(tab.path)}
              style={[styles.tab, isActive && styles.activeTab]}>
              <Text
                style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab.title}
              </Text>
              {isActive && <View style={styles.indicator} />}
            </TouchableOpacity>
          );
        })}
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: WhatsAppColors.card,
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  title: {
    color: WhatsAppColors.text,
    fontSize: 22,
    fontWeight: '400',
    marginBottom: 10,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  tab: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  tabText: {
    color: WhatsAppColors.tabInactive,
    fontWeight: '600',
  },
  activeTab: {},
  activeTabText: {
    color: WhatsAppColors.tabActive,
  },
  indicator: {
    height: 3,
    width: 40,
    backgroundColor: WhatsAppColors.tabActive,
    marginTop: 4,
    borderRadius: 3,
  },
});
