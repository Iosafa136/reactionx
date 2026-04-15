import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Timer,
  Zap,
  RotateCcw,
  Award,
  BarChart3,
  Info,
  TrendingUp,
  Sparkles,
  Crown,
  Lock,
  Target,
} from "lucide-react";
import usePremium from "@/utils/usePremium";

export default function ReactionTester() {
  const [gameState, setGameState] = useState("idle");
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(null);
  const [history, setHistory] = useState([]);
  const [bestTime, setBestTime] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [trainingMode, setTrainingMode] = useState("classic"); // classic, speed, marathon, focus
  const [roundCount, setRoundCount] = useState(0);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const {
    isPremium,
    loading: premiumLoading,
    initiatePremium,
  } = usePremium(userEmail);

  const timerRef = useRef(null);

  // Load saved data
  useEffect(() => {
    const savedBest = localStorage.getItem("reaction_best");
    const savedEmail = localStorage.getItem("reaction_email");
    const savedHistory = localStorage.getItem("reaction_history");

    if (savedBest) setBestTime(parseInt(savedBest));
    if (savedEmail) setUserEmail(savedEmail);
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {}
    }
  }, []);

  // Save email
  useEffect(() => {
    if (userEmail) {
      localStorage.setItem("reaction_email", userEmail);
    }
  }, [userEmail]);

  // Save history
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem("reaction_history", JSON.stringify(history));
    }
  }, [history]);

  // Update best time
  useEffect(() => {
    if (
      reactionTime !== null &&
      (bestTime === null || reactionTime < bestTime)
    ) {
      setBestTime(reactionTime);
      localStorage.setItem("reaction_best", reactionTime.toString());
    }
  }, [reactionTime, bestTime]);

  const getDelayForMode = () => {
    switch (trainingMode) {
      case "speed":
        return Math.floor(Math.random() * 1500) + 1000; // 1-2.5s
      case "marathon":
        return Math.floor(Math.random() * 3000) + 2000; // 2-5s
      case "focus":
        return Math.floor(Math.random() * 5000) + 3000; // 3-8s
      default:
        return Math.floor(Math.random() * 3000) + 2000; // 2-5s
    }
  };

  const startTest = useCallback(() => {
    setGameState("waiting");
    setReactionTime(null);

    const delay = getDelayForMode();

    timerRef.current = setTimeout(() => {
      setGameState("ready");
      setStartTime(performance.now());
    }, delay);
  }, [trainingMode]);

  const handleAreaClick = useCallback(() => {
    if (
      gameState === "idle" ||
      gameState === "result" ||
      gameState === "error"
    ) {
      startTest();
    } else if (gameState === "waiting") {
      clearTimeout(timerRef.current);
      setGameState("error");
    } else if (gameState === "ready") {
      const endTime = performance.now();
      const time = Math.round(endTime - startTime);
      setReactionTime(time);
      setHistory((prev) => [time, ...prev].slice(0, 50));
      setGameState("result");
      setRoundCount((prev) => prev + 1);

      // Auto-continue for marathon mode
      if (trainingMode === "marathon" && roundCount < 19) {
        setTimeout(() => startTest(), 1500);
      }
    }
  }, [gameState, startTime, startTest, trainingMode, roundCount]);

  const handleModeChange = (mode) => {
    if (!isPremium && mode !== "classic") {
      setShowPremiumModal(true);
      return;
    }
    setTrainingMode(mode);
    setRoundCount(0);
    setGameState("idle");
  };

  const averageTime =
    history.length > 0
      ? Math.round(history.reduce((a, b) => a + b, 0) / history.length)
      : null;

  const last10Average =
    history.length > 0
      ? Math.round(
          history.slice(0, 10).reduce((a, b) => a + b, 0) /
            Math.min(history.length, 10),
        )
      : null;

  const getTrend = () => {
    if (history.length < 10) return null;
    const recent5 = history.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
    const previous5 = history.slice(5, 10).reduce((a, b) => a + b, 0) / 5;
    const diff = previous5 - recent5;
    return { diff: Math.round(diff), improving: diff > 0 };
  };

  const trend = getTrend();

  const getRank = (time) => {
    if (time < 200)
      return {
        label: "Superhuman",
        emoji: "🚀",
        color: "#3B82F6",
        gradient: "from-blue-500 to-purple-500",
      };
    if (time < 250)
      return {
        label: "Elite",
        emoji: "⚡",
        color: "#10B981",
        gradient: "from-emerald-500 to-teal-500",
      };
    if (time < 300)
      return {
        label: "Excellent",
        emoji: "🎯",
        color: "#22C55E",
        gradient: "from-green-500 to-emerald-500",
      };
    if (time < 400)
      return {
        label: "Good",
        emoji: "👍",
        color: "#6B7280",
        gradient: "from-gray-500 to-slate-500",
      };
    return {
      label: "Average",
      emoji: "📊",
      color: "#9CA3AF",
      gradient: "from-gray-400 to-gray-500",
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] font-sans text-white flex flex-col items-center p-4 md:p-8">
      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full relative border border-slate-700 shadow-2xl">
            <button
              onClick={() => setShowPremiumModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-2xl"
            >
              ✕
            </button>

            <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl mx-auto mb-4 shadow-lg shadow-yellow-500/30">
              <Crown size={40} color="white" />
            </div>

            <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Upgrade to Premium
            </h2>
            <p className="text-slate-400 text-center mb-6">
              Unlock advanced training modes and detailed analytics
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 bg-slate-700/50 p-3 rounded-lg">
                <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Speed Training Mode
                  </p>
                  <p className="text-sm text-slate-400">
                    Faster delays (1-2.5s) for intense practice
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-700/50 p-3 rounded-lg">
                <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-white">Marathon Mode</p>
                  <p className="text-sm text-slate-400">
                    20 rounds auto-play for endurance training
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-700/50 p-3 rounded-lg">
                <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Focus Training Mode
                  </p>
                  <p className="text-sm text-slate-400">
                    Longer delays (3-8s) to test patience
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-700/50 p-3 rounded-lg">
                <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-white">Advanced Analytics</p>
                  <p className="text-sm text-slate-400">
                    Performance trends, all-time stats, improvement tracking
                  </p>
                </div>
              </div>
            </div>

            {!userEmail && (
              <input
                type="email"
                placeholder="Enter your email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            )}

            <div className="text-center mb-4">
              <div className="text-5xl font-black bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                $1
              </div>
              <div className="text-slate-400 font-semibold">
                Lifetime Access • One-Time Payment
              </div>
            </div>

            <button
              onClick={() => {
                if (!userEmail) {
                  alert("Please enter your email address");
                  return;
                }
                initiatePremium();
                setShowPremiumModal(false);
              }}
              disabled={premiumLoading}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-slate-900 font-bold py-4 rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all disabled:opacity-50 shadow-lg shadow-yellow-500/30 text-lg"
            >
              {premiumLoading ? "Loading..." : "⚡ Upgrade Now"}
            </button>
          </div>
        </div>
      )}

      {/* Navigation / Header */}
      <nav className="w-full max-w-6xl flex items-center justify-between mb-8 border-b border-slate-700/50 pb-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-t-2xl px-6 pt-4">
        <div className="flex items-center gap-3">
          <img
            src="https://ucarecdn.com/6a1c3c77-8428-46ee-ba1f-1f7baa50cde4/-/format/auto/"
            alt="ReactX Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            ReactX
          </span>
          {isPremium && (
            <span className="ml-2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-slate-900 text-xs font-bold rounded-full flex items-center gap-1 shadow-lg shadow-yellow-500/30">
              <Crown size={12} /> PRO
            </span>
          )}
        </div>
        <div className="flex gap-8">
          <span className="text-white font-semibold border-b-2 border-blue-500 pb-3 -mb-[17px] cursor-pointer">
            Tester
          </span>
          <button
            onClick={() => !isPremium && setShowPremiumModal(true)}
            className={`font-normal border-b-2 border-transparent pb-3 transition-all ${
              isPremium
                ? "text-slate-400 cursor-not-allowed opacity-50"
                : "text-yellow-400 hover:text-yellow-300 cursor-pointer flex items-center gap-1"
            }`}
          >
            {!isPremium && <Crown size={14} />}
            Analytics
          </button>
        </div>
      </nav>

      {/* Training Mode Selector */}
      <div className="w-full max-w-6xl mb-6">
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Target size={20} className="text-blue-400" />
              Training Mode
            </h3>
            {!isPremium && (
              <button
                onClick={() => setShowPremiumModal(true)}
                className="text-sm text-yellow-400 hover:text-yellow-300 font-bold flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 rounded-lg border border-yellow-500/30"
              >
                <Crown size={14} /> Unlock All
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => handleModeChange("classic")}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                trainingMode === "classic"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600"
              }`}
            >
              ⚡ Classic
            </button>
            <button
              onClick={() => handleModeChange("speed")}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all relative ${
                trainingMode === "speed"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600"
              }`}
            >
              🚀 Speed
              {!isPremium && (
                <Lock
                  size={14}
                  className="absolute top-2 right-2 text-yellow-400"
                />
              )}
            </button>
            <button
              onClick={() => handleModeChange("marathon")}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all relative ${
                trainingMode === "marathon"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600"
              }`}
            >
              🏃 Marathon
              {!isPremium && (
                <Lock
                  size={14}
                  className="absolute top-2 right-2 text-yellow-400"
                />
              )}
            </button>
            <button
              onClick={() => handleModeChange("focus")}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all relative ${
                trainingMode === "focus"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600"
              }`}
            >
              🎯 Focus
              {!isPremium && (
                <Lock
                  size={14}
                  className="absolute top-2 right-2 text-yellow-400"
                />
              )}
            </button>
          </div>
          {trainingMode === "marathon" && (
            <div className="mt-4 text-sm text-slate-300 flex items-center gap-2 bg-slate-700/30 px-4 py-2 rounded-lg">
              <Target size={16} className="text-blue-400" />
              <span className="font-semibold">Round {roundCount}/20</span>
              {roundCount === 20 && (
                <span className="text-green-400">✓ Complete!</span>
              )}
            </div>
          )}
        </div>
      </div>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Test Area */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8 shadow-2xl">
            <div className="flex flex-col gap-2 mb-6">
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                Reaction Time Test
              </h1>
              <p className="text-slate-400 text-base">
                Measure your cognitive visual response speed with precision.
              </p>
            </div>

            <div
              onClick={handleAreaClick}
              className={`
                h-[420px] rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 relative overflow-hidden shadow-xl
                ${gameState === "idle" ? "bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-dashed border-slate-600/50 hover:border-blue-500/50 hover:shadow-blue-500/20" : ""}
                ${gameState === "waiting" ? "bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border-2 border-blue-500/50 shadow-blue-500/30" : ""}
                ${gameState === "ready" ? "bg-gradient-to-br from-green-500 to-emerald-600 border-2 border-green-400 shadow-green-500/50" : ""}
                ${gameState === "result" ? `bg-gradient-to-br ${getRank(reactionTime).gradient} border-2 border-white/20` : ""}
                ${gameState === "error" ? "bg-gradient-to-br from-red-500/80 to-rose-600/80 border-2 border-red-400 shadow-red-500/50" : ""}
              `}
            >
              {gameState === "idle" && (
                <>
                  <Zap
                    size={64}
                    className="text-blue-400 mb-6 drop-shadow-glow"
                  />
                  <p className="text-2xl font-bold text-white mb-2">
                    Click to Begin
                  </p>
                  <p className="text-slate-300 text-base text-center px-6 max-w-md">
                    Wait for the area to turn green, then click as fast as you
                    can.
                  </p>
                </>
              )}

              {gameState === "waiting" && (
                <>
                  <Timer
                    size={64}
                    className="text-blue-400 mb-6 animate-pulse-slow"
                  />
                  <p className="text-2xl font-bold text-white">
                    Wait for green...
                  </p>
                  <p className="text-blue-300 text-sm mt-2">Stay focused...</p>
                </>
              )}

              {gameState === "ready" && (
                <>
                  <Zap
                    size={80}
                    className="text-white mb-6 animate-bounce-fast drop-shadow-2xl"
                    fill="white"
                  />
                  <p className="text-5xl font-black text-white uppercase tracking-widest drop-shadow-2xl">
                    CLICK NOW!
                  </p>
                </>
              )}

              {gameState === "result" && (
                <>
                  <div className="text-center">
                    <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">
                      Your Reaction Time
                    </p>
                    <p className="text-8xl font-black text-white mb-6 drop-shadow-2xl animate-scale-in">
                      {reactionTime}ms
                    </p>
                    <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full text-lg font-bold text-white shadow-xl">
                      <span className="text-3xl">
                        {getRank(reactionTime).emoji}
                      </span>
                      <span>{getRank(reactionTime).label} Rank</span>
                    </div>
                  </div>
                  <p className="absolute bottom-8 text-white/70 text-sm flex items-center gap-2 font-medium">
                    <RotateCcw size={16} /> Click anywhere to try again
                  </p>
                </>
              )}

              {gameState === "error" && (
                <>
                  <p className="text-3xl font-bold text-white mb-2">
                    ⚠️ Too Early!
                  </p>
                  <p className="text-red-100 text-base">
                    Wait for green before clicking.
                  </p>
                  <p className="absolute bottom-8 text-white/70 text-sm flex items-center gap-2 font-medium">
                    <RotateCcw size={16} /> Click anywhere to reset
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 shadow-xl">
            <div className="flex items-center gap-3 text-white font-bold mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Info size={18} className="text-white" />
              </div>
              <span className="text-lg">How It Works</span>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm text-slate-300 py-2 flex items-start bg-slate-700/30 rounded-lg px-4">
                <span className="text-blue-400 mr-3 font-bold text-lg">•</span>
                <span className="flex-1">
                  The delay between "Wait" and "Go" is{" "}
                  <span className="text-blue-400 font-semibold">
                    randomized
                  </span>{" "}
                  to prevent prediction.
                </span>
              </p>
              <p className="text-sm text-slate-300 py-2 flex items-start bg-slate-700/30 rounded-lg px-4">
                <span className="text-green-400 mr-3 font-bold text-lg">•</span>
                <span className="flex-1">
                  Human average reaction time is approximately{" "}
                  <span className="text-green-400 font-semibold">
                    250-280ms
                  </span>
                  .
                </span>
              </p>
              <p className="text-sm text-slate-300 py-2 flex items-start bg-slate-700/30 rounded-lg px-4">
                <span className="text-purple-400 mr-3 font-bold text-lg">
                  •
                </span>
                <span className="flex-1">
                  Consistent training can{" "}
                  <span className="text-purple-400 font-semibold">
                    reduce cognitive latency
                  </span>{" "}
                  and improve focus.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BarChart3 size={20} className="text-blue-400" />
                Performance
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Personal Best
                </span>
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg shadow-green-500/10">
                  <Award size={20} className="text-green-400" />
                  <span className="text-2xl font-black text-white">
                    {bestTime ? `${bestTime}ms` : "--"}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Recent Average
                </span>
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg shadow-blue-500/10">
                  <TrendingUp size={20} className="text-blue-400" />
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white">
                      {last10Average ? `${last10Average}ms` : "--"}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">
                      (Last 10)
                    </span>
                  </div>
                </div>
              </div>

              {isPremium && averageTime && (
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold text-yellow-400 uppercase tracking-widest flex items-center gap-1">
                    <Crown size={12} /> All-Time Average
                  </span>
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg shadow-yellow-500/10">
                    <BarChart3 size={20} className="text-yellow-400" />
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-white">
                        {averageTime}ms
                      </span>
                      <span className="text-slate-400 text-xs font-medium">
                        ({history.length} tests)
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {isPremium && trend && (
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold text-yellow-400 uppercase tracking-widest flex items-center gap-1">
                    <Crown size={12} /> Performance Trend
                  </span>
                  <div
                    className={`border rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg ${
                      trend.improving
                        ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 shadow-green-500/10"
                        : "bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-500/30 shadow-red-500/10"
                    }`}
                  >
                    <TrendingUp
                      size={20}
                      className={
                        trend.improving ? "text-green-400" : "text-red-400"
                      }
                    />
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-xl font-black ${trend.improving ? "text-green-400" : "text-red-400"}`}
                      >
                        {trend.improving ? "↓" : "↑"} {Math.abs(trend.diff)}ms
                      </span>
                      <span className="text-slate-400 text-xs font-medium">
                        {trend.improving ? "improving" : "slower"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Sparkles size={14} className="text-yellow-400" />
                Recent Attempts
              </h3>
              <div className="flex flex-col gap-0">
                {history.length === 0 ? (
                  <p className="text-sm text-slate-500 italic py-3 text-center bg-slate-700/20 rounded-lg">
                    No data yet. Start testing!
                  </p>
                ) : (
                  history.slice(0, 10).map((time, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-3 px-2 border-b border-slate-700/50 last:border-0 hover:bg-slate-700/20 rounded transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold text-slate-300">
                          {history.length - i}
                        </span>
                        <span className="text-sm text-slate-400">Attempt</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {time === bestTime && (
                          <Sparkles size={14} className="text-yellow-400" />
                        )}
                        <span
                          className={`text-base font-bold ${time === bestTime ? "text-green-400" : "text-white"}`}
                        >
                          {time}ms
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl border border-blue-500/30 p-6 shadow-xl shadow-blue-500/10">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💡</span>
              <h3 className="text-base font-bold text-blue-300">Pro Tip</h3>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed">
              Use a high-refresh rate monitor (120Hz+) and a wired mouse to
              minimize external hardware latency and achieve peak performance.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-16 text-slate-500 text-sm font-medium">
        © 2026 ReactX • High-Performance Cognitive Testing
      </footer>

      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }

        @keyframes bounce-fast {
          0%, 100% {
            transform: translateY(-20%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: translateY(0);
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }

        @keyframes scale-in {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-bounce-fast {
          animation: bounce-fast 0.6s infinite;
        }

        .animate-scale-in {
          animation: scale-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .drop-shadow-glow {
          filter: drop-shadow(0 0 20px rgba(96, 165, 250, 0.5));
        }
      `}</style>
    </div>
  );
}
