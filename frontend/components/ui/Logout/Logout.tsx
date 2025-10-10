import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AuthServices from '@/services/AuthServices';
import { useAuthStore } from '@/store/authStore';
import Toast from 'react-native-toast-message';

interface LogoutProps {
  style?: any;
}

export default function Logout({ style }: LogoutProps) {
  const router = useRouter();
  const authStore = useAuthStore();
  const authServices = new AuthServices();

  const handleLogout = async () => {
    try {
      await authServices.logout();
      authStore.logout();

      Toast.show({
        type: 'success',
        text1: 'Success ✅',
        text2: 'Déconnexion effectuée',
      })
      router.replace('/auth/login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      Toast.show({
        type: 'error',
        text1: 'Erreur ❌',
        text2: 'Une erreur est survenue lors de la déconnexion',
      })
    }
  };

  return (
    <TouchableOpacity
      style={[styles.fab, style]}
      onPress={handleLogout}
      activeOpacity={0.8}
    >
      <Ionicons name="log-out-outline" size={26} color="#fff" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#e82424ff',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});