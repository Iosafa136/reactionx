import { create } from "zustand";
import { useCallback, useEffect } from "react";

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

  const initiatePremium = useCallback(async () => {
    if (!userEmail) {
      alert("Please provide an email address to purchase premium");
      return;
    }

    try {
      const response = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          redirectURL: window.location.href,
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.open(url, "_blank", "popup");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Could not start the upgrade process. Please try again.");
    }
  }, [userEmail]);

  useEffect(() => {
    if (userEmail && userEmail !== email) {
      setEmail(userEmail);

      // Check for session_id in URL
      const urlParams = new URLSearchParams(window.location.search);
      const sessionId = urlParams.get("session_id");

      checkPremium(userEmail, sessionId);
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
