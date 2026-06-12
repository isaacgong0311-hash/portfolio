"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Competition", value: "AIME Qualifier" },
  { label: "Year", value: "Freshman (2026)" },
  { label: "Languages", value: "C++ · Python · R · SQL" },
  { label: "Focus", value: "Quant Finance" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-cyan-400 text-sm mb-3">01. about</p>
          <h2 className="text-4xl font-bold mb-12">Background</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6 text-slate-400 leading-relaxed"
          >
            <p>
              I'm a high school freshman with a deep interest in the mathematics of financial
              markets. My entry point was math competitions — I qualified for AIME as a freshman,
              competing under AMC 10/12 — but I quickly became fascinated by how the same
              probabilistic thinking applies to derivatives pricing.
            </p>
            <p>
              My current focus is building a{" "}
              <span className="text-slate-200">quantitative finance toolkit from scratch</span>{" "}
              in C++: starting with a Black-Scholes options pricer (V1 complete), scaling toward
              Monte Carlo simulation, exotic options, and eventually an event-driven backtester.
              The goal is a coherent 3-year project arc, not disconnected one-offs.
            </p>
            <p>
              I believe the best way to understand a model is to implement it yourself, from the
              math down to the memory layout. Every line in this repo started with a derivation on
              paper.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-1"
              >
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                  {s.label}
                </span>
                <span className="text-sm font-semibold text-slate-200">{s.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
