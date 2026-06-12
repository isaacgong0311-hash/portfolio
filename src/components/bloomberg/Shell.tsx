"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import Cursor from "@/components/Cursor";

const Overview          = lazy(() => import("./Overview"));
const ProjectsScreen    = lazy(() => import("./ProjectsScreen"));
const SkillsScreen      = lazy(() => import("./SkillsScreen"));
const CalculatorScreen  = lazy(() => import("./CalculatorScreen"));
const ContactScreen     = lazy(() => import("./ContactScreen"));

type Screen = "overview" | "projects" | "skills" | "calculator" | "contact";

const FKEYS: { key: string; label: string; screen: Screen; hint: string }[] = [
  { key: "F1", label: "PROFILE",   screen: "overview",    hint: "Developer overview" },
  { key: "F2", label: "PROJECTS",  screen: "projects",    hint: "Project screener" },
  { key: "F3", label: "SKILLS",    screen: "skills",      hint: "Tech stack & math" },
  { key: "F4", label: "BSM CALC",  screen: "calculator",  hint: "Live options pricing" },
  { key: "F5", label: "CONTACT",   screen: "contact",     hint: "Get in touch" },
];

const TICKER = [
  "STRIKELAB  ▲ LIVE  →  STRIKELABCO.VERCEL.APP",
  "AIME QUALIFIER 2026  ●  AMC 10",
  "FINPATH  ●  STEMINATE HACKS 2026  ●  BUILT IN 72H",
  "STEMSAGE  ●  DSH HACKS V1",
  "WESTWOOD AI CLUB  ●  84 MEMBERS  ●  4 YEARS",
  "OPEN TO QUANT RESEARCH &amp; INTERNSHIPS",
  "LANGUAGES  ▸  PYTHON  ▸  TYPESCRIPT  ▸  C++  ▸  R  ▸  SQL",
  "DERIVATIVES PRICING  ●  STOCHASTIC CALCULUS  ●  NLP  ●  ML",
  "GITHUB.COM/ISAACGONG0311-HASH",
];

const SCREEN_MAP: Record<Screen, React.ComponentType> = {
  overview:   Overview,
  projects:   ProjectsScreen,
  skills:     SkillsScreen,
  calculator: CalculatorScreen,
  contact:    ContactScreen,
};

function Loading() {
  return (
    <div className="flex items-center justify-center h-full text-[#ff8c00]/50 text-sm font-mono">
      LOADING<span className="blink">_</span>
    </div>
  );
}

export default function Shell() {
  const [screen, setScreen] = useState<Screen>("overview");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [prev, setPrev] = useState<Screen | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
      setDate(
        now.toLocaleDateString("en-US", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).toUpperCase()
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const map: Record<string, Screen> = {
        F1: "overview", F2: "projects", F3: "skills", F4: "calculator", F5: "contact",
      };
      if (map[e.key]) { e.preventDefault(); navigate(map[e.key]); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const navigate = (s: Screen) => { if (s !== screen) { setPrev(screen); setScreen(s); } };

  const ActiveScreen = SCREEN_MAP[screen];
  const tickerText = TICKER.join("     ◆     ");

  return (
    <>
      <Cursor />
      {/* CRT scanline overlay */}
      <div className="scanline" />

      <div className="h-screen flex flex-col overflow-hidden">
        {/* ── HEADER ─────────────────────────────────────────────── */}
        <div className="flex items-stretch shrink-0 bg-[#ff8c00] text-black text-[11px] font-bold select-none">
          <div className="px-4 flex items-center border-r border-black/20 tracking-widest text-sm">
            BLOOMBERG
          </div>
          <div className="px-3 flex items-center border-r border-black/20 text-[10px] font-normal opacity-70 tracking-wider">
            PROFESSIONAL SERVICE
          </div>
          <div className="flex-1 flex items-center px-3 gap-4">
            <span className="font-bold">ISAAC GONG</span>
            <span className="opacity-60 font-normal">QUANT DEVELOPER</span>
          </div>
          <div className="flex items-center px-3 gap-3 text-[10px] border-l border-black/20">
            <span className="opacity-70 font-normal">{date}</span>
            <span className="tabular-nums font-bold tracking-wider">{time || "00:00:00"}</span>
            <span className="opacity-50 font-normal">|</span>
            <span className="opacity-60 font-normal">LOG OUT</span>
          </div>
        </div>

        {/* ── FUNCTION KEY BAR ───────────────────────────────────── */}
        <div className="flex items-stretch shrink-0 border-b border-[#2a1800] bg-[#080502]">
          {FKEYS.map((f) => (
            <button
              key={f.screen}
              onClick={() => navigate(f.screen)}
              title={f.hint}
              className={`flex items-center gap-1.5 px-4 py-2 text-[11px] border-r border-[#2a1800] transition-colors ${
                screen === f.screen
                  ? "bg-[#ff8c00] text-black font-bold"
                  : "text-[#ff8c00] hover:bg-[#150c02]"
              }`}
            >
              <span className={`text-[9px] ${screen === f.screen ? "opacity-60" : "opacity-40"}`}>
                {f.key}
              </span>
              {f.label}
            </button>
          ))}
          <div className="flex-1" />
          <div className="flex items-center px-4 gap-2 text-[10px] text-[#ff8c00]/40">
            <span>PRESS F1–F5 TO NAVIGATE</span>
            <span className="text-[#ff8c00]/60 font-bold">[GO]→</span>
          </div>
        </div>

        {/* ── SCREEN LABEL ───────────────────────────────────────── */}
        <div className="flex items-center px-3 py-1 border-b border-[#1a0f04] bg-[#060402] shrink-0">
          <span className="text-[#ff8c00] text-[10px] font-bold tracking-widest">
            {FKEYS.find((f) => f.screen === screen)?.label ?? "—"}
          </span>
          <span className="text-[#ff8c00]/30 text-[9px] ml-2">
            &lt;{FKEYS.find((f) => f.screen === screen)?.hint}&gt;
          </span>
          {prev && (
            <span className="ml-auto text-[#ff8c00]/30 text-[9px]">
              PREV: {FKEYS.find((f) => f.screen === prev)?.label}
            </span>
          )}
        </div>

        {/* ── MAIN CONTENT ───────────────────────────────────────── */}
        <div className="flex-1 overflow-auto">
          <Suspense fallback={<Loading />}>
            <ActiveScreen />
          </Suspense>
        </div>

        {/* ── TICKER TAPE ────────────────────────────────────────── */}
        <div className="shrink-0 border-t border-[#2a1800] bg-[#080502] py-1 overflow-hidden">
          <div className="ticker-track text-[10px] text-[#ff8c00]/70 font-mono">
            <span>{tickerText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <span>{tickerText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
          </div>
        </div>
      </div>
    </>
  );
}
