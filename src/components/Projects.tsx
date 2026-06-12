"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CPP_SNIPPET = `// Black-Scholes closed-form call price
double BlackScholes::call_price(
    double S, double K, double T,
    double r, double sigma
) {
    double d1 = (std::log(S / K) + (r + 0.5 * sigma * sigma) * T)
                / (sigma * std::sqrt(T));
    double d2 = d1 - sigma * std::sqrt(T);

    return S * norm_cdf(d1)
         - K * std::exp(-r * T) * norm_cdf(d2);
}

// Greeks
double BlackScholes::delta(double S, double K, double T,
                           double r, double sigma) {
    double d1 = compute_d1(S, K, T, r, sigma);
    return norm_cdf(d1);  // call delta
}`;

const ROADMAP = [
  {
    version: "V1",
    title: "Black-Scholes Pricer",
    desc: "Closed-form call/put pricing, all five Greeks (Δ Γ θ ν ρ), CLI interface.",
    status: "complete",
    lang: "C++",
  },
  {
    version: "V2",
    title: "Monte Carlo Engine",
    desc: "Stochastic simulation with antithetic variates and control variates for variance reduction.",
    status: "next",
    lang: "C++",
  },
  {
    version: "V3",
    title: "Exotic Options",
    desc: "Binomial tree for American options, Asian and barrier path-dependent options.",
    status: "planned",
    lang: "C++",
  },
  {
    version: "V4",
    title: "Backtesting Framework",
    desc: "Event-driven backtester built from scratch. Strategy engine, fill simulation, performance metrics.",
    status: "planned",
    lang: "Python",
  },
  {
    version: "V5",
    title: "Order Book Simulator",
    desc: "L2 order book in C++. Market impact modeling, queue priority, latency simulation.",
    status: "planned",
    lang: "C++",
  },
  {
    version: "∞",
    title: "Capstone Research",
    desc: "Original project merging competition math with quant finance — stochastic processes paper.",
    status: "planned",
    lang: "C++ / Python",
  },
];

const statusStyle: Record<string, string> = {
  complete: "bg-emerald-400/10 text-emerald-400 border-emerald-400/30",
  next:     "bg-amber-400/10 text-amber-400 border-amber-400/30",
  planned:  "bg-slate-700/50 text-slate-500 border-slate-700",
};

const statusLabel: Record<string, string> = {
  complete: "Complete",
  next:     "In Progress",
  planned:  "Planned",
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-28 px-6 bg-slate-900/30" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-cyan-400 text-sm mb-3">02. projects</p>
          <h2 className="text-4xl font-bold mb-3">Options Pricing Engine</h2>
          <p className="text-slate-400 max-w-xl">
            A single coherent project growing from a BSM pricer into a full quantitative toolkit.
            Built to understand the math, not just use it.
          </p>
        </motion.div>

        {/* Featured card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden mb-10"
        >
          <div className="grid md:grid-cols-2">
            {/* Info */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-400/10 text-emerald-400 border border-emerald-400/30">
                    V1 Complete
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                    C++17
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Black-Scholes Pricer</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Full implementation of the Black-Scholes-Merton model: closed-form call/put
                  prices, all five Greeks, put-call parity verification, and a CLI for interactive
                  pricing. Built from first principles — every formula derived on paper before
                  being coded.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Black-Scholes", "Options Greeks", "Numerical Methods", "CMake", "CLI"].map((t) => (
                    <span key={t} className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-slate-400 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href="https://github.com/hogri"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-mono"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                github.com/hogri
              </a>
            </div>

            {/* Code snippet */}
            <div className="bg-[#0a0f1e] border-l border-slate-800 p-6 overflow-auto">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                <span className="ml-3 text-xs text-slate-600 font-mono">black_scholes.cpp</span>
              </div>
              <pre className="text-xs leading-relaxed font-mono text-slate-300 overflow-x-auto">
                <code>{CPP_SNIPPET.split("\n").map((line, i) => {
                  const trimmed = line;
                  const isComment = trimmed.trim().startsWith("//");
                  const isKeyword = /\b(double|return|void)\b/.test(trimmed);
                  return (
                    <span key={i} className={`block ${isComment ? "text-slate-600" : ""}`}>
                      {trimmed}
                    </span>
                  );
                })}</code>
              </pre>
            </div>
          </div>
        </motion.div>

        {/* Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-slate-300 mb-6 font-mono">
            // project roadmap
          </h3>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-800 hidden sm:block" />

            <div className="space-y-4">
              {ROADMAP.map((item, i) => (
                <motion.div
                  key={item.version}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
                  className={`relative sm:pl-20 ${item.status === "planned" ? "opacity-50" : ""}`}
                >
                  {/* Node */}
                  <div
                    className={`hidden sm:flex absolute left-5 top-4 w-6 h-6 rounded-full items-center justify-center text-[10px] font-mono font-bold border ${
                      item.status === "complete"
                        ? "bg-emerald-400/20 border-emerald-400/50 text-emerald-400"
                        : item.status === "next"
                        ? "bg-amber-400/20 border-amber-400/50 text-amber-400"
                        : "bg-slate-800 border-slate-700 text-slate-600"
                    }`}
                  >
                    {item.version === "∞" ? "∞" : i + 1}
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <span className="font-mono text-xs text-slate-600">{item.version}</span>
                        <span className="font-semibold text-slate-200">{item.title}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-mono border ${statusStyle[item.status]}`}>
                          {statusLabel[item.status]}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-600 whitespace-nowrap">{item.lang}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
