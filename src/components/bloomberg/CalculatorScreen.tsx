"use client";

import { useState } from "react";
import { blackScholes } from "@/lib/bsm";

interface SliderRowProps {
  symbol: string; label: string; value: number;
  min: number; max: number; step: number;
  fmt: (v: number) => string; onChange: (v: number) => void;
}

function SliderRow({ symbol, label, value, min, max, step, fmt, onChange }: SliderRowProps) {
  return (
    <div className="grid grid-cols-12 items-center gap-2 py-1.5 border-b border-[#1a0f04]">
      <span className="col-span-1 text-[#ff8c00] font-bold text-sm">{symbol}</span>
      <span className="col-span-3 text-[#ff8c00]/60 text-[10px] uppercase">{label}</span>
      <div className="col-span-5">
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1 appearance-none bg-[#2a1800] rounded accent-[#ff8c00]"
          style={{ accentColor: "#ff8c00" }}
        />
      </div>
      <span className="col-span-3 text-right text-[#ffeedd] font-bold tabular-nums">{fmt(value)}</span>
    </div>
  );
}

interface GreekCellProps { symbol: string; name: string; call: number; put?: number; color: string; decimals?: number }

function GreekCell({ symbol, name, call, put, color, decimals = 4 }: GreekCellProps) {
  const f = (v: number) => v.toFixed(decimals);
  return (
    <div className="border border-[#2a1800] p-2">
      <div className="flex items-center gap-1 mb-1">
        <span className="font-bold text-sm" style={{ color }}>{symbol}</span>
        <span className="text-[#ff8c00]/40 text-[9px] uppercase">{name}</span>
      </div>
      <div className="text-[10px]">
        <div className="flex justify-between">
          <span className="text-[#ff8c00]/50">CALL</span>
          <span style={{ color }} className="font-bold tabular-nums">{f(call)}</span>
        </div>
        {put !== undefined && (
          <div className="flex justify-between">
            <span className="text-[#ff8c00]/50">PUT</span>
            <span className="text-[#ffeedd]/70 tabular-nums">{f(put)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CalculatorScreen() {
  const [S, setS] = useState(100);
  const [K, setK] = useState(100);
  const [T, setT] = useState(0.5);
  const [r, setR] = useState(0.05);
  const [sigma, setSigma] = useState(0.2);

  const res = blackScholes(S, K, T, r, sigma);
  const intrinsic = Math.max(S - K, 0);
  const timeVal = Math.max(res.callPrice - intrinsic, 0);

  return (
    <div className="h-full p-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">

      {/* INPUTS */}
      <div className="flex flex-col gap-2">
        <div className="bb-panel">
          <div className="bb-header">OPTIONS ANALYTICS — BLACK-SCHOLES-MERTON &lt;F4&gt;</div>
          <div className="px-3 py-2">
            <SliderRow symbol="S" label="Spot Price"     value={S}     min={50}   max={200}  step={0.5}   fmt={(v) => `$${v.toFixed(2)}`}          onChange={setS} />
            <SliderRow symbol="K" label="Strike Price"   value={K}     min={50}   max={200}  step={0.5}   fmt={(v) => `$${v.toFixed(2)}`}          onChange={setK} />
            <SliderRow symbol="T" label="Time (years)"   value={T}     min={0.02} max={2}    step={0.01}  fmt={(v) => `${v.toFixed(2)}y`}          onChange={setT} />
            <SliderRow symbol="r" label="Risk-free Rate" value={r}     min={0}    max={0.15} step={0.001} fmt={(v) => `${(v*100).toFixed(2)}%`}    onChange={setR} />
            <SliderRow symbol="σ" label="Volatility"     value={sigma} min={0.01} max={1}    step={0.01}  fmt={(v) => `${(v*100).toFixed(0)}% IV`} onChange={setSigma} />
          </div>
        </div>

        <div className="bb-panel">
          <div className="bb-header">INTERMEDIATES</div>
          <div className="px-3 py-2 grid grid-cols-2 gap-x-6 gap-y-1 text-[10px]">
            {[
              ["d₁", res.d1.toFixed(5)],
              ["d₂", res.d2.toFixed(5)],
              ["N(d₁)", (res.deltaCall).toFixed(5)],
              ["N(d₂)", (res.deltaCall - res.gamma * S * sigma * Math.sqrt(T)).toFixed(5)],
              ["σ√T",   (sigma * Math.sqrt(T)).toFixed(5)],
              ["e⁻ʳᵀ",  (Math.exp(-r * T)).toFixed(5)],
              ["K·e⁻ʳᵀ", (K * Math.exp(-r * T)).toFixed(4)],
              ["Intrinsic", `$${intrinsic.toFixed(2)}`],
              ["Time Value", `$${timeVal.toFixed(2)}`],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between border-b border-[#1a0f04] pb-0.5">
                <span className="text-[#ff8c00]/50 font-mono">{label}</span>
                <span className="text-[#ffeedd] tabular-nums">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* OUTPUTS */}
      <div className="flex flex-col gap-2">
        <div className="bb-panel">
          <div className="bb-header">OPTION PRICES</div>
          <div className="p-3 grid grid-cols-2 gap-3">
            <div className="border border-[#ff8c00]/40 bg-[#ff8c00]/5 p-3 text-center">
              <div className="text-[9px] text-[#ff8c00]/60 mb-1">CALL PRICE</div>
              <div className="text-2xl font-bold text-[#ff8c00] tabular-nums">${res.callPrice.toFixed(2)}</div>
            </div>
            <div className="border border-[#2a1800] p-3 text-center">
              <div className="text-[9px] text-[#ff8c00]/60 mb-1">PUT PRICE</div>
              <div className="text-2xl font-bold text-[#ffeedd] tabular-nums">${res.putPrice.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="bb-panel flex-1">
          <div className="bb-header">GREEKS — LIVE SENSITIVITIES</div>
          <div className="p-2 grid grid-cols-2 gap-2">
            <GreekCell symbol="Δ" name="Delta"     call={res.deltaCall} put={res.deltaPut}   color="#ff8c00" />
            <GreekCell symbol="Γ" name="Gamma"     call={res.gamma}                          color="#ffcc00" decimals={5} />
            <GreekCell symbol="θ" name="Theta/day" call={res.thetaCall} put={res.thetaPut}   color="#ff6600" />
            <GreekCell symbol="ν" name="Vega/1%"   call={res.vega}                           color="#00cc44" />
            <GreekCell symbol="ρ" name="Rho/1%"    call={res.rhoCall}   put={res.rhoPut}     color="#88ccff" />
          </div>
          <div className="px-3 pb-2 text-[9px] text-[#ff8c00]/30">
            FORMULA IDENTICAL TO C++ OPTIONS PRICING ENGINE &nbsp;|&nbsp; UPDATES IN REAL-TIME
          </div>
        </div>

        <div className="bb-panel">
          <div className="bb-header">BSM FORMULA REFERENCE</div>
          <div className="p-2 text-[9px] text-[#ff8c00]/60 space-y-0.5 font-mono">
            <div>C = S·N(d₁) − K·e⁻ʳᵀ·N(d₂)</div>
            <div>P = K·e⁻ʳᵀ·N(−d₂) − S·N(−d₁)</div>
            <div>d₁ = [ln(S/K) + (r + σ²/2)·T] / σ√T</div>
            <div>d₂ = d₁ − σ√T</div>
          </div>
        </div>
      </div>
    </div>
  );
}
