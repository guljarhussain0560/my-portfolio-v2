"use client";
import { createContext, useContext, useState, useEffect } from "react";

// ──────────────────────────────────────────────────────────────────
// 10 stunning themes – each with a unique vibe
// ──────────────────────────────────────────────────────────────────
export const themes = {
  cyberpunk: {
    name: "Cyberpunk",
    emoji: "🌆",
    colors: {
      "--bg-primary": "#0a0a0f",
      "--bg-secondary": "#12121a",
      "--bg-card": "rgba(18, 18, 26, 0.8)",
      "--bg-glass": "rgba(18, 18, 26, 0.6)",
      "--text-primary": "#e0e0ff",
      "--text-secondary": "#9595b5",
      "--accent": "#ff2d75",
      "--accent-secondary": "#00f0ff",
      "--accent-gradient":
        "linear-gradient(135deg, #ff2d75, #00f0ff)",
      "--border": "rgba(255, 45, 117, 0.2)",
      "--shadow": "0 0 30px rgba(255, 45, 117, 0.15)",
      "--glow": "0 0 60px rgba(0, 240, 255, 0.3)",
    },
  },
  midnight: {
    name: "Midnight Ocean",
    emoji: "🌊",
    colors: {
      "--bg-primary": "#0b1121",
      "--bg-secondary": "#111827",
      "--bg-card": "rgba(17, 24, 39, 0.8)",
      "--bg-glass": "rgba(17, 24, 39, 0.6)",
      "--text-primary": "#e2e8f0",
      "--text-secondary": "#94a3b8",
      "--accent": "#3b82f6",
      "--accent-secondary": "#06b6d4",
      "--accent-gradient":
        "linear-gradient(135deg, #3b82f6, #06b6d4)",
      "--border": "rgba(59, 130, 246, 0.2)",
      "--shadow": "0 0 30px rgba(59, 130, 246, 0.15)",
      "--glow": "0 0 60px rgba(6, 182, 212, 0.3)",
    },
  },
  aurora: {
    name: "Aurora Borealis",
    emoji: "🌌",
    colors: {
      "--bg-primary": "#060d1e",
      "--bg-secondary": "#0c1629",
      "--bg-card": "rgba(12, 22, 41, 0.8)",
      "--bg-glass": "rgba(12, 22, 41, 0.6)",
      "--text-primary": "#e0f2fe",
      "--text-secondary": "#7dd3fc",
      "--accent": "#22d3ee",
      "--accent-secondary": "#a78bfa",
      "--accent-gradient":
        "linear-gradient(135deg, #22d3ee, #a78bfa, #f472b6)",
      "--border": "rgba(34, 211, 238, 0.2)",
      "--shadow": "0 0 30px rgba(34, 211, 238, 0.15)",
      "--glow": "0 0 60px rgba(167, 139, 250, 0.3)",
    },
  },
  ember: {
    name: "Ember Flame",
    emoji: "🔥",
    colors: {
      "--bg-primary": "#120a04",
      "--bg-secondary": "#1a0e08",
      "--bg-card": "rgba(26, 14, 8, 0.8)",
      "--bg-glass": "rgba(26, 14, 8, 0.6)",
      "--text-primary": "#fef3c7",
      "--text-secondary": "#d97706",
      "--accent": "#f97316",
      "--accent-secondary": "#ef4444",
      "--accent-gradient":
        "linear-gradient(135deg, #f97316, #ef4444)",
      "--border": "rgba(249, 115, 22, 0.2)",
      "--shadow": "0 0 30px rgba(249, 115, 22, 0.15)",
      "--glow": "0 0 60px rgba(239, 68, 68, 0.3)",
    },
  },
  matrix: {
    name: "Matrix",
    emoji: "💚",
    colors: {
      "--bg-primary": "#020a02",
      "--bg-secondary": "#041204",
      "--bg-card": "rgba(4, 18, 4, 0.8)",
      "--bg-glass": "rgba(4, 18, 4, 0.6)",
      "--text-primary": "#bbf7d0",
      "--text-secondary": "#4ade80",
      "--accent": "#22c55e",
      "--accent-secondary": "#10b981",
      "--accent-gradient":
        "linear-gradient(135deg, #22c55e, #10b981)",
      "--border": "rgba(34, 197, 94, 0.2)",
      "--shadow": "0 0 30px rgba(34, 197, 94, 0.15)",
      "--glow": "0 0 60px rgba(16, 185, 129, 0.3)",
    },
  },
  royal: {
    name: "Royal Purple",
    emoji: "👑",
    colors: {
      "--bg-primary": "#0d0416",
      "--bg-secondary": "#150a22",
      "--bg-card": "rgba(21, 10, 34, 0.8)",
      "--bg-glass": "rgba(21, 10, 34, 0.6)",
      "--text-primary": "#ede9fe",
      "--text-secondary": "#a78bfa",
      "--accent": "#8b5cf6",
      "--accent-secondary": "#ec4899",
      "--accent-gradient":
        "linear-gradient(135deg, #8b5cf6, #ec4899)",
      "--border": "rgba(139, 92, 246, 0.2)",
      "--shadow": "0 0 30px rgba(139, 92, 246, 0.15)",
      "--glow": "0 0 60px rgba(236, 72, 153, 0.3)",
    },
  },
  arctic: {
    name: "Arctic Frost",
    emoji: "❄️",
    colors: {
      "--bg-primary": "#f0f9ff",
      "--bg-secondary": "#e0f2fe",
      "--bg-card": "rgba(255, 255, 255, 0.8)",
      "--bg-glass": "rgba(255, 255, 255, 0.6)",
      "--text-primary": "#0f172a",
      "--text-secondary": "#475569",
      "--accent": "#0ea5e9",
      "--accent-secondary": "#6366f1",
      "--accent-gradient":
        "linear-gradient(135deg, #0ea5e9, #6366f1)",
      "--border": "rgba(14, 165, 233, 0.2)",
      "--shadow": "0 0 30px rgba(14, 165, 233, 0.1)",
      "--glow": "0 0 60px rgba(99, 102, 241, 0.15)",
    },
  },
  sunset: {
    name: "Sunset Glow",
    emoji: "🌅",
    colors: {
      "--bg-primary": "#1a0a1e",
      "--bg-secondary": "#230e28",
      "--bg-card": "rgba(35, 14, 40, 0.8)",
      "--bg-glass": "rgba(35, 14, 40, 0.6)",
      "--text-primary": "#fce7f3",
      "--text-secondary": "#f9a8d4",
      "--accent": "#e11d48",
      "--accent-secondary": "#f59e0b",
      "--accent-gradient":
        "linear-gradient(135deg, #e11d48, #f59e0b)",
      "--border": "rgba(225, 29, 72, 0.2)",
      "--shadow": "0 0 30px rgba(225, 29, 72, 0.15)",
      "--glow": "0 0 60px rgba(245, 158, 11, 0.3)",
    },
  },
  obsidian: {
    name: "Obsidian",
    emoji: "🖤",
    colors: {
      "--bg-primary": "#09090b",
      "--bg-secondary": "#18181b",
      "--bg-card": "rgba(24, 24, 27, 0.8)",
      "--bg-glass": "rgba(24, 24, 27, 0.6)",
      "--text-primary": "#fafafa",
      "--text-secondary": "#a1a1aa",
      "--accent": "#f4f4f5",
      "--accent-secondary": "#71717a",
      "--accent-gradient":
        "linear-gradient(135deg, #f4f4f5, #71717a)",
      "--border": "rgba(244, 244, 245, 0.1)",
      "--shadow": "0 0 30px rgba(244, 244, 245, 0.05)",
      "--glow": "0 0 60px rgba(113, 113, 122, 0.2)",
    },
  },
  sakura: {
    name: "Sakura",
    emoji: "🌸",
    colors: {
      "--bg-primary": "#fdf2f8",
      "--bg-secondary": "#fce7f3",
      "--bg-card": "rgba(255, 255, 255, 0.8)",
      "--bg-glass": "rgba(255, 255, 255, 0.6)",
      "--text-primary": "#1e1b4b",
      "--text-secondary": "#6b21a8",
      "--accent": "#db2777",
      "--accent-secondary": "#9333ea",
      "--accent-gradient":
        "linear-gradient(135deg, #db2777, #9333ea)",
      "--border": "rgba(219, 39, 119, 0.2)",
      "--shadow": "0 0 30px rgba(219, 39, 119, 0.1)",
      "--glow": "0 0 60px rgba(147, 51, 234, 0.15)",
    },
  },
  forest: {
    name: "Forest",
    emoji: "🌿",
    colors: {
      "--bg-primary": "#0a1208",
      "--bg-secondary": "#111f0e",
      "--bg-card": "rgba(17, 31, 14, 0.85)",
      "--bg-glass": "rgba(17, 31, 14, 0.6)",
      "--text-primary": "#d4e7c5",
      "--text-secondary": "#8bba6a",
      "--accent": "#4caf50",
      "--accent-secondary": "#81c784",
      "--accent-gradient":
        "linear-gradient(135deg, #4caf50, #81c784)",
      "--border": "rgba(76, 175, 80, 0.2)",
      "--shadow": "0 0 30px rgba(76, 175, 80, 0.15)",
      "--glow": "0 0 60px rgba(129, 199, 132, 0.25)",
    },
  },
  mountain: {
    name: "Mountain",
    emoji: "🏔️",
    colors: {
      "--bg-primary": "#0e1117",
      "--bg-secondary": "#161b24",
      "--bg-card": "rgba(22, 27, 36, 0.85)",
      "--bg-glass": "rgba(22, 27, 36, 0.6)",
      "--text-primary": "#d6dce6",
      "--text-secondary": "#8899aa",
      "--accent": "#5b8fb9",
      "--accent-secondary": "#b87333",
      "--accent-gradient":
        "linear-gradient(135deg, #5b8fb9, #b87333)",
      "--border": "rgba(91, 143, 185, 0.2)",
      "--shadow": "0 0 30px rgba(91, 143, 185, 0.15)",
      "--glow": "0 0 60px rgba(184, 115, 51, 0.25)",
    },
  },
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState("cyberpunk");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved && themes[saved]) {
      setCurrentTheme(saved);
    }
  }, []);

  useEffect(() => {
    const themeColors = themes[currentTheme].colors;
    const root = document.documentElement;
    Object.entries(themeColors).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    localStorage.setItem("portfolio-theme", currentTheme);
  }, [currentTheme]);

  return (
    <ThemeContext.Provider
      value={{ currentTheme, setCurrentTheme, themes }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
