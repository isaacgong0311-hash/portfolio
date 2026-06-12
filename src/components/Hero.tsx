"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const SYMBOLS = [
  "∂V/∂t", "σ√T", "N(d₁)", "N(d₂)", "Δ", "Γ", "θ", "ν", "ρ",
  "e⁻ʳᵀ", "ln(S/K)", "½σ²S²", "Σ", "∫", "μ", "φ(x)",
  "d₁", "d₂", "K·e⁻ʳᵀ", "∂²V", "r·S", "σ²/2", "BSM", "α", "β",
];

const PHRASES = [
  "Quantitative Developer",
  "AIME Qualifier",
  "C++ / Python / R",
  "Math Competitor",
];

interface Sym { id: number; text: string; left: string; dur: string; delay: string; tier: number }

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [syms, setSyms] = useState<Sym[]>([]);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Mouse-following glow
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const smoothX = useSpring(glowX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(glowY, { stiffness: 70, damping: 20 });
  const glowBg = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(520px circle at ${x}% ${y}%, rgba(6,182,212,0.09) 0%, transparent 65%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => {
    setSyms(
      SYMBOLS.map((text, i) => ({
        id: i, text,
        left: `${(i * 41 + 3) % 92 + 4}%`,
        dur: `${16 + (i % 9) * 2}s`,
        delay: `${(i * 2.7) % 14}s`,
        tier: i % 3,
      }))
    );
  }, []);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    const speed = deleting ? 45 : 95;
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplayed(phrase.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
        if (charIdx + 1 === phrase.length) setTimeout(() => setDeleting(true), 1800);
      } else {
        setDisplayed(phrase.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx((i) => (i + 1) % PHRASES.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [charIdx, deleting, phraseIdx]);

  const animClass = ["animate-float-dim", "animate-float-mid", "animate-float-bright"];

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 28, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Floating math bg */}
      <div className="absolute inset-0 pointer-events-none">
        {syms.map((s) => (
          <span
            key={s.id}
            className={`absolute bottom-[-2%] font-mono text-cyan-400 select-none ${animClass[s.tier]}`}
            style={{ left: s.left, animationDuration: s.dur, animationDelay: s.delay, fontSize: "0.75rem" }}
          >
            {s.text}
          </span>
        ))}
      </div>

      {/* Mouse-following glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: glowBg }}
      />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060914] to-transparent" />

      {/* Content — staggered entrance */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.div {...fadeUp(0.1)}>
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-400/5 text-cyan-400 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Open to research &amp; quant opportunities
          </div>
        </motion.div>

        <motion.h1
          {...fadeUp(0.25)}
          className="text-7xl md:text-8xl font-bold mb-3 tracking-tight leading-none"
        >
          Isaac{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
            Gong
          </span>
        </motion.h1>

        <motion.div {...fadeUp(0.4)} className="h-8 mb-6 font-mono text-xl text-slate-400">
          <span>{displayed}</span>
          <span className="cursor-blink text-cyan-400">_</span>
        </motion.div>

        <motion.p
          {...fadeUp(0.55)}
          className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          High school freshman shipping real projects — from a browser-based options pricing
          education platform (StrikeLab) to AI tutors and hackathon finance tools. AIME qualifier.
          TypeScript, Python, R.
        </motion.p>

        <motion.div {...fadeUp(0.7)} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#projects"
            className="px-7 py-3 bg-cyan-400 text-slate-900 font-semibold rounded-lg hover:bg-cyan-300 transition-colors hover:scale-[1.03] active:scale-[0.97] duration-150 inline-block"
          >
            View Projects
          </a>
          <a
            href="https://github.com/isaacgong0311-hash"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 border border-slate-700 text-slate-300 font-semibold rounded-lg hover:border-slate-500 hover:text-slate-100 transition-colors hover:scale-[1.03] active:scale-[0.97] duration-150 inline-block"
          >
            GitHub →
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40"
      >
        <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
