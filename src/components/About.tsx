"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Competition", value: "AIME Qualifier" },
  { label: "Year", value: "Freshman (2026)" },
  { label: "Languages", value: "TS · Python · R · SQL" },
  { label: "Hackathons", value: "STEMinate · DSH Hacks" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65 }}
        >
          <p className="font-mono text-cyan-400 text-sm mb-3">01. about</p>
          <h2 className="text-4xl font-bold mb-12">Background</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6 text-slate-400 leading-relaxed"
          >
            <p>
              I'm a high school freshman who builds things. My range spans options pricing
              education platforms, AI tutors, hackathon finance tools, and NLP pipelines — but
              the common thread is: understand the math first, then implement it.
            </p>
            <p>
              <span className="text-slate-200">StrikeLab</span> is my flagship project — a
              browser-based platform that teaches Black-Scholes by making students write the
              Greeks themselves in a live Pyodide playground. I built it because quant finance
              is gatekept behind elite university networks. I'm also an AIME qualifier, which is
              where a lot of the mathematical intuition comes from.
            </p>
            <p>
              I've shipped projects at multiple hackathons (STEMinate Hacks, DSH Hacks), help
              run the Westwood AI Club (84 members), and build production ML pipelines in Python.
              Interested in the intersection of rigorous math and real systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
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
