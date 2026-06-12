"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const PHRASES = [
  "Quantitative Developer",
  "AIME Qualifier",
  "C++ / Python / TypeScript",
  "Options Pricing Nerd",
];

const STATS = [
  { value: "4+", label: "Projects Shipped" },
  { value: "2", label: "Hackathons Won" },
  { value: "AIME", label: "2026 Qualifier" },
  { value: "84", label: "AI Club Members" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const smoothX = useSpring(glowX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(glowY, { stiffness: 70, damping: 20 });
  const glowBg = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(600px circle at ${x}% ${y}%, rgba(6,182,212,0.07) 0%, transparent 60%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    const speed = deleting ? 40 : 90;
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

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 32, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.75, delay, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid"
    >
      {/* Ambient gradient orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-20 -right-40 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-cyan-600/5 blur-[100px] pointer-events-none" />

      {/* Mouse-following glow */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: glowBg }} />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#09090b] to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
        <motion.div {...fadeUp(0.1)}>
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-400 text-xs font-mono tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Open to research &amp; quant opportunities
          </div>
        </motion.div>

        <motion.h1
          {...fadeUp(0.2)}
          className="text-7xl md:text-[6.5rem] lg:text-[8rem] font-bold mb-4 tracking-tight leading-[0.9]"
        >
          <span className="text-zinc-100">Isaac</span>{" "}
          <span className="gradient-text">Gong</span>
        </motion.h1>

        <motion.div
          {...fadeUp(0.35)}
          className="h-10 mb-8 font-mono text-xl md:text-2xl text-zinc-400 flex items-center justify-center gap-2"
        >
          <span>{displayed}</span>
          <span className="cursor-blink text-cyan-400 font-light">|</span>
        </motion.div>

        <motion.p
          {...fadeUp(0.5)}
          className="text-zinc-400 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          High school freshman shipping real quant tools — options pricing education,
          AI tutors, and hackathon-winning finance apps. TypeScript · Python · C++.
        </motion.p>

        <motion.div {...fadeUp(0.65)} className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
          <a
            href="#projects"
            className="px-8 py-3.5 bg-cyan-400 text-zinc-900 font-semibold rounded-xl hover:bg-cyan-300 transition-all hover:scale-[1.03] active:scale-[0.97] duration-150 text-sm"
          >
            View Projects
          </a>
          <a
            href="https://github.com/isaacgong0311-hash"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-zinc-700 text-zinc-300 font-semibold rounded-xl hover:border-zinc-500 hover:text-zinc-100 transition-all hover:scale-[1.03] active:scale-[0.97] duration-150 text-sm"
          >
            GitHub →
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          {...fadeUp(0.8)}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/40 rounded-2xl overflow-hidden border border-zinc-800/60 max-w-2xl mx-auto"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#09090b] px-6 py-5 text-center">
              <div className="text-2xl font-bold gradient-text-static mb-0.5">{s.value}</div>
              <div className="text-xs text-zinc-500 font-mono tracking-wide">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30"
      >
        <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
