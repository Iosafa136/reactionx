import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Modal,
  Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import {
  Zap,
  Timer,
  RotateCcw,
  Award,
  BarChart3,
  Info,
  Settings,
  TrendingUp,
  Target,
  Sparkles,
} from "lucide-react-native";
import { useFocusEffect, useRouter } from "expo-router";

export default function ReactionTester() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [gameState, setGameState] = useState("idle");
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(null);
  const [history, setHistory] = useState([]);
  const [bestTime, setBestTime] = useState(null);
  const [showConsentModal, setShowConsentModal] = useState(false);

  const timerRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Pulsing animation for waiting state
  useEffect(() => {
    if (gameState === "waiting") {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [gameState]);

  // Check for consent on mount
  useEffect(() => {
    const checkConsent = async () => {
      const consent = await AsyncStorage.getItem("data_consent");
      if (!consent) {
        setShowConsentModal(true);
      }
    };
    checkConsent();
  }, []);

  const handleConsent = async () => {
    await AsyncStorage.setItem("data_consent", "true");
    setShowConsentModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  // Load best time from AsyncStorage on mount
  useFocusEffect(
    useCallback(() => {
      const loadBestTime = async () => {
        const savedBest = await AsyncStorage.getItem("reaction_best");
        if (savedBest) setBestTime(parseInt(savedBest));
      };
      loadBestTime();
    }, []),
  );

  // Update best time
  const updateBestTime = useCallback(
    async (time) => {
      if (bestTime === null || time < bestTime) {
        setBestTime(time);
        await AsyncStorage.setItem("reaction_best", time.toString());
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    },
    [bestTime],
  );

  const startTest = useCallback(() => {
    setGameState("waiting");
    setReactionTime(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const delay = Math.floor(Math.random() * 3000) + 2000;

    timerRef.current = setTimeout(() => {
      setGameState("ready");
      setStartTime(performance.now());
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }, delay);
  }, []);

  const handleAreaPress = useCallback(() => {
    if (
      gameState === "idle" ||
      gameState === "result" ||
      gameState === "error"
    ) {
      startTest();
    } else if (gameState === "waiting") {
      clearTimeout(timerRef.current);
      setGameState("error");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else if (gameState === "ready") {
      const endTime = performance.now();
      const time = Math.round(endTime - startTime);
      setReactionTime(time);
      setHistory((prev) => [time, ...prev].slice(0, 10));
      setGameState("result");
      updateBestTime(time);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

      // Celebration scale animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [gameState, startTime, startTest, updateBestTime]);

  const averageTime =
    history.length > 0
      ? Math.round(history.reduce((a, b) => a + b, 0) / history.length)
      : null;

  const getRank = (time) => {
    if (time < 200)
      return {
        label: "Superhuman",
        color: "#8B5CF6",
        gradient: ["#8B5CF6", "#6366F1"],
        emoji: "🚀",
      };
    if (time < 250)
      return {
        label: "Elite",
        color: "#3B82F6",
        gradient: ["#3B82F6", "#2563EB"],
        emoji: "⚡",
      };
    if (time < 300)
      return {
        label: "Excellent",
        color: "#10B981",
        gradient: ["#10B981", "#059669"],
        emoji: "🎯",
      };
    if (time < 400)
      return {
        label: "Good",
        color: "#F59E0B",
        gradient: ["#F59E0B", "#D97706"],
        emoji: "👍",
      };
    return {
      label: "Average",
      color: "#6B7280",
      gradient: ["#6B7280", "#4B5563"],
      emoji: "📊",
    };
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: "#0F172A", paddingTop: insets.top }}
    >
      <StatusBar style="light" />

      {/* Consent Modal - Enhanced */}
      <Modal
        visible={showConsentModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 24,
              padding: 28,
              maxWidth: 400,
              width: "100%",
              gap: 24,
              borderWidth: 1,
              borderColor: "rgba(148, 163, 184, 0.1)",
            }}
          >
            <View style={{ alignItems: "center", gap: 16 }}>
              <LinearGradient
                colors={["#3B82F6", "#8B5CF6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap size={36} color="white" fill="white" />
              </LinearGradient>
              <View style={{ alignItems: "center", gap: 4 }}>
                <Text
                  style={{
                    fontSize: 28,
                    fontWeight: "700",
                    color: "white",
                    textAlign: "center",
                  }}
                >
                  Welcome to ReactX
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#94A3B8",
                    textAlign: "center",
                  }}
                >
                  Test your reflexes. Track your progress.
                </Text>
              </View>
            </View>

            <View style={{ gap: 16 }}>
              <Text
                style={{
                  fontSize: 15,
                  color: "#CBD5E1",
                  lineHeight: 22,
                  textAlign: "center",
                }}
              >
                To help you track your progress, we'll store your test results
                locally on your device.
              </Text>
              <View
                style={{
                  backgroundColor: "rgba(30, 41, 59, 0.8)",
                  borderRadius: 12,
                  padding: 16,
                  gap: 10,
                  borderWidth: 1,
                  borderColor: "rgba(148, 163, 184, 0.1)",
                }}
              >
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <Sparkles size={14} color="#3B82F6" />
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "600",
                      color: "#3B82F6",
                      letterSpacing: 0.5,
                    }}
                  >
                    WE COLLECT
                  </Text>
                </View>
                <View style={{ gap: 8 }}>
                  {[
                    "Your reaction times",
                    "Your personal best score",
                    "Your recent test history",
                  ].map((item, i) => (
                    <View
                      key={i}
                      style={{ flexDirection: "row", alignItems: "flex-start" }}
                    >
                      <View
                        style={{
                          width: 4,
                          height: 4,
                          backgroundColor: "#3B82F6",
                          borderRadius: 2,
                          marginTop: 6,
                          marginRight: 10,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 13,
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
              <Text
                style={{
                  fontSize: 12,
                  color: "#64748B",
                  lineHeight: 18,
                  textAlign: "center",
                }}
              >
                All data stays on your device. Never shared. Delete anytime.
              </Text>
            </View>

            <View style={{ gap: 12 }}>
              <Pressable
                onPress={handleConsent}
                style={({ pressed }) => ({
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                })}
              >
                <LinearGradient
                  colors={["#3B82F6", "#2563EB"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    paddingVertical: 16,
                    borderRadius: 12,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{ fontSize: 16, fontWeight: "600", color: "white" }}
                  >
                    I Understand
                  </Text>
                </LinearGradient>
              </Pressable>

              <Pressable
                onPress={() => router.push("/privacy")}
                style={({ pressed }) => ({
                  opacity: pressed ? 0.5 : 1,
                })}
              >
                <Text
                  style={{
                    fontSize: 13,
                    color: "#3B82F6",
                    textAlign: "center",
                    textDecorationLine: "underline",
                  }}
                >
                  Read our Privacy Policy
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={["#1E293B", "#0F172A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingHorizontal: 20,
            paddingTop: 24,
            paddingBottom: 20,
            borderBottomWidth: 1,
            borderBottomColor: "rgba(148, 163, 184, 0.1)",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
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
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap size={22} color="white" fill="white" />
              </LinearGradient>
              <View>
                <Text
                  style={{ fontSize: 24, fontWeight: "700", color: "white" }}
                >
                  ReactX
                </Text>
                <Text style={{ fontSize: 12, color: "#64748B", marginTop: -2 }}>
                  Reaction Time Tester
                </Text>
              </View>
            </View>
            <Pressable
              onPress={() => router.push("/support")}
              style={({ pressed }) => ({
                opacity: pressed ? 0.5 : 1,
                backgroundColor: "rgba(148, 163, 184, 0.1)",
                padding: 10,
                borderRadius: 10,
              })}
            >
              <Settings size={20} color="#94A3B8" />
            </Pressable>
          </View>
        </LinearGradient>

        {/* Main Content */}
        <View style={{ padding: 16, gap: 16 }}>
          {/* Test Area - Enhanced with gradients and animations */}
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 20,
              padding: 20,
              gap: 20,
              borderWidth: 1,
              borderColor: "rgba(148, 163, 184, 0.1)",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: "white",
                  marginBottom: 6,
                }}
              >
                Test Your Speed
              </Text>
              <Text style={{ fontSize: 15, color: "#94A3B8", lineHeight: 20 }}>
                Measure your cognitive visual response speed in milliseconds.
              </Text>
            </View>

            <Pressable
              onPress={handleAreaPress}
              style={({ pressed }) => [
                {
                  height: 380,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                },
                pressed && { transform: [{ scale: 0.98 }] },
              ]}
            >
              {gameState === "idle" && (
                <LinearGradient
                  colors={[
                    "rgba(59, 130, 246, 0.1)",
                    "rgba(139, 92, 246, 0.1)",
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    flex: 1,
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 2,
                    borderColor: "rgba(59, 130, 246, 0.3)",
                    borderRadius: 16,
                    borderStyle: "dashed",
                  }}
                >
                  <View style={{ alignItems: "center", paddingHorizontal: 20 }}>
                    <View
                      style={{
                        width: 80,
                        height: 80,
                        backgroundColor: "rgba(59, 130, 246, 0.2)",
                        borderRadius: 40,
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 20,
                      }}
                    >
                      <Target size={40} color="#3B82F6" />
                    </View>
                    <Text
                      style={{
                        fontSize: 22,
                        fontWeight: "700",
                        color: "white",
                        marginBottom: 8,
                      }}
                    >
                      Tap to Begin
                    </Text>
                    <Text
                      style={{
                        fontSize: 15,
                        color: "#94A3B8",
                        textAlign: "center",
                        lineHeight: 22,
                      }}
                    >
                      Wait for green, then tap as fast as you can
                    </Text>
                  </View>
                </LinearGradient>
              )}

              {gameState === "waiting" && (
                <LinearGradient
                  colors={["#1E3A8A", "#1E40AF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={{
                    flex: 1,
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 16,
                  }}
                >
                  <Animated.View
                    style={{
                      alignItems: "center",
                      transform: [{ scale: pulseAnim }],
                    }}
                  >
                    <View
                      style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        borderRadius: 50,
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 20,
                      }}
                    >
                      <Timer size={50} color="white" />
                    </View>
                    <Text
                      style={{
                        fontSize: 24,
                        fontWeight: "700",
                        color: "white",
                      }}
                    >
                      Wait for green...
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "rgba(255, 255, 255, 0.7)",
                        marginTop: 8,
                      }}
                    >
                      Stay focused
                    </Text>
                  </Animated.View>
                </LinearGradient>
              )}

              {gameState === "ready" && (
                <LinearGradient
                  colors={["#10B981", "#059669"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    flex: 1,
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 16,
                  }}
                >
                  <View style={{ alignItems: "center" }}>
                    <Zap
                      size={80}
                      color="white"
                      fill="white"
                      style={{ marginBottom: 20 }}
                    />
                    <Text
                      style={{
                        fontSize: 48,
                        fontWeight: "900",
                        color: "white",
                        letterSpacing: 4,
                      }}
                    >
                      TAP!
                    </Text>
                  </View>
                </LinearGradient>
              )}

              {gameState === "result" && (
                <Animated.View
                  style={{
                    flex: 1,
                    width: "100%",
                    transform: [{ scale: scaleAnim }],
                  }}
                >
                  <LinearGradient
                    colors={getRank(reactionTime).gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                      flex: 1,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 16,
                      position: "relative",
                    }}
                  >
                    <View style={{ alignItems: "center" }}>
                      <Text
                        style={{
                          fontSize: 56,
                          marginBottom: 12,
                        }}
                      >
                        {getRank(reactionTime).emoji}
                      </Text>
                      <Text
                        style={{
                          fontSize: 13,
                          fontWeight: "600",
                          color: "rgba(255, 255, 255, 0.9)",
                          letterSpacing: 2,
                          marginBottom: 12,
                        }}
                      >
                        REACTION TIME
                      </Text>
                      <Text
                        style={{
                          fontSize: 72,
                          fontWeight: "900",
                          color: "white",
                          marginBottom: 8,
                        }}
                      >
                        {reactionTime}
                      </Text>
                      <Text
                        style={{
                          fontSize: 20,
                          fontWeight: "600",
                          color: "rgba(255, 255, 255, 0.9)",
                          marginBottom: 20,
                        }}
                      >
                        milliseconds
                      </Text>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          backgroundColor: "rgba(255, 255, 255, 0.25)",
                          paddingHorizontal: 20,
                          paddingVertical: 10,
                          borderRadius: 24,
                          gap: 8,
                        }}
                      >
                        <Award size={18} color="white" fill="white" />
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "700",
                            color: "white",
                          }}
                        >
                          {getRank(reactionTime).label} Rank
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        position: "absolute",
                        bottom: 20,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 6,
                        backgroundColor: "rgba(0, 0, 0, 0.2)",
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                        borderRadius: 20,
                      }}
                    >
                      <RotateCcw size={14} color="white" />
                      <Text
                        style={{
                          fontSize: 13,
                          color: "white",
                          fontWeight: "500",
                        }}
                      >
                        Tap anywhere to try again
                      </Text>
                    </View>
                  </LinearGradient>
                </Animated.View>
              )}

              {gameState === "error" && (
                <LinearGradient
                  colors={["#DC2626", "#B91C1C"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    flex: 1,
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 16,
                  }}
                >
                  <View style={{ alignItems: "center" }}>
                    <Text style={{ fontSize: 56, marginBottom: 16 }}>⚠️</Text>
                    <Text
                      style={{
                        fontSize: 28,
                        fontWeight: "700",
                        color: "white",
                        marginBottom: 8,
                      }}
                    >
                      Too Early!
                    </Text>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "rgba(255, 255, 255, 0.9)",
                      }}
                    >
                      Wait for the green signal
                    </Text>
                  </View>
                  <View
                    style={{
                      position: "absolute",
                      bottom: 20,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                      backgroundColor: "rgba(0, 0, 0, 0.2)",
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 20,
                    }}
                  >
                    <RotateCcw size={14} color="white" />
                    <Text
                      style={{
                        fontSize: 13,
                        color: "white",
                        fontWeight: "500",
                      }}
                    >
                      Tap anywhere to reset
                    </Text>
                  </View>
                </LinearGradient>
              )}
            </Pressable>
          </View>

          {/* Stats Grid */}
          <View style={{ flexDirection: "row", gap: 12 }}>
            {/* Personal Best */}
            <View
              style={{
                flex: 1,
                backgroundColor: "#1E293B",
                borderRadius: 16,
                padding: 16,
                borderWidth: 1,
                borderColor: "rgba(34, 197, 94, 0.3)",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: "rgba(34, 197, 94, 0.15)",
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                <Award size={22} color="#22C55E" />
              </View>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "600",
                  color: "#64748B",
                  letterSpacing: 0.5,
                  marginBottom: 6,
                }}
              >
                PERSONAL BEST
              </Text>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: "#22C55E",
                }}
              >
                {bestTime || "--"}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: "#64748B",
                  marginTop: 2,
                }}
              >
                milliseconds
              </Text>
            </View>

            {/* Average */}
            <View
              style={{
                flex: 1,
                backgroundColor: "#1E293B",
                borderRadius: 16,
                padding: 16,
                borderWidth: 1,
                borderColor: "rgba(59, 130, 246, 0.3)",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: "rgba(59, 130, 246, 0.15)",
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                <TrendingUp size={22} color="#3B82F6" />
              </View>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "600",
                  color: "#64748B",
                  letterSpacing: 0.5,
                  marginBottom: 6,
                }}
              >
                AVG (LAST 10)
              </Text>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: "#3B82F6",
                }}
              >
                {averageTime || "--"}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: "#64748B",
                  marginTop: 2,
                }}
              >
                milliseconds
              </Text>
            </View>
          </View>

          {/* Performance History */}
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 16,
              padding: 20,
              borderWidth: 1,
              borderColor: "rgba(148, 163, 184, 0.1)",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <BarChart3 size={20} color="#3B82F6" />
                <Text
                  style={{ fontSize: 18, fontWeight: "700", color: "white" }}
                >
                  Recent Tests
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: "rgba(59, 130, 246, 0.15)",
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 12,
                }}
              >
                <Text
                  style={{ fontSize: 12, fontWeight: "600", color: "#3B82F6" }}
                >
                  {history.length}/10
                </Text>
              </View>
            </View>

            <View style={{ gap: 0 }}>
              {history.length === 0 ? (
                <View
                  style={{
                    paddingVertical: 40,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#64748B",
                      fontStyle: "italic",
                    }}
                  >
                    No attempts yet. Start testing!
                  </Text>
                </View>
              ) : (
                history.map((time, i) => (
                  <View
                    key={i}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingVertical: 12,
                      borderBottomWidth: i === history.length - 1 ? 0 : 1,
                      borderBottomColor: "rgba(148, 163, 184, 0.1)",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <View
                        style={{
                          width: 32,
                          height: 32,
                          backgroundColor:
                            time === bestTime
                              ? "rgba(34, 197, 94, 0.15)"
                              : "rgba(148, 163, 184, 0.1)",
                          borderRadius: 8,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: "600",
                            color: time === bestTime ? "#22C55E" : "#64748B",
                          }}
                        >
                          #{history.length - i}
                        </Text>
                      </View>
                      <Text style={{ fontSize: 14, color: "#94A3B8" }}>
                        Attempt
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 18,
                          fontWeight: "700",
                          color: time === bestTime ? "#22C55E" : "white",
                        }}
                      >
                        {time}
                      </Text>
                      <Text
                        style={{
                          fontSize: 13,
                          color: time === bestTime ? "#22C55E" : "#64748B",
                        }}
                      >
                        ms
                      </Text>
                      {time === bestTime && (
                        <Sparkles size={16} color="#22C55E" />
                      )}
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>

          {/* How It Works */}
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 16,
              padding: 20,
              gap: 14,
              borderWidth: 1,
              borderColor: "rgba(148, 163, 184, 0.1)",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <Info size={18} color="#3B82F6" />
              <Text style={{ fontSize: 18, fontWeight: "700", color: "white" }}>
                How It Works
              </Text>
            </View>
            <View style={{ gap: 12 }}>
              {[
                "Random 2-5 second delay prevents prediction",
                "Average human reaction time: 250-280ms",
                "Practice improves cognitive response speed",
              ].map((text, i) => (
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
                      marginTop: 6,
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
                    {text}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Pro Tip */}
          <LinearGradient
            colors={["rgba(139, 92, 246, 0.15)", "rgba(59, 130, 246, 0.15)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 16,
              padding: 20,
              gap: 12,
              borderWidth: 1,
              borderColor: "rgba(139, 92, 246, 0.3)",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Sparkles size={18} color="#A78BFA" />
              <Text
                style={{ fontSize: 16, fontWeight: "700", color: "#C4B5FD" }}
              >
                Pro Tip
              </Text>
            </View>
            <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 20 }}>
              Use a high-refresh display and minimize background apps to reduce
              latency and achieve your best times.
            </Text>
          </LinearGradient>
        </View>
      </ScrollView>
    </View>
  );
}
