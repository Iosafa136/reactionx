import React from "react";
import { View, Text, ScrollView, Pressable, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  ChevronLeft,
  Mail,
  ExternalLink,
  Shield,
  Zap,
  Info,
} from "lucide-react-native";

export default function Support() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleEmailPress = () => {
    Linking.openURL("mailto:support@reactx.app");
  };

  const handlePrivacyPress = () => {
    router.push("/privacy");
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: "#0F172A", paddingTop: insets.top }}
    >
      <StatusBar style="light" />

      {/* Header */}
      <LinearGradient
        colors={["#1E293B", "#0F172A"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingHorizontal: 16,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: "rgba(148, 163, 184, 0.1)",
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            opacity: pressed ? 0.5 : 1,
            backgroundColor: "rgba(148, 163, 184, 0.1)",
            padding: 8,
            borderRadius: 10,
          })}
        >
          <ChevronLeft size={24} color="white" />
        </Pressable>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Info size={22} color="#3B82F6" />
          <Text style={{ fontSize: 20, fontWeight: "700", color: "white" }}>
            Support & Info
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: 16 }}>
          {/* App Info */}
          <LinearGradient
            colors={["rgba(59, 130, 246, 0.1)", "rgba(139, 92, 246, 0.1)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 16,
              padding: 20,
              gap: 14,
              borderWidth: 1,
              borderColor: "rgba(59, 130, 246, 0.2)",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
            >
              <LinearGradient
                colors={["#3B82F6", "#8B5CF6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap size={26} color="white" fill="white" />
              </LinearGradient>
              <View>
                <Text
                  style={{ fontSize: 20, fontWeight: "700", color: "white" }}
                >
                  About ReactX
                </Text>
                <Text style={{ fontSize: 13, color: "#94A3B8", marginTop: 2 }}>
                  Reaction Time Tester
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              A cognitive performance tool designed to measure and improve your
              visual reaction time. Track your progress, compete with yourself,
              and sharpen your reflexes.
            </Text>
            <View
              style={{
                backgroundColor: "rgba(30, 41, 59, 0.6)",
                borderRadius: 10,
                padding: 12,
                gap: 4,
                borderWidth: 1,
                borderColor: "rgba(148, 163, 184, 0.1)",
              }}
            >
              <Text style={{ fontSize: 13, color: "#94A3B8" }}>
                Version 1.0.0
              </Text>
              <Text style={{ fontSize: 13, color: "#94A3B8" }}>
                © 2026 ReactX. All rights reserved.
              </Text>
            </View>
          </LinearGradient>

          {/* Contact Support */}
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 16,
              overflow: "hidden",
              borderWidth: 1,
              borderColor: "rgba(148, 163, 184, 0.1)",
            }}
          >
            <View style={{ padding: 20, paddingBottom: 14 }}>
              <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
                Contact & Support
              </Text>
            </View>

            <Pressable
              onPress={handleEmailPress}
              style={({ pressed }) => ({
                backgroundColor: pressed
                  ? "rgba(59, 130, 246, 0.1)"
                  : "transparent",
                paddingHorizontal: 20,
                paddingVertical: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                borderTopWidth: 1,
                borderTopColor: "rgba(148, 163, 184, 0.1)",
              })}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: "rgba(59, 130, 246, 0.15)",
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Mail size={20} color="#3B82F6" />
                </View>
                <View>
                  <Text
                    style={{ fontSize: 15, fontWeight: "600", color: "white" }}
                  >
                    Email Support
                  </Text>
                  <Text
                    style={{ fontSize: 13, color: "#64748B", marginTop: 2 }}
                  >
                    support@reactx.app
                  </Text>
                </View>
              </View>
              <ExternalLink size={18} color="#64748B" />
            </Pressable>

            <Pressable
              onPress={handlePrivacyPress}
              style={({ pressed }) => ({
                backgroundColor: pressed
                  ? "rgba(59, 130, 246, 0.1)"
                  : "transparent",
                paddingHorizontal: 20,
                paddingVertical: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                borderTopWidth: 1,
                borderTopColor: "rgba(148, 163, 184, 0.1)",
              })}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: "rgba(59, 130, 246, 0.15)",
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Shield size={20} color="#3B82F6" />
                </View>
                <Text
                  style={{ fontSize: 15, fontWeight: "600", color: "white" }}
                >
                  Privacy Policy
                </Text>
              </View>
              <ChevronLeft
                size={18}
                color="#64748B"
                style={{ transform: [{ rotate: "180deg" }] }}
              />
            </Pressable>
          </View>

          {/* FAQ */}
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 16,
              padding: 20,
              gap: 18,
              borderWidth: 1,
              borderColor: "rgba(148, 163, 184, 0.1)",
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              Frequently Asked Questions
            </Text>

            <View style={{ gap: 16 }}>
              {[
                {
                  q: "Is my data shared with anyone?",
                  a: "No. All your data is stored locally on your device and never transmitted to any servers or third parties.",
                },
                {
                  q: "How can I delete my data?",
                  a: "Simply delete the app from your device. All stored data will be permanently removed.",
                },
                {
                  q: "What's a good reaction time?",
                  a: "The average human reaction time is 250-280ms. Under 200ms is exceptional, and 250-300ms is excellent.",
                },
                {
                  q: "Can I improve my reaction time?",
                  a: "Yes! Regular practice, proper rest, and minimizing distractions can help improve your cognitive response speed.",
                },
              ].map((item, i) => (
                <View key={i} style={{ gap: 8 }}>
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: "600",
                      color: "white",
                      lineHeight: 20,
                    }}
                  >
                    {item.q}
                  </Text>
                  <Text
                    style={{ fontSize: 14, color: "#94A3B8", lineHeight: 20 }}
                  >
                    {item.a}
                  </Text>
                  {i < 3 && (
                    <View
                      style={{
                        height: 1,
                        backgroundColor: "rgba(148, 163, 184, 0.1)",
                        marginTop: 8,
                      }}
                    />
                  )}
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
