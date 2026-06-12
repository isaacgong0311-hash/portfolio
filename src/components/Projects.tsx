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
  lang: "TypeScript",
  live: "https://strikelabco.vercel.app",
  github: "https://github.com/isaacgong0311-hash/strikelab",
};

const PROJECTS = [
  {
    title: "FinPath",
    description:
      "AI financial coaching for underserved communities — a deterministic TypeScript finance engine (debt amortization, health scoring, emergency timeline) paired with a Groq LLaMA 3.3 coach that explains the numbers in plain English. Built in 72 hours.",
    tags: ["Next.js 14", "Groq", "LLaMA 3.3 70B", "TypeScript"],
    lang: "TypeScript",
    live: "https://finpath-cyan.vercel.app",
    github: "https://github.com/isaacgong0311-hash/finpath",
    badge: "STEMinate Hacks 2026",
    badgeColor: "text-amber-400 border-amber-400/30 bg-amber-400/5",
  },
  {
    title: "StemSage",
    description:
      "AI Socratic STEM tutor that teaches through questions, not answers. Streaming Groq responses with KaTeX math rendering across five subjects. The AI is forbidden from giving direct answers in guided mode.",
    tags: ["Next.js 15", "Groq", "KaTeX", "TypeScript"],
    lang: "TypeScript",
    github: "https://github.com/isaacgong0311-hash/stemsage",
    badge: "DSH Hacks V1",
    badgeColor: "text-violet-400 border-violet-400/30 bg-violet-400/5",
  },
  {
    title: "Westwood AI Club Website",
    description:
      "Official site for the Westwood HS AI Club (84 members). JSON-driven content architecture — meeting archive, member leaderboard, project gallery, competition tracker. Officers update content by editing JSON, no code needed.",
    tags: ["Next.js 16", "Framer Motion", "Tailwind CSS v4"],
    lang: "TypeScript",
    github: "https://github.com/isaacgong0311-hash/westwoodai-website",
  },
  {
    title: "Resume Screener",
    description:
      "NLP resume-to-job-description scoring engine. TF-IDF feature extraction with cosine similarity ranking, FastAPI inference endpoint, configurable scoring rubric.",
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
      "AI-powered digital literacy assistant for elderly users. Provides plain-language step-by-step guidance for common tech tasks, with a conversational AI that adapts to the user's pace.",
    tags: ["TypeScript", "Next.js", "AI"],
    lang: "TypeScript",
    github: "https://github.com/isaacgong0311-hash/GenLink-App",
  },
];

const langColor: Record<string, string> = {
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

// 3-D tilt card
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useTransform(my, [-0.5, 0.5], [7, -7]);
  const rotY = useTransform(mx, [-0.5, 0.5], [-7, 7]);
  const scale = useMotionValue(1);
  const sRotX = useSpring(rotX, { stiffness: 280, damping: 24 });
  const sRotY = useSpring(rotY, { stiffness: 280, damping: 24 });
  const sScale = useSpring(scale, { stiffness: 280, damping: 24 });

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        className={className}
        style={{ rotateX: sRotX, rotateY: sRotY, scale: sScale }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
          scale.set(1.025);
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
    <section id="projects" className="py-28 px-6 bg-slate-900/30" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65 }}
          className="mb-12"
        >
          <p className="font-mono text-cyan-400 text-sm mb-3">02. projects</p>
          <h2 className="text-4xl font-bold mb-3">What I&apos;ve Built</h2>
          <p className="text-slate-400 max-w-xl">
            From options pricing education to AI tutors to hackathon finance tools — real projects,
            shipped.
          </p>
        </motion.div>

        {/* Featured — shimmer on hover */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="shimmer-card bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden mb-8"
        >
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-3 p-8">
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <span className="text-xs font-mono px-2.5 py-1 rounded-md border bg-emerald-400/5 text-emerald-400 border-emerald-400/20">
                  ★ Featured
                </span>
                <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${langColor["TypeScript"]}`}>
                  TypeScript
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-md border bg-cyan-400/5 text-cyan-400 border-cyan-400/20">
                  Live
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{FEATURED.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{FEATURED.description}</p>
              <p className="text-slate-500 text-xs leading-relaxed mb-6">{FEATURED.detail}</p>
              <div className="flex flex-wrap gap-2 mb-7">
                {FEATURED.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-slate-400 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-5">
                <a
                  href={FEATURED.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-cyan-400 text-slate-900 text-sm font-semibold rounded-lg hover:bg-cyan-300 transition-all hover:scale-[1.04] active:scale-[0.97]"
                >
                  View Live ↗
                </a>
                <a
                  href={FEATURED.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors font-mono"
                >
                  <GithubIcon /> Source
                </a>
              </div>
            </div>
            <div className="md:col-span-2 bg-[#0a0f1e] border-l border-slate-800 p-6 flex flex-col justify-center">
              <p className="text-xs font-mono text-slate-600 mb-4">// curriculum overview</p>
              <div className="space-y-2">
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
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.35, delay: 0.3 + Number(num) * 0.06 }}
                    className="flex items-center gap-3 text-xs font-mono"
                  >
                    <span className="text-cyan-400/50 w-5">{num}</span>
                    <span className="text-slate-500">{title}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid with 3-D tilt */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
            >
              <TiltCard className="shimmer-card bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col h-full hover:border-slate-700 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex flex-wrap gap-2">
                    {p.badge && (
                      <span className={`text-xs font-mono px-2 py-0.5 rounded border ${p.badgeColor}`}>
                        {p.badge}
                      </span>
                    )}
                    <span className={`text-xs font-mono px-2 py-0.5 rounded border ${langColor[p.lang] ?? "text-slate-400 border-slate-700"}`}>
                      {p.lang}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors" title="Live site">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-200 transition-colors">
                      <GithubIcon />
                    </a>
                  </div>
                </div>
                <h3 className="font-semibold text-slate-200 mb-2">{p.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs font-mono bg-slate-800 text-slate-500 rounded">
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
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <a
            href="https://github.com/isaacgong0311-hash"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors font-mono"
          >
            <GithubIcon /> View all repos on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
