import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft, Shield } from "lucide-react-native";

export default function PrivacyPolicy() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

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
          <Shield size={22} color="#3B82F6" />
          <Text style={{ fontSize: 20, fontWeight: "700", color: "white" }}>
            Privacy Policy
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
        <View style={{ gap: 24 }}>
          <View
            style={{
              backgroundColor: "rgba(59, 130, 246, 0.1)",
              borderRadius: 12,
              padding: 14,
              borderWidth: 1,
              borderColor: "rgba(59, 130, 246, 0.2)",
            }}
          >
            <Text style={{ fontSize: 13, color: "#60A5FA", fontWeight: "500" }}>
              Last Updated: April 14, 2026
            </Text>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              What Data We Collect
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              ReactX collects and stores the following data locally on your
              device:
            </Text>
            <View style={{ gap: 10, paddingLeft: 4 }}>
              {[
                "Your reaction time measurements (in milliseconds)",
                "Your personal best score",
                "Your recent test history (last 10 attempts)",
              ].map((item, i) => (
                <View
                  key={i}
                  style={{ flexDirection: "row", alignItems: "flex-start" }}
                >
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: "#3B82F6",
                      borderRadius: 3,
                      marginTop: 7,
                      marginRight: 12,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#94A3B8",
                      flex: 1,
                      lineHeight: 20,
                    }}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              How We Store Your Data
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              All data is stored locally on your device using AsyncStorage. This
              means:
            </Text>
            <View style={{ gap: 10, paddingLeft: 4 }}>
              {[
                "Your data never leaves your device",
                "We do not transmit your data to any servers",
                "We do not share your data with third parties",
                "If you delete the app, all your data is permanently removed",
              ].map((item, i) => (
                <View
                  key={i}
                  style={{ flexDirection: "row", alignItems: "flex-start" }}
                >
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: "#22C55E",
                      borderRadius: 3,
                      marginTop: 7,
                      marginRight: 12,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#94A3B8",
                      flex: 1,
                      lineHeight: 20,
                    }}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              Why We Collect This Data
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              We collect your reaction times and scores solely to provide you
              with:
            </Text>
            <View style={{ gap: 10, paddingLeft: 4 }}>
              {[
                "Personal best tracking",
                "Performance analytics (average times)",
                "Historical progress tracking",
              ].map((item, i) => (
                <View
                  key={i}
                  style={{ flexDirection: "row", alignItems: "flex-start" }}
                >
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: "#8B5CF6",
                      borderRadius: 3,
                      marginTop: 7,
                      marginRight: 12,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#94A3B8",
                      flex: 1,
                      lineHeight: 20,
                    }}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              Your Rights
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              You have full control over your data:
            </Text>
            <View
              style={{
                backgroundColor: "rgba(30, 41, 59, 0.6)",
                borderRadius: 12,
                padding: 16,
                gap: 10,
                borderWidth: 1,
                borderColor: "rgba(148, 163, 184, 0.1)",
              }}
            >
              {[
                "You can delete the app at any time to remove all stored data",
                "You can clear your device's app data through your device settings",
              ].map((item, i) => (
                <View
                  key={i}
                  style={{ flexDirection: "row", alignItems: "flex-start" }}
                >
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: "#F59E0B",
                      borderRadius: 3,
                      marginTop: 7,
                      marginRight: 12,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#94A3B8",
                      flex: 1,
                      lineHeight: 20,
                    }}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              Third-Party Services
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              ReactX does not use any third-party analytics, advertising, or
              tracking services.
            </Text>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              Changes to This Policy
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              We may update this privacy policy from time to time. Any changes
              will be reflected in the "Last Updated" date at the top of this
              page.
            </Text>
          </View>

          <View style={{ gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
              Contact Us
            </Text>
            <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 22 }}>
              If you have any questions about this privacy policy or how we
              handle your data, please contact us at:
            </Text>
            <View
              style={{
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                borderRadius: 12,
                padding: 16,
                borderWidth: 1,
                borderColor: "rgba(59, 130, 246, 0.2)",
              }}
            >
              <Text
                style={{ fontSize: 15, color: "#60A5FA", fontWeight: "600" }}
              >
                support@reactx.app
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
