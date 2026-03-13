"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  generatePlotTwist,
  generateTimeoutTwist,
  generateNarratorComment,
  getChaosLevel,
  GENRES,
  Genre,
} from "@/lib/twist-engine";
import {
  getSavedStories,
  saveStory,
  deleteStory,
  storyToText,
  SavedStory,
} from "@/lib/story-storage";

type StoryEntry = {
  author: "user" | "machine" | "narrator";
  text: string;
  turnNumber: number;
};

type GamePhase = "menu" | "playing" | "gameover" | "gallery";

export default function Home() {
  // Game state
  const [phase, setPhase] = useState<GamePhase>("menu");
  const [genre, setGenre] = useState<Genre>("wildcard");
  const [challengeMode, setChallengeMode] = useState(false);
  const [story, setStory] = useState<StoryEntry[]>([]);
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [shakeId, setShakeId] = useState<number | null>(null);
  const [narratorVisible, setNarratorVisible] = useState<string | null>(null);

  // Challenge turn timer state
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Global game timer (3 minutes)
  const [gameTimeLeft, setGameTimeLeft] = useState(180);
  const gameTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Gallery state
  const [savedStories, setSavedStories] = useState<SavedStory[]>([]);
  const [viewingStory, setViewingStory] = useState<SavedStory | null>(null);
  const [showExport, setShowExport] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  // Voice state
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Refs
  const storyEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Derived
  const turnNumber = Math.floor(story.filter((s) => s.author !== "narrator").length / 2) + 1;
  const chaos = getChaosLevel(turnNumber);
  const isUserTurn = story.filter((s) => s.author !== "narrator").length % 2 === 0;

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      storyEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  // Narrator voice using Web Speech API
  const speakNarrator = useCallback(
    (text: string) => {
      if (!voiceEnabled || typeof window === "undefined" || !window.speechSynthesis) return;
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 0.8;

      // Try to pick a dramatic/deep voice
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) =>
          v.name.includes("Daniel") ||
          v.name.includes("Samantha") ||
          v.name.includes("Karen") ||
          v.name.includes("Moira") ||
          v.name.includes("Tessa") ||
          v.name.includes("Google UK English Male")
      );
      if (preferred) utterance.voice = preferred;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled]
  );

  useEffect(() => {
    scrollToBottom();
  }, [story, scrollToBottom]);

  useEffect(() => {
    if (!isGenerating && inputRef.current && phase === "playing") {
      inputRef.current.focus();
    }
  }, [isGenerating, phase]);

  // Load gallery
  useEffect(() => {
    setSavedStories(getSavedStories());
  }, []);

  // Challenge mode turn timer (30s)
  const startTimer = useCallback(() => {
    if (!challengeMode) return;
    setTimeLeft(30);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [challengeMode]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Global game timer (3 minutes)
  const startGameTimer = useCallback(() => {
    setGameTimeLeft(180);
    if (gameTimerRef.current) clearInterval(gameTimerRef.current);
    gameTimerRef.current = setInterval(() => {
      setGameTimeLeft((prev) => {
        if (prev <= 1) {
          if (gameTimerRef.current) clearInterval(gameTimerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const stopGameTimer = useCallback(() => {
    if (gameTimerRef.current) {
      clearInterval(gameTimerRef.current);
      gameTimerRef.current = null;
    }
  }, []);

  // Handle game over — 3 min global timer
  useEffect(() => {
    if (gameTimeLeft === 0 && phase === "playing") {
      stopTimer();
      stopGameTimer();
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      speakNarrator("And that's a wrap! The story has reached its chaotic conclusion.");
      setIsGenerating(false);
      setPhase("gameover");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameTimeLeft]);

  // Handle challenge turn timeout — auto-twist
  useEffect(() => {
    if (timeLeft === 0 && challengeMode && phase === "playing" && !isGenerating && isUserTurn) {
      handleTimeout();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const handleTimeout = () => {
    stopTimer();
    setIsGenerating(true);

    const timeoutText = "Time's up! You hesitated too long...";
    const timeoutEntry: StoryEntry = {
      author: "narrator",
      text: `⏰ ${timeoutText}`,
      turnNumber,
    };

    speakNarrator(timeoutText);
    const newStory = [...story, timeoutEntry];
    setStory(newStory);

    setTimeout(() => {
      const twist = generateTimeoutTwist(genre);
      const machineEntry: StoryEntry = {
        author: "machine",
        text: twist,
        turnNumber,
      };
      setStory((prev) => {
        const updated = [...prev, machineEntry];
        maybeAddNarrator(updated, turnNumber);
        return updated;
      });
      setShakeId(turnNumber);
      setTimeout(() => setShakeId(null), 600);
      setIsGenerating(false);
      startTimer();
    }, 1500);
  };

  const maybeAddNarrator = (currentStory: StoryEntry[], turn: number) => {
    const comment = generateNarratorComment(turn, genre);
    if (comment) {
      setNarratorVisible(comment);
      speakNarrator(comment);
      setTimeout(() => {
        setStory((prev) => [
          ...prev,
          { author: "narrator", text: comment, turnNumber: turn },
        ]);
        setNarratorVisible(null);
      }, 800);
    }
  };

  const handleSubmit = () => {
    if (!input.trim() || isGenerating) return;
    stopTimer();

    const userEntry: StoryEntry = {
      author: "user",
      text: input.trim(),
      turnNumber,
    };

    const newStory = [...story, userEntry];
    setStory(newStory);
    setInput("");
    setIsGenerating(true);

    const delay = 1000 + Math.random() * 2000;
    setTimeout(() => {
      const twist = generatePlotTwist(turnNumber, genre);
      const machineEntry: StoryEntry = {
        author: "machine",
        text: twist,
        turnNumber,
      };
      setStory((prev) => {
        const updated = [...prev, machineEntry];
        maybeAddNarrator(updated, turnNumber);
        return updated;
      });
      setShakeId(turnNumber);
      setTimeout(() => setShakeId(null), 600);
      setIsGenerating(false);
      startTimer();
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const startGame = () => {
    setStory([]);
    setInput("");
    setIsGenerating(false);
    setShakeId(null);
    setNarratorVisible(null);
    setShowExport(false);
    setPhase("playing");
    startGameTimer();
    if (challengeMode) {
      startTimer();
    }
  };

  const resetToMenu = () => {
    stopTimer();
    stopGameTimer();
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setPhase("menu");
    setStory([]);
    setInput("");
    setIsGenerating(false);
    setShowExport(false);
  };

  const handleSaveStory = () => {
    if (story.length < 2) return;
    const firstUserEntry = story.find((s) => s.author === "user");
    const title =
      firstUserEntry?.text.slice(0, 50) + (firstUserEntry && firstUserEntry.text.length > 50 ? "..." : "") ||
      "Untitled Story";

    saveStory({
      title,
      genre,
      entries: story.map((s) => ({ author: s.author, text: s.text })),
      chaosLevel: chaos.level,
      chaosLabel: chaos.label,
      turns: turnNumber,
    });
    setSavedStories(getSavedStories());
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleCopyStory = () => {
    const target = viewingStory || {
      title:
        story.find((s) => s.author === "user")?.text.slice(0, 50) || "Untitled",
      genre,
      entries: story.map((s) => ({ author: s.author, text: s.text })),
      chaosLevel: chaos.level,
      chaosLabel: chaos.label,
      turns: turnNumber,
      id: "",
      savedAt: Date.now(),
    };
    navigator.clipboard.writeText(storyToText(target as SavedStory));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeleteStory = (id: string) => {
    deleteStory(id);
    setSavedStories(getSavedStories());
    if (viewingStory?.id === id) setViewingStory(null);
  };

  const chaosBarColors = [
    "bg-green-400",
    "bg-yellow-400",
    "bg-orange-400",
    "bg-red-500",
    "bg-fuchsia-500",
    "bg-violet-600",
  ];

  const genreColors: Record<Genre, string> = {
    wildcard: "from-purple-400 via-pink-400 to-orange-400",
    horror: "from-red-500 via-rose-900 to-slate-900",
    romance: "from-pink-400 via-rose-400 to-red-400",
    scifi: "from-cyan-400 via-blue-500 to-violet-500",
    fantasy: "from-amber-400 via-purple-500 to-indigo-500",
  };

  const genreBg: Record<Genre, string> = {
    wildcard: "from-slate-950 via-purple-950 to-slate-950",
    horror: "from-slate-950 via-red-950 to-slate-950",
    romance: "from-slate-950 via-pink-950 to-slate-950",
    scifi: "from-slate-950 via-blue-950 to-slate-950",
    fantasy: "from-slate-950 via-indigo-950 to-slate-950",
  };

  // ─── MENU ────────────────────────────────────────
  if (phase === "menu") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden">
        <FloatingParticles />
        <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center">
          <div className="text-8xl mb-6 animate-bounce-slow">🌀</div>
          <div className="inline-block px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-medium mb-4 tracking-wider uppercase">
            Mini Game
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent text-center">
            Plot Twist Machine
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto text-center mb-10">
            Start a story, get plot-twisted, continue, get twisted again.
            <br />
            <span className="text-purple-400 font-medium">
              Whatever comes out will be unhinged.
            </span>
          </p>

          {/* Genre Picker */}
          <div className="w-full max-w-lg mb-8">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">
              Choose Your Genre
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {GENRES.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGenre(g.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    genre === g.id
                      ? "bg-white/10 border-purple-500 ring-2 ring-purple-500/50 scale-105"
                      : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                  } ${g.id === "wildcard" ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <div className="text-2xl mb-1">{g.emoji}</div>
                  <div className="text-sm font-semibold text-white">
                    {g.label}
                  </div>
                  <div className="text-xs text-slate-400">{g.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Challenge Mode Toggle */}
          <div className="w-full max-w-lg mb-8">
            <button
              onClick={() => setChallengeMode(!challengeMode)}
              className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                challengeMode
                  ? "bg-orange-500/10 border-orange-500/50 ring-2 ring-orange-500/30"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">⏱️</span>
                <div className="text-left">
                  <div className="text-sm font-semibold text-white">
                    Challenge Mode
                  </div>
                  <div className="text-xs text-slate-400">
                    30 seconds per turn. Hesitate and the machine twists without
                    you.
                  </div>
                </div>
              </div>
              <div
                className={`w-12 h-7 rounded-full transition-all flex items-center ${
                  challengeMode ? "bg-orange-500 justify-end" : "bg-slate-700 justify-start"
                }`}
              >
                <div className="w-5 h-5 bg-white rounded-full m-1 shadow-md" />
              </div>
            </button>
          </div>

          {/* Start + Gallery Buttons */}
          <div className="flex gap-3">
            <button
              onClick={startGame}
              className="h-14 px-10 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-bold text-lg transition-all active:scale-95 cursor-pointer shadow-lg shadow-purple-500/25"
            >
              Start Story
            </button>
            <button
              onClick={() => {
                setSavedStories(getSavedStories());
                setPhase("gallery");
              }}
              className="h-14 px-6 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl font-semibold transition-all cursor-pointer"
            >
              📚 Gallery
              {savedStories.length > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-purple-500/30 text-purple-300 text-xs rounded-full">
                  {savedStories.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── GALLERY ─────────────────────────────────────
  if (phase === "gallery") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <button
            onClick={() => {
              setViewingStory(null);
              setPhase("menu");
            }}
            className="text-slate-400 hover:text-white mb-6 flex items-center gap-2 transition-colors cursor-pointer"
          >
            ← Back to Menu
          </button>

          <h1 className="text-3xl font-black mb-6">📚 Story Gallery</h1>

          {viewingStory ? (
            <div>
              <button
                onClick={() => setViewingStory(null)}
                className="text-slate-400 hover:text-white mb-4 text-sm cursor-pointer"
              >
                ← All Stories
              </button>
              <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold">{viewingStory.title}</h2>
                    <div className="flex items-center gap-2 mt-1 text-sm text-slate-400">
                      <span>
                        {GENRES.find((g) => g.id === viewingStory.genre)?.emoji}{" "}
                        {GENRES.find((g) => g.id === viewingStory.genre)?.label}
                      </span>
                      <span>·</span>
                      <span>
                        {viewingStory.turns} turns
                      </span>
                      <span>·</span>
                      <span>{viewingStory.chaosLabel}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyStory}
                    className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-sm font-medium transition-all cursor-pointer"
                  >
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="space-y-3">
                  {viewingStory.entries.map((entry, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl ${
                        entry.author === "narrator"
                          ? "bg-amber-500/10 border border-amber-500/20 mx-4 text-center italic"
                          : entry.author === "user"
                          ? "bg-blue-500/10 border border-blue-500/20 mr-8"
                          : "bg-purple-500/10 border border-purple-500/20 ml-8"
                      }`}
                    >
                      <div
                        className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                          entry.author === "narrator"
                            ? "text-amber-400"
                            : entry.author === "user"
                            ? "text-blue-400"
                            : "text-purple-400"
                        }`}
                      >
                        {entry.author === "narrator"
                          ? "Narrator"
                          : entry.author === "user"
                          ? "You"
                          : "Plot Twist Machine"}
                      </div>
                      <p className="text-slate-200 text-sm">{entry.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : savedStories.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-slate-400 text-lg">No stories saved yet.</p>
              <p className="text-slate-500 text-sm mt-1">
                Play a game and save your masterpiece!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {savedStories.map((s) => (
                <div
                  key={s.id}
                  className="bg-white/5 rounded-xl border border-white/10 p-4 hover:bg-white/10 transition-all flex items-center justify-between"
                >
                  <button
                    onClick={() => setViewingStory(s)}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <div className="font-semibold text-white">{s.title}</div>
                    <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                      <span>
                        {GENRES.find((g) => g.id === s.genre)?.emoji}{" "}
                        {GENRES.find((g) => g.id === s.genre)?.label}
                      </span>
                      <span>·</span>
                      <span>{s.turns} turns</span>
                      <span>·</span>
                      <span>{s.chaosLabel}</span>
                      <span>·</span>
                      <span>{new Date(s.savedAt).toLocaleDateString()}</span>
                    </div>
                  </button>
                  <button
                    onClick={() => handleDeleteStory(s.id)}
                    className="text-slate-500 hover:text-red-400 transition-colors ml-4 cursor-pointer text-sm"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── GAME OVER ──────────────────────────────────
  if (phase === "gameover") {
    return (
      <div
        className={`min-h-screen bg-gradient-to-br ${genreBg[genre]} text-white overflow-hidden`}
      >
        <FloatingParticles />
        <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 min-h-screen flex flex-col">
          {/* Game Over Header */}
          <div className="text-center py-8">
            <div className="text-7xl mb-4">📖</div>
            <h1
              className={`text-3xl md:text-5xl font-black mb-2 bg-gradient-to-r ${genreColors[genre]} bg-clip-text text-transparent`}
            >
              Story Complete!
            </h1>
            <p className="text-slate-400 text-lg mb-1">
              {chaos.emoji} Final chaos level: <span className="font-bold text-white">{chaos.label}</span>
            </p>
            <p className="text-slate-500 text-sm">
              {turnNumber} turns · {story.filter((s) => s.author !== "narrator").length} entries · {GENRES.find((g) => g.id === genre)?.label}
            </p>
          </div>

          {/* Full Story */}
          <div className="flex-1 space-y-3 mb-6">
            {story.map((entry, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl ${
                  entry.author === "narrator"
                    ? "bg-amber-500/10 border border-amber-500/20 mx-6 text-center"
                    : entry.author === "user"
                    ? "bg-blue-500/10 border border-blue-500/20 ml-0 mr-8"
                    : "bg-purple-500/10 border border-purple-500/20 ml-8 mr-0"
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      entry.author === "narrator"
                        ? "text-amber-400"
                        : entry.author === "user"
                        ? "text-blue-400"
                        : "text-purple-400"
                    }`}
                  >
                    {entry.author === "narrator"
                      ? "🎭 Narrator"
                      : entry.author === "user"
                      ? "You"
                      : "Plot Twist Machine"}
                  </span>
                  {entry.author === "machine" && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium">
                      TWIST!
                    </span>
                  )}
                </div>
                <p
                  className={`leading-relaxed ${
                    entry.author === "narrator"
                      ? "text-amber-200/80 italic text-sm"
                      : "text-slate-200"
                  }`}
                >
                  {entry.text}
                </p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="sticky bottom-0 pb-4 pt-2 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent">
            <div className="flex gap-3">
              <button
                onClick={handleCopyStory}
                className="flex-1 h-12 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-xl font-medium transition-all cursor-pointer"
              >
                {copied ? "✅ Copied!" : "📋 Copy Story"}
              </button>
              <button
                onClick={() => {
                  handleSaveStory();
                }}
                className="flex-1 h-12 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-xl font-medium transition-all cursor-pointer"
              >
                {savedToast ? "✅ Saved!" : "💾 Save to Gallery"}
              </button>
            </div>
            <div className="flex gap-3 mt-3">
              <button
                onClick={startGame}
                className="flex-1 h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-semibold transition-all active:scale-95 cursor-pointer"
              >
                🔄 Play Again
              </button>
              <button
                onClick={resetToMenu}
                className="flex-1 h-12 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl font-medium transition-all cursor-pointer"
              >
                ← Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── PLAYING ─────────────────────────────────────
  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${genreBg[genre]} text-white overflow-hidden`}
    >
      <FloatingParticles />
      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 min-h-screen flex flex-col">
        {/* Header */}
        <header className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">
              {GENRES.find((g) => g.id === genre)?.emoji}
            </span>
            <h1
              className={`text-2xl md:text-3xl font-black bg-gradient-to-r ${genreColors[genre]} bg-clip-text text-transparent`}
            >
              Plot Twist Machine
            </h1>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
            <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
              {GENRES.find((g) => g.id === genre)?.label}
            </span>
            {challengeMode && (
              <span className="px-2 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400">
                ⏱️ Challenge
              </span>
            )}
            <button
              onClick={() => {
                setVoiceEnabled(!voiceEnabled);
                if (voiceEnabled && typeof window !== "undefined" && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                }
              }}
              className={`px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                voiceEnabled
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                  : "bg-white/5 border-white/10 text-slate-500"
              }`}
              title={voiceEnabled ? "Mute narrator" : "Unmute narrator"}
            >
              {voiceEnabled ? (isSpeaking ? "🔊" : "🔈") : "🔇"} Voice
            </button>
          </div>
        </header>

        {/* Chaos Meter */}
        <div className="mb-4 p-3 rounded-2xl bg-white/5 backdrop-blur border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">
              Chaos Meter
            </span>
            <span className="text-sm font-bold">
              {chaos.emoji} {chaos.label}
            </span>
          </div>
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden flex gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`h-full flex-1 rounded-full transition-all duration-700 ${
                  i < chaos.level ? chaosBarColors[i] : "bg-slate-700/50"
                } ${i < chaos.level ? "scale-y-100" : "scale-y-75"}`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 mt-1.5">
            <span>
              Turn {turnNumber} · {story.filter((s) => s.author !== "narrator").length} entries
            </span>
            <div className="flex items-center gap-3">
              {/* Challenge turn timer */}
              {challengeMode && !isGenerating && isUserTurn && (
                <span
                  className={`font-mono font-bold ${
                    timeLeft <= 10
                      ? timeLeft <= 5
                        ? "text-red-400 animate-pulse"
                        : "text-orange-400"
                      : "text-slate-400"
                  }`}
                >
                  Turn: {timeLeft}s
                </span>
              )}
              {/* Global game timer */}
              <span
                className={`font-mono font-bold ${
                  gameTimeLeft <= 30
                    ? gameTimeLeft <= 10
                      ? "text-red-400 animate-pulse"
                      : "text-orange-400"
                    : "text-slate-300"
                }`}
              >
                ⏱️ {Math.floor(gameTimeLeft / 60)}:{String(gameTimeLeft % 60).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Story Area */}
        <div className="flex-1 mb-6">
          {story.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-6xl mb-4">✍️</div>
              <h2 className="text-xl font-bold mb-2 text-slate-200">
                Start your {GENRES.find((g) => g.id === genre)?.label.toLowerCase()} story
              </h2>
              <p className="text-slate-400 text-sm">
                Write 1-2 sentences to begin. The machine will twist it.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {story.map((entry, idx) => (
                <div
                  key={idx}
                  className={`
                    p-4 rounded-2xl transition-all duration-500
                    ${
                      entry.author === "narrator"
                        ? "bg-amber-500/10 border border-amber-500/20 mx-6 text-center"
                        : entry.author === "user"
                        ? "bg-blue-500/10 border border-blue-500/20 ml-0 mr-8"
                        : `bg-purple-500/10 border border-purple-500/20 ml-8 mr-0 ${
                            shakeId === entry.turnNumber ? "animate-shake" : ""
                          }`
                    }
                  `}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        entry.author === "narrator"
                          ? "text-amber-400"
                          : entry.author === "user"
                          ? "text-blue-400"
                          : "text-purple-400"
                      }`}
                    >
                      {entry.author === "narrator"
                        ? "🎭 Narrator"
                        : entry.author === "user"
                        ? "You"
                        : "Plot Twist Machine"}
                    </span>
                    {entry.author === "machine" && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium">
                        TWIST!
                      </span>
                    )}
                  </div>
                  <p
                    className={`leading-relaxed ${
                      entry.author === "narrator"
                        ? "text-amber-200/80 italic text-sm"
                        : "text-slate-200"
                    }`}
                  >
                    {entry.text}
                  </p>
                </div>
              ))}

              {/* Narrator incoming */}
              {narratorVisible && (
                <div className="mx-6 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center animate-fade-in">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    🎭 Narrator
                  </span>
                  <p className="text-amber-200/80 italic text-sm mt-1">
                    {narratorVisible}
                  </p>
                </div>
              )}

              {/* Generating animation */}
              {isGenerating && (
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 ml-8 mr-0 animate-pulse">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
                      Plot Twist Machine
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-purple-300">
                    <span className="inline-block animate-spin text-lg">
                      🌀
                    </span>
                    <span className="text-sm italic">
                      Cooking up something unhinged...
                    </span>
                  </div>
                </div>
              )}
              <div ref={storyEndRef} />
            </div>
          )}
        </div>

        {/* Export Bar */}
        {showExport && story.length >= 2 && (
          <div className="mb-3 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 animate-fade-in">
            <button
              onClick={handleCopyStory}
              className="flex-1 h-10 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg text-sm font-medium transition-all cursor-pointer"
            >
              {copied ? "✅ Copied to clipboard!" : "📋 Copy Story"}
            </button>
            <button
              onClick={handleSaveStory}
              className="flex-1 h-10 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg text-sm font-medium transition-all cursor-pointer"
            >
              {savedToast ? "✅ Saved!" : "💾 Save to Gallery"}
            </button>
          </div>
        )}

        {/* Input Area */}
        <div className="sticky bottom-0 pb-4 pt-2 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent">
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  story.length === 0
                    ? `Start your ${
                        GENRES.find((g) => g.id === genre)?.label.toLowerCase()
                      } story... (1-2 sentences)`
                    : "Continue the story..."
                }
                disabled={isGenerating}
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 resize-none disabled:opacity-50 transition-all"
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={!input.trim() || isGenerating}
              className="h-12 px-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 rounded-xl font-semibold transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              {story.length === 0 ? "Begin!" : "Continue"}
            </button>
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-slate-600">
              Enter to submit · Shift+Enter for new line
            </p>
            <div className="flex items-center gap-3">
              {story.length >= 2 && (
                <button
                  onClick={() => setShowExport(!showExport)}
                  className="text-xs text-slate-500 hover:text-purple-400 transition-colors cursor-pointer"
                >
                  {showExport ? "Hide Export" : "📤 Export"}
                </button>
              )}
              <button
                onClick={resetToMenu}
                className="text-xs text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
              >
                ← Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatingParticles() {
  const [particles, setParticles] = useState<
    { w: number; h: number; x: number; y: number; hue: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 15 }).map(() => ({
        w: Math.random() * 80 + 20,
        h: Math.random() * 80 + 20,
        x: Math.random() * 100,
        y: Math.random() * 100,
        hue: Math.random() * 360,
        delay: Math.random() * 10,
        duration: 10 + Math.random() * 20,
      }))
    );
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-10 animate-float"
          style={{
            width: `${p.w}px`,
            height: `${p.h}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `hsl(${p.hue}, 70%, 60%)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
