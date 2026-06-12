"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

const FEATURED = {
  title: "StrikeLab",
  description:
    "Browser-based options pricing education for high schoolers — ten structured lessons from calls/puts to binomial trees, a Pyodide-powered in-browser Python playground where students implement the Greeks themselves, and a real-time Greek visualizer with live sliders.",
  detail:
    "Teaches Black-Scholes by making students build the engine, not just read about it. Implements Newton-Raphson implied volatility, put-call parity, full Greek surface — running entirely in the browser via WebAssembly.",
  tags: ["Next.js 16", "TypeScript", "Pyodide", "CodeMirror 6", "Recharts", "Clerk", "Stripe"],
  live: "https://strikelabco.vercel.app",
  github: "https://github.com/isaacgong0311-hash/strikelab",
};

const PROJECTS = [
  {
    title: "FinPath",
    description:
      "AI financial coaching for underserved communities — deterministic TypeScript finance engine paired with a Groq LLaMA 3.3 coach. Built in 72 hours at STEMinate Hacks.",
    tags: ["Next.js 14", "Groq", "LLaMA 3.3 70B", "TypeScript"],
    lang: "TypeScript",
    live: "https://finpath-cyan.vercel.app",
    github: "https://github.com/isaacgong0311-hash/finpath",
    badge: "STEMinate Hacks 2026",
    badgeClass: "text-amber-400 border-amber-400/30 bg-amber-400/5",
  },
  {
    title: "StemSage",
    description:
      "AI Socratic STEM tutor that teaches through questions. Streaming Groq responses with KaTeX math rendering. Forbidden from giving direct answers in guided mode.",
    tags: ["Next.js 15", "Groq", "KaTeX", "TypeScript"],
    lang: "TypeScript",
    github: "https://github.com/isaacgong0311-hash/stemsage",
    badge: "DSH Hacks V1",
    badgeClass: "text-violet-400 border-violet-400/30 bg-violet-400/5",
  },
  {
    title: "Westwood AI Club",
    description:
      "Official site for the Westwood HS AI Club (84 members). JSON-driven — meeting archive, leaderboard, project gallery. Officers update content without touching code.",
    tags: ["Next.js 16", "Framer Motion", "Tailwind CSS v4"],
    lang: "TypeScript",
    github: "https://github.com/isaacgong0311-hash/westwoodai-website",
  },
  {
    title: "Resume Screener",
    description:
      "NLP resume-to-job-description scoring engine. TF-IDF feature extraction with cosine similarity ranking, FastAPI inference endpoint.",
    tags: ["Python", "FastAPI", "scikit-learn", "NLP"],
    lang: "Python",
    github: "https://github.com/isaacgong0311-hash/resume-screener",
  },
  {
    title: "Sentiment Analysis API",
    description:
      "DistilBERT-powered multi-class sentiment classifier with a FastAPI inference server. Fine-tuned HuggingFace transformer for production-grade text classification.",
    tags: ["Python", "DistilBERT", "FastAPI", "HuggingFace"],
    lang: "Python",
    github: "https://github.com/isaacgong0311-hash/sentiment-analysis-api",
  },
  {
    title: "GenLink App",
    description:
      "AI-powered digital literacy assistant for elderly users. Plain-language step-by-step guidance for common tech tasks with conversational AI.",
    tags: ["TypeScript", "Next.js", "AI"],
    lang: "TypeScript",
    github: "https://github.com/isaacgong0311-hash/GenLink-App",
  },
];

const langClass: Record<string, string> = {
  TypeScript: "text-sky-400 border-sky-400/20 bg-sky-400/5",
  Python: "text-yellow-400 border-yellow-400/20 bg-yellow-400/5",
};

function GithubIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const rotY = useTransform(mx, [-0.5, 0.5], [-6, 6]);
  const scale = useMotionValue(1);
  const sRotX = useSpring(rotX, { stiffness: 300, damping: 26 });
  const sRotY = useSpring(rotY, { stiffness: 300, damping: 26 });
  const sScale = useSpring(scale, { stiffness: 300, damping: 26 });

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        className={className}
        style={{ rotateX: sRotX, rotateY: sRotY, scale: sScale }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
          scale.set(1.02);
        }}
        onMouseLeave={() => { mx.set(0); my.set(0); scale.set(1); }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-3">Featured Work</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-zinc-100">What I&apos;ve Built</h2>
          <p className="text-zinc-400 max-w-xl text-base">
            From options pricing education to AI tutors — real projects, shipped.
          </p>
        </motion.div>

        {/* Featured StrikeLab */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="glow-card rounded-2xl overflow-hidden mb-8"
        >
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-3 p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <span className="text-xs font-mono px-2.5 py-1 rounded-md border bg-emerald-400/5 text-emerald-400 border-emerald-400/20">
                  ★ Featured
                </span>
                <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${langClass["TypeScript"]}`}>
                  TypeScript
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-md border bg-cyan-400/5 text-cyan-400 border-cyan-400/20">
                  Live ↗
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-3 text-zinc-100">{FEATURED.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-3">{FEATURED.description}</p>
              <p className="text-zinc-600 text-xs leading-relaxed mb-7">{FEATURED.detail}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {FEATURED.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-xs font-mono bg-zinc-800 text-zinc-400 rounded-lg border border-zinc-700/50">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-5">
                <a
                  href={FEATURED.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-cyan-400 text-zinc-900 text-sm font-semibold rounded-xl hover:bg-cyan-300 transition-all hover:scale-[1.04] active:scale-[0.97]"
                >
                  View Live ↗
                </a>
                <a
                  href={FEATURED.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors font-mono"
                >
                  <GithubIcon /> Source
                </a>
              </div>
            </div>
            <div className="md:col-span-2 bg-zinc-950/60 border-t md:border-t-0 md:border-l border-zinc-800/60 p-8 flex flex-col justify-center">
              <p className="text-xs font-mono text-zinc-700 mb-5">// curriculum — 10 lessons</p>
              <div className="space-y-2.5">
                {[
                  ["01", "Option Fundamentals"],
                  ["02", "Intrinsic & Time Value"],
                  ["03", "Black-Scholes Model"],
                  ["04", "Greeks: Δ & Γ"],
                  ["05", "Greeks: θ & ν"],
                  ["06", "Rho & Full Picture"],
                  ["07", "Put-Call Parity"],
                  ["08", "Implied Volatility"],
                  ["09", "Option Strategies"],
                  ["10", "Binomial Trees"],
                ].map(([num, title]) => (
                  <motion.div
                    key={num}
                    initial={{ opacity: 0, x: -12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.35, delay: 0.35 + Number(num) * 0.055 }}
                    className="flex items-center gap-3 text-xs font-mono"
                  >
                    <span className="text-cyan-400/40 w-5 shrink-0">{num}</span>
                    <span className="text-zinc-500">{title}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
            >
              <TiltCard className="glow-card rounded-2xl p-6 flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex flex-wrap gap-2">
                    {p.badge && (
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-md border ${p.badgeClass}`}>
                        {p.badge}
                      </span>
                    )}
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-md border ${langClass[p.lang] ?? "text-zinc-400 border-zinc-700"}`}>
                      {p.lang}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer"
                        className="text-zinc-600 hover:text-cyan-400 transition-colors" title="Live site">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noopener noreferrer"
                      className="text-zinc-600 hover:text-zinc-200 transition-colors">
                      <GithubIcon />
                    </a>
                  </div>
                </div>
                <h3 className="font-semibold text-zinc-100 text-base mb-2.5">{p.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed mb-5 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs font-mono bg-zinc-800/80 text-zinc-500 rounded-md border border-zinc-700/40">
                      {t}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/isaacgong0311-hash"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-300 transition-colors font-mono"
          >
            <GithubIcon /> View all repos on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
