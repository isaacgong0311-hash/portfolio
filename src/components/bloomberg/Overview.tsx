"use client";

const ACTIVITY = [
  { date: "JUN-2026", tag: "LAUNCH", tagColor: "#00cc44", text: "StrikeLab live → strikelabco.vercel.app" },
  { date: "JUN-2026", tag: "AWARD",  tagColor: "#ff8c00", text: "FinPath wins STEMinate Hacks 2026" },
  { date: "APR-2026", tag: "HACKS",  tagColor: "#ff8c00", text: "StemSage placed — DSH Hacks V1" },
  { date: "MAR-2026", tag: "AMC",    tagColor: "#88ccff", text: "AIME qualification confirmed (AMC 10)" },
  { date: "2026",     tag: "ORG",    tagColor: "#cc88ff", text: "Westwood AI Club: 84 members active" },
  { date: "MAY-2026", tag: "PROJ",   tagColor: "#ff8c00", text: "Resume Screener + Sentiment API deployed" },
  { date: "JUN-2026", tag: "PROJ",   tagColor: "#ff8c00", text: "GenLink App — AI assistant for elderly" },
];

const LANGS = [
  { name: "PYTHON",     pct: 90 },
  { name: "TYPESCRIPT", pct: 82 },
  { name: "C++",        pct: 70 },
  { name: "R",          pct: 58 },
  { name: "SQL",        pct: 58 },
];

const PROJECTS_LIVE = [
  { name: "STRIKELAB",   url: "strikelabco.vercel.app",  lang: "TS", status: "LIVE" },
  { name: "FINPATH",     url: "finpath-cyan.vercel.app", lang: "TS", status: "LIVE" },
  { name: "STEMSAGE",    url: "github/stemsage",         lang: "TS", status: "DEPLOYED" },
  { name: "RESUME AI",   url: "github/resume-screener",  lang: "PY", status: "DEPLOYED" },
  { name: "SENTIMENT",   url: "github/sentiment-api",    lang: "PY", status: "DEPLOYED" },
  { name: "GENLINK APP", url: "github/GenLink-App",      lang: "TS", status: "DEPLOYED" },
];

export default function Overview() {
  return (
    <div className="h-full p-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">

      {/* LEFT COLUMN */}
      <div className="flex flex-col gap-2">

        {/* Profile */}
        <div className="bb-panel">
          <div className="bb-header">EQUITY — DEVELOPER PROFILE &lt;GO&gt;</div>
          <div className="p-3 space-y-1">
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">NAME</span>
              <span className="text-[#ffeedd] font-bold">ISAAC GONG</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">TITLE</span>
              <span className="text-[#ffeedd]">QUANTITATIVE DEVELOPER</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">SCHOOL</span>
              <span className="text-[#ffeedd]">WESTWOOD HIGH SCHOOL, TX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">YEAR</span>
              <span className="text-[#ffeedd]">FRESHMAN (2026)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">COMPETITION</span>
              <span className="text-[#00cc44] font-bold">AIME QUALIFIER</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">HACKATHONS</span>
              <span className="text-[#ffeedd]">STEMINATE 2026 ● DSH HACKS V1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">EMAIL</span>
              <a href="mailto:isaacgong0311@gmail.com" className="text-[#88ccff] hover:text-white transition-colors">
                ISAACGONG0311@GMAIL.COM
              </a>
            </div>
            <div className="flex justify-between">
              <span className="text-[#ff8c00]/60">GITHUB</span>
              <a href="https://github.com/isaacgong0311-hash" target="_blank" rel="noopener noreferrer"
                 className="text-[#88ccff] hover:text-white transition-colors">
                GITHUB.COM/ISAACGONG0311-HASH
              </a>
            </div>
          </div>
        </div>

        {/* Language proficiency */}
        <div className="bb-panel">
          <div className="bb-header">LANGUAGE PROFICIENCY &lt;SKILLS&gt;</div>
          <div className="p-3 space-y-2">
            {LANGS.map((l) => (
              <div key={l.name} className="flex items-center gap-2">
                <span className="text-[#ff8c00]/70 w-24 shrink-0">{l.name}</span>
                <div className="flex-1 h-2 bg-[#1a0f04] rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-[#ff8c00] rounded-sm transition-all duration-1000"
                    style={{ width: `${l.pct}%` }}
                  />
                </div>
                <span className="text-[#ffeedd] w-8 text-right">{l.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="bb-panel">
          <div className="bb-header">RESEARCH INTERESTS</div>
          <div className="p-3 grid grid-cols-2 gap-x-4 gap-y-1">
            {[
              "STOCHASTIC CALCULUS", "DERIVATIVES PRICING",
              "MARKET MICROSTRUCTURE", "BLACK-SCHOLES MODEL",
              "MONTE CARLO METHODS", "COMPETITION MATH",
              "OPTIONS GREEKS", "ML / NLP",
            ].map((t) => (
              <div key={t} className="flex items-center gap-1.5 text-[#ff8c00]/80">
                <span className="text-[#ff8c00]/40">▸</span>{t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="flex flex-col gap-2">

        {/* Live projects quick list */}
        <div className="bb-panel">
          <div className="bb-header">PORTFOLIO — PROJECT SCREENER &lt;F2&gt;</div>
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-[#2a1800]">
                <th className="text-left px-3 py-1 text-[#ff8c00]/50 font-normal">PROJECT</th>
                <th className="text-center px-2 py-1 text-[#ff8c00]/50 font-normal">LANG</th>
                <th className="text-right px-3 py-1 text-[#ff8c00]/50 font-normal">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS_LIVE.map((p, i) => (
                <tr key={p.name} className={`border-b border-[#1a0f04] ${i % 2 === 0 ? "" : "bg-[#0a0604]"}`}>
                  <td className="px-3 py-1.5 text-[#ffeedd]">{p.name}</td>
                  <td className="px-2 py-1.5 text-center text-[#ff8c00]/60">{p.lang}</td>
                  <td className="px-3 py-1.5 text-right">
                    <span style={{ color: p.status === "LIVE" ? "#00cc44" : "#ff8c00" }}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-3 py-1.5 text-[#ff8c00]/40 text-[10px]">PRESS F2 FOR FULL PROJECT DETAILS</div>
        </div>

        {/* Activity feed */}
        <div className="bb-panel flex-1">
          <div className="bb-header">NEWS / ACTIVITY FEED</div>
          <div className="p-2 space-y-1">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-2 py-1 border-b border-[#1a0f04]">
                <span className="text-[#ff8c00]/40 shrink-0 w-20">{a.date}</span>
                <span
                  className="shrink-0 px-1 text-[9px] font-bold rounded"
                  style={{ color: a.tagColor, border: `1px solid ${a.tagColor}40` }}
                >
                  {a.tag}
                </span>
                <span className="text-[#ffeedd]/80">{a.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats */}
        <div className="bb-panel">
          <div className="bb-header">QUICK STATS</div>
          <div className="p-2 grid grid-cols-4 gap-2">
            {[
              { label: "PROJECTS", value: "7+",  color: "#ff8c00" },
              { label: "HACKS",    value: "2",   color: "#ff8c00" },
              { label: "MEMBERS",  value: "84",  color: "#00cc44" },
              { label: "AIME",     value: "✓",   color: "#00cc44" },
            ].map((s) => (
              <div key={s.label} className="text-center border border-[#2a1800] p-2">
                <div className="text-lg font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-[9px] text-[#ff8c00]/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
