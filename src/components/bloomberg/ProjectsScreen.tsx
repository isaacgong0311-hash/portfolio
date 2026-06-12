"use client";

import { useState } from "react";

const PROJECTS = [
  {
    id: 1,
    name: "STRIKELAB",
    lang: "TypeScript",
    status: "LIVE",
    built: "2026",
    tags: "Next.js · Pyodide · CodeMirror · Recharts · Clerk · Stripe",
    github: "https://github.com/isaacgong0311-hash/strikelab",
    live: "https://strikelabco.vercel.app",
    desc: "Browser-based options pricing education for high schoolers. Ten structured lessons from calls/puts to binomial trees. Pyodide-powered in-browser Python playground where students implement the Greeks themselves. Newton-Raphson IV solver. Runs entirely via WebAssembly — no server.",
    highlight: "★ FEATURED",
  },
  {
    id: 2,
    name: "FINPATH",
    lang: "TypeScript",
    status: "LIVE",
    built: "STEMinate 2026",
    tags: "Next.js · Groq · LLaMA 3.3 70B · TypeScript",
    github: "https://github.com/isaacgong0311-hash/finpath",
    live: "https://finpath-cyan.vercel.app",
    desc: "AI financial coaching for underserved communities. Deterministic TypeScript engine computes debt amortization (avalanche vs snowball), health scoring, emergency fund timeline. Groq LLaMA 3.3 70B explains the numbers in plain English. Built in 72 hours.",
    highlight: "STEMINATE HACKS",
  },
  {
    id: 3,
    name: "STEMSAGE",
    lang: "TypeScript",
    status: "DEPLOYED",
    built: "DSH Hacks V1",
    tags: "Next.js · Groq · KaTeX · TypeScript",
    github: "https://github.com/isaacgong0311-hash/stemsage",
    live: null,
    desc: "AI Socratic STEM tutor that teaches through questions, not answers. Streaming Groq responses with KaTeX math rendering. The AI is system-prompted to never reveal direct answers in guided mode — only leading questions and hints.",
    highlight: "DSH HACKS V1",
  },
  {
    id: 4,
    name: "WESTWOOD AI CLUB",
    lang: "TypeScript",
    status: "DEPLOYED",
    built: "2026",
    tags: "Next.js 16 · Framer Motion · Tailwind CSS v4",
    github: "https://github.com/isaacgong0311-hash/westwoodai-website",
    live: null,
    desc: "Official site for the Westwood HS AI Club (84 members). JSON-driven architecture: meeting archive, member leaderboard, project gallery, competition tracker. Officers edit content via JSON files — no code needed. 4 years running.",
    highlight: "84 MEMBERS",
  },
  {
    id: 5,
    name: "RESUME SCREENER",
    lang: "Python",
    status: "DEPLOYED",
    built: "2026",
    tags: "Python · FastAPI · scikit-learn · TF-IDF",
    github: "https://github.com/isaacgong0311-hash/resume-screener",
    live: null,
    desc: "NLP resume-to-job-description scoring engine. TF-IDF feature extraction with cosine similarity ranking. FastAPI inference endpoint with configurable scoring rubric. Part of a broader ML pipeline series.",
    highlight: null,
  },
  {
    id: 6,
    name: "SENTIMENT ANALYSIS API",
    lang: "Python",
    status: "DEPLOYED",
    built: "2026",
    tags: "Python · DistilBERT · FastAPI · HuggingFace",
    github: "https://github.com/isaacgong0311-hash/sentiment-analysis-api",
    live: null,
    desc: "DistilBERT-powered multi-class sentiment classifier with FastAPI inference server. Fine-tuned HuggingFace transformer for production-grade text classification at low latency.",
    highlight: null,
  },
  {
    id: 7,
    name: "GENLINK APP",
    lang: "TypeScript",
    status: "DEPLOYED",
    built: "2026",
    tags: "TypeScript · Next.js · AI",
    github: "https://github.com/isaacgong0311-hash/GenLink-App",
    live: null,
    desc: "AI-powered digital literacy assistant for elderly users. Provides plain-language step-by-step guidance for common tech tasks. Conversational AI adapts to the user's pace and literacy level.",
    highlight: null,
  },
];

export default function ProjectsScreen() {
  const [selected, setSelected] = useState<number | null>(1);
  const proj = PROJECTS.find((p) => p.id === selected);

  return (
    <div className="h-full flex flex-col p-2 gap-2 text-[11px]">
      {/* Table */}
      <div className="bb-panel">
        <div className="bb-header">PROJECT SCREENER — 7 RESULTS &lt;SORT: STATUS&gt;</div>
        <table className="w-full text-[10px]">
          <thead>
            <tr className="border-b border-[#3a2200]">
              {["#", "PROJECT NAME", "LANGUAGE", "STATUS", "BUILT", "HIGHLIGHT", "LINKS"].map((h) => (
                <th key={h} className="text-left px-3 py-1.5 text-[#ff8c00]/50 font-normal tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROJECTS.map((p) => (
              <tr
                key={p.id}
                onClick={() => setSelected(p.id === selected ? null : p.id)}
                className={`border-b border-[#1a0f04] transition-colors cursor-pointer ${
                  selected === p.id
                    ? "bg-[#ff8c00]/10 border-[#ff8c00]/20"
                    : "hover:bg-[#0e0804]"
                }`}
              >
                <td className="px-3 py-1.5 text-[#ff8c00]/40">{p.id}</td>
                <td className="px-3 py-1.5 text-[#ffeedd] font-semibold">{p.name}</td>
                <td className="px-3 py-1.5 text-[#ff8c00]/70">{p.lang.toUpperCase()}</td>
                <td className="px-3 py-1.5">
                  <span style={{ color: p.status === "LIVE" ? "#00cc44" : "#ff8c00" }}>
                    {p.status === "LIVE" ? "● LIVE" : "○ DEPLOYED"}
                  </span>
                </td>
                <td className="px-3 py-1.5 text-[#ff8c00]/60">{p.built}</td>
                <td className="px-3 py-1.5 text-[#88ccff]/80">{p.highlight ?? "—"}</td>
                <td className="px-3 py-1.5">
                  <div className="flex gap-3">
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                       className="text-[#88ccff] hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
                      GH
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer"
                         className="text-[#00cc44] hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
                        ↗
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {proj && (
        <div className="bb-panel">
          <div className="bb-header">
            {proj.name} — DETAILED VIEW &nbsp;|&nbsp; {proj.lang.toUpperCase()} &nbsp;|&nbsp;
            <span style={{ color: proj.status === "LIVE" ? "#00cc44" : "#ff8c00" }}>{proj.status}</span>
          </div>
          <div className="p-3 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <p className="text-[#ffeedd]/80 leading-relaxed">{proj.desc}</p>
            </div>
            <div className="space-y-2 text-[10px]">
              <div>
                <div className="text-[#ff8c00]/50 mb-1">TECH STACK</div>
                <div className="text-[#ffeedd]/70">{proj.tags}</div>
              </div>
              <div className="flex gap-4 pt-2">
                <a href={proj.github} target="_blank" rel="noopener noreferrer"
                   className="text-[#88ccff] hover:text-white transition-colors">→ GITHUB SOURCE</a>
                {proj.live && (
                  <a href={proj.live} target="_blank" rel="noopener noreferrer"
                     className="text-[#00cc44] hover:text-white transition-colors">→ LIVE SITE ↗</a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-[#ff8c00]/30 text-[10px] px-1">
        CLICK ROW TO EXPAND DETAILS &nbsp;|&nbsp; GITHUB.COM/ISAACGONG0311-HASH
      </div>
    </div>
  );
}
