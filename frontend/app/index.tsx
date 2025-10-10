import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function Index() {
  const [isReady, setIsReady] = useState(false);
  const isAuthenticated = useAuthStore((state: any) => state.isAuthenticated);

  useEffect(() => {

    setTimeout(() => {
      setIsReady(true);
    }, 100);
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#00A884" />
      </View>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/splash" />;
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    backgroundColor: '#111B21',
    alignItems: 'center',
    justifyContent: 'center',
  },
});