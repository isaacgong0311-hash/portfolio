"use client";

const LANGUAGES = [
  { name: "PYTHON",       pct: 90, note: "NumPy · pandas · SciPy · FastAPI · HuggingFace" },
  { name: "TYPESCRIPT",   pct: 82, note: "Next.js · React · Framer Motion · Tailwind" },
  { name: "C++",          pct: 70, note: "STL · CMake · options pricing engines" },
  { name: "R",            pct: 58, note: "ggplot2 · tidyverse · statistical analysis" },
  { name: "SQL",          pct: 58, note: "relational modeling · aggregations · joins" },
];

const MATH = [
  { name: "PROBABILITY THEORY",    level: "ADVANCED",     note: "AMC/AIME foundation" },
  { name: "STATISTICS",            level: "ADVANCED",     note: "inference · regression · hypothesis testing" },
  { name: "LINEAR ALGEBRA",        level: "PROFICIENT",   note: "matrix decomp · eigenvectors" },
  { name: "COMBINATORICS",         level: "ADVANCED",     note: "AIME-level competition math" },
  { name: "NUMBER THEORY",         level: "PROFICIENT",   note: "AMC/AIME" },
  { name: "STOCHASTIC CALCULUS",   level: "STUDYING",     note: "Itô's lemma · BM · BSM derivation" },
  { name: "REAL ANALYSIS",         level: "STUDYING",     note: "foundations for quant theory" },
];

const FINANCE = [
  { name: "BLACK-SCHOLES-MERTON",  note: "closed-form pricing · Greek derivation" },
  { name: "OPTIONS GREEKS",        note: "Δ Γ θ ν ρ — analytical + numerical" },
  { name: "PUT-CALL PARITY",       note: "no-arbitrage relationships" },
  { name: "IMPLIED VOLATILITY",    note: "Newton-Raphson IV solver" },
  { name: "MONTE CARLO METHODS",   note: "variance reduction · antithetic variates" },
  { name: "BINOMIAL TREES",        note: "CRR model · American options" },
  { name: "MARKET MICROSTRUCTURE", note: "order book · bid-ask spread · latency" },
];

const levelColor: Record<string, string> = {
  ADVANCED:    "#00cc44",
  PROFICIENT:  "#ff8c00",
  STUDYING:    "#88ccff",
};

export default function SkillsScreen() {
  return (
    <div className="h-full p-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">

      {/* LEFT */}
      <div className="flex flex-col gap-2">
        {/* Languages */}
        <div className="bb-panel">
          <div className="bb-header">LANGUAGE PROFICIENCY MATRIX</div>
          <div className="p-3 space-y-3">
            {LANGUAGES.map((l) => (
              <div key={l.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-[#ffeedd] font-semibold">{l.name}</span>
                  <span className="text-[#ff8c00]">{l.pct}%</span>
                </div>
                <div className="h-2 bg-[#1a0f04] rounded-sm overflow-hidden mb-1">
                  <div
                    className="h-full rounded-sm"
                    style={{
                      width: `${l.pct}%`,
                      background: "linear-gradient(90deg, #ff4400, #ff8c00, #ffcc00)",
                    }}
                  />
                </div>
                <div className="text-[#ff8c00]/50 text-[9px]">{l.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="bb-panel">
          <div className="bb-header">TOOLS &amp; ECOSYSTEM</div>
          <div className="p-3 grid grid-cols-2 gap-x-4 gap-y-1">
            {[
              ["GIT / GITHUB", "version control"],
              ["CMAKE", "C++ build system"],
              ["FASTAPI", "Python REST APIs"],
              ["GROQ API", "LLM inference"],
              ["PYODIDE", "Python in browser"],
              ["CODEMIRROR 6", "code editor"],
              ["RECHARTS", "data visualization"],
              ["HUGGINGFACE", "transformers"],
              ["VERCEL", "deployment"],
              ["CLERK", "auth"],
            ].map(([tool, sub]) => (
              <div key={tool}>
                <div className="text-[#ff8c00]/80">{tool}</div>
                <div className="text-[#ff8c00]/30 text-[9px]">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col gap-2">
        {/* Mathematics */}
        <div className="bb-panel">
          <div className="bb-header">MATHEMATICS — LEVEL ASSESSMENT</div>
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-[#2a1800]">
                <th className="text-left px-3 py-1 text-[#ff8c00]/50 font-normal">SUBJECT</th>
                <th className="text-center px-3 py-1 text-[#ff8c00]/50 font-normal">LEVEL</th>
                <th className="text-left px-3 py-1 text-[#ff8c00]/50 font-normal">NOTES</th>
              </tr>
            </thead>
            <tbody>
              {MATH.map((m, i) => (
                <tr key={m.name} className={`border-b border-[#1a0f04] ${i % 2 === 0 ? "" : "bg-[#0a0604]"}`}>
                  <td className="px-3 py-1.5 text-[#ffeedd]">{m.name}</td>
                  <td className="px-3 py-1.5 text-center font-bold" style={{ color: levelColor[m.level] }}>
                    {m.level}
                  </td>
                  <td className="px-3 py-1.5 text-[#ff8c00]/50">{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Finance */}
        <div className="bb-panel">
          <div className="bb-header">QUANTITATIVE FINANCE — KNOWLEDGE BASE</div>
          <div className="p-3 space-y-1.5">
            {FINANCE.map((f) => (
              <div key={f.name} className="flex items-start gap-2 border-b border-[#1a0f04] pb-1.5">
                <span className="text-[#ff8c00]/40 shrink-0">▸</span>
                <div>
                  <div className="text-[#ffeedd]">{f.name}</div>
                  <div className="text-[#ff8c00]/50 text-[9px]">{f.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="bb-panel">
          <div className="bb-header">LEGEND</div>
          <div className="p-2 flex gap-6">
            {Object.entries(levelColor).map(([level, color]) => (
              <div key={level} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                <span style={{ color }} className="text-[9px]">{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
