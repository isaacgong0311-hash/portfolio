"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    title: "Languages",
    items: ["C++", "Python", "R", "SQL"],
    color: "text-cyan-400 border-cyan-400/20 bg-cyan-400/5",
  },
  {
    title: "Libraries & Tools",
    items: ["NumPy", "pandas", "SciPy", "matplotlib", "Git", "CMake"],
    color: "text-amber-400 border-amber-400/20 bg-amber-400/5",
  },
  {
    title: "Mathematics",
    items: [
      "Stochastic Calculus",
      "Probability Theory",
      "Statistics",
      "Linear Algebra",
      "Combinatorics",
      "Number Theory",
    ],
    color: "text-violet-400 border-violet-400/20 bg-violet-400/5",
  },
  {
    title: "Finance & Quant",
    items: [
      "Derivatives Pricing",
      "Black-Scholes Model",
      "Options Greeks",
      "Monte Carlo Methods",
      "Market Microstructure",
      "Backtesting",
    ],
    color: "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-28 px-6 bg-slate-900/30">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65 }}
          className="mb-12"
        >
          <p className="font-mono text-cyan-400 text-sm mb-3">03. skills</p>
          <h2 className="text-4xl font-bold">Tech Stack</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6"
            >
              <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, j) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.6, y: 8 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 22,
                      delay: 0.15 + i * 0.1 + j * 0.045,
                    }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className={`px-3 py-1 rounded-md text-sm font-mono border ${cat.color} cursor-default`}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
