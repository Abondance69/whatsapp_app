import React, { useEffect, useState } from "react";
import { useRouter, useSegments } from "expo-router";
import { ActivityIndicator, View, Platform } from "react-native";
import { useAuthStore } from "@/store/authStore";
import AuthServices from "@/services/AuthServices";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useAuthStore((state: any) => state.setUser);
  const isAuthenticated = useAuthStore((state: any) => state.isAuthenticated);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const segments = useSegments();
  const authServices = new AuthServices();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await authServices.me();
        setUser(user);
      } catch (err) {
        console.warn("❌ Auth error:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (loading) return; // attend le check
    const inAuthGroup = segments[0] === "auth";

    if (!isAuthenticated && !inAuthGroup) {
      // 🚫 Pas connecté → redirige vers login
      router.replace("/auth/login");
    } else if (isAuthenticated && inAuthGroup) {
      // ✅ Déjà connecté → redirige vers l’app
      router.replace("/(tabs)");
    }
  }, [loading, isAuthenticated, segments]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#111B21",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color="#25D366" />
      </View>
    );
  }

  return <>{children}</>;
}
