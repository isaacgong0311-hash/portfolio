"use client";

export default function ContactScreen() {
  return (
    <div className="h-full p-2 flex flex-col gap-2 text-[11px] max-w-2xl">
      <div className="bb-panel">
        <div className="bb-header">CONTACT — ISAAC GONG &lt;MSG&gt;</div>
        <div className="p-4 space-y-3">
          <div className="flex gap-3">
            <span className="text-[#ff8c00]/50 w-20 shrink-0">STATUS</span>
            <span className="text-[#00cc44] font-bold">● OPEN TO QUANT RESEARCH &amp; INTERNSHIPS</span>
          </div>
          <div className="flex gap-3">
            <span className="text-[#ff8c00]/50 w-20 shrink-0">EMAIL</span>
            <a href="mailto:isaacgong0311@gmail.com"
               className="text-[#88ccff] hover:text-white transition-colors">
              ISAACGONG0311@GMAIL.COM
            </a>
          </div>
          <div className="flex gap-3">
            <span className="text-[#ff8c00]/50 w-20 shrink-0">GITHUB</span>
            <a href="https://github.com/isaacgong0311-hash" target="_blank" rel="noopener noreferrer"
               className="text-[#88ccff] hover:text-white transition-colors">
              GITHUB.COM/ISAACGONG0311-HASH
            </a>
          </div>
          <div className="flex gap-3">
            <span className="text-[#ff8c00]/50 w-20 shrink-0">LOCATION</span>
            <span className="text-[#ffeedd]">AUSTIN, TX</span>
          </div>
          <div className="flex gap-3">
            <span className="text-[#ff8c00]/50 w-20 shrink-0">YEAR</span>
            <span className="text-[#ffeedd]">FRESHMAN — WESTWOOD HIGH SCHOOL (2026)</span>
          </div>
        </div>
      </div>

      <div className="bb-panel">
        <div className="bb-header">ABOUT THIS TERMINAL</div>
        <div className="p-3 text-[#ff8c00]/70 leading-relaxed space-y-2">
          <p>
            This portfolio is styled as a Bloomberg Professional Terminal — a nod to the financial
            infrastructure I want to work with. Bloomberg is where quant finance meets real-time data.
          </p>
          <p>
            Navigate with <span className="text-[#ffeedd]">F1–F5</span> or your keyboard&apos;s
            function keys. F1: Profile, F2: Projects, F3: Skills, F4: BSM Calculator, F5: Contact.
          </p>
          <p>
            The BSM calculator on F4 uses the exact formula from my{" "}
            <a href="https://github.com/isaacgong0311-hash/strikelab" target="_blank" rel="noopener noreferrer"
               className="text-[#88ccff] hover:text-white transition-colors">
              StrikeLab
            </a>{" "}
            options pricing engine — implemented from first principles.
          </p>
        </div>
      </div>

      <div className="bb-panel">
        <div className="bb-header">QUICK LINKS</div>
        <div className="p-3 grid grid-cols-2 gap-2 text-[10px]">
          {[
            ["STRIKELAB (LIVE)",    "https://strikelabco.vercel.app",           "#00cc44"],
            ["FINPATH (LIVE)",      "https://finpath-cyan.vercel.app",          "#00cc44"],
            ["GITHUB PROFILE",      "https://github.com/isaacgong0311-hash",    "#88ccff"],
            ["SEND EMAIL",          "mailto:isaacgong0311@gmail.com",           "#88ccff"],
          ].map(([label, href, color]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
               className="border border-[#2a1800] p-2 hover:border-[#ff8c00]/40 transition-colors"
               style={{ color }}>
              → {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
