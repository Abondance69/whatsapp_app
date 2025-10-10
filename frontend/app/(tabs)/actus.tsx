import React from 'react';
import { Text, StyleSheet, View, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WhatsAppColors } from '@/constants/theme';

export default function ActusScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <Text style={styles.title}>Actus</Text>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati voluptas voluptatibus eaque reprehenderit soluta aspernatur laboriosam voluptatem expedita praesentium nihil?
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: WhatsAppColors.background,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 10 : StatusBar.currentHeight,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    color: '#8696A0',
    fontSize: 16,
    lineHeight: 24,
  },
});