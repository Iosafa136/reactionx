import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";
import { WebView } from "react-native-webview";
import usePremium from "../utils/usePremium";

export default function PremiumCheckout() {
  const { checkoutUrl } = useLocalSearchParams();
  const router = useRouter();
  const { refetchPremium } = usePremium();

  useEffect(() => {
    if (Platform.OS === "web") {
      if (checkoutUrl) {
        const popup = window.open(checkoutUrl, "_blank", "popup");
        const checkClosed = setInterval(() => {
          try {
            if (
              popup.closed ||
              popup.location.href.includes(process.env.EXPO_PUBLIC_BASE_URL)
            ) {
              clearInterval(checkClosed);
              popup.close();
              refetchPremium().finally(() => router.back());
            }
          } catch (e) {}
        }, 1000);
      } else {
        router.back();
      }
    }
  }, [checkoutUrl, router, refetchPremium]);

  const handleWebViewClose = () => {
    refetchPremium().finally(() => router.back());
  };

  const handleShouldStartLoadWithRequest = (request) => {
    if (request.url.startsWith(process.env.EXPO_PUBLIC_BASE_URL)) {
      handleWebViewClose();
      return false;
    }
    return true;
  };

  if (Platform.OS === "web") {
    return null;
  }

  return (
    <WebView
      source={{ uri: checkoutUrl }}
      style={{ flex: 1 }}
      onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
    />
  );
}
