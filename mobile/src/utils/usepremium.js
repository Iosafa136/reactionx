import { useRouter } from "expo-router";
import React, { useCallback, useEffect } from "react";
import { Alert } from "react-native";
import { create } from "zustand";

const usePremiumStore = create((set, get) => ({
  isPremium: false,
  loading: true,
  email: null,
  setEmail: (email) => set({ email }),
  setIsPremium: (isPremium) => set({ isPremium }),
  setLoading: (loading) => set({ loading }),
  checkPremium: async (email, sessionId = null) => {
    if (!email) {
      set({ loading: false, isPremium: false });
      return;
    }

    try {
      const response = await fetch("/api/premium/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, sessionId }),
      });
      const data = await response.json();
      set({ isPremium: data.isPremium, loading: false });
    } catch (error) {
      console.error("Error checking premium:", error);
      set({ loading: false });
    }
  },
  refetchPremium: async () => {
    const { email } = get();
    set({ loading: true });
    await get().checkPremium(email);
  },
}));

export function usePremium(userEmail) {
  const { isPremium, loading, email, setEmail, checkPremium, refetchPremium } =
    usePremiumStore();
  const router = useRouter();

  const initiatePremium = useCallback(async () => {
    if (!userEmail) {
      Alert.alert(
        "Email Required",
        "Please provide an email address to purchase premium",
      );
      return;
    }

    try {
      const response = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          redirectURL:
            process.env.EXPO_PUBLIC_BASE_URL || "https://example.com",
        }),
      });

      const { url } = await response.json();
      if (url) {
        router.push({
          pathname: "/premium-checkout",
          params: { checkoutUrl: url },
        });
      }
    } catch (error) {
      console.error("Error:", error);
      Alert.alert(
        "Error",
        "Could not start the upgrade process. Please try again.",
      );
    }
  }, [userEmail, router]);

  useEffect(() => {
    if (userEmail && userEmail !== email) {
      setEmail(userEmail);
      checkPremium(userEmail);
    }
  }, [userEmail, email, setEmail, checkPremium]);

  return {
    isPremium,
    loading,
    initiatePremium,
    refetchPremium,
  };
}

export default usePremium;
