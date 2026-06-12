"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    title: "Languages",
    items: ["TypeScript", "Python", "C++", "R", "SQL"],
    color: "text-cyan-400 border-cyan-400/25 bg-cyan-400/5",
    label: "Core",
  },
  {
    title: "Web & Frameworks",
    items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "FastAPI"],
    color: "text-sky-400 border-sky-400/25 bg-sky-400/5",
    label: "Frontend",
  },
  {
    title: "ML & Data",
    items: ["NumPy", "pandas", "scikit-learn", "HuggingFace", "DistilBERT", "matplotlib"],
    color: "text-violet-400 border-violet-400/25 bg-violet-400/5",
    label: "Data Science",
  },
  {
    title: "Math & Quant Finance",
    items: [
      "Stochastic Calculus",
      "Probability Theory",
      "Statistics",
      "Linear Algebra",
      "Combinatorics",
      "Black-Scholes",
      "Options Greeks",
      "Monte Carlo",
    ],
    color: "text-emerald-400 border-emerald-400/25 bg-emerald-400/5",
    label: "Quant",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <p className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-3">Stack</p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">Tech &amp; Math</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="glow-card rounded-2xl p-7"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-zinc-200">{cat.title}</h3>
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{cat.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, j) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.7, y: 8 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 22,
                      delay: 0.15 + i * 0.1 + j * 0.04,
                    }}
                    whileHover={{ scale: 1.07, y: -2 }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-mono border cursor-default ${cat.color}`}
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
