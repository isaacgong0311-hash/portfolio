"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { blackScholes } from "@/lib/bsm";

interface SliderProps {
  label: string;
  symbol: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}

function Slider({ label, symbol, value, min, max, step, format, onChange }: SliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">
          <span className="font-mono text-cyan-400 mr-1">{symbol}</span>
          {label}
        </span>
        <span className="font-mono text-slate-200">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 rounded-full appearance-none bg-slate-700 accent-cyan-400 cursor-pointer"
      />
    </div>
  );
}

interface GreekRowProps {
  symbol: string;
  name: string;
  callVal: number;
  putVal?: number;
  decimals?: number;
  color?: string;
}

function GreekRow({ symbol, name, callVal, putVal, decimals = 4, color = "text-slate-200" }: GreekRowProps) {
  const fmt = (v: number) => v.toFixed(decimals);
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-slate-800/60">
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm text-cyan-400 w-5">{symbol}</span>
        <span className="text-xs text-slate-500">{name}</span>
      </div>
      <div className="flex gap-6 text-sm font-mono">
        <span className={color}>{fmt(callVal)}</span>
        {putVal !== undefined && (
          <span className="text-slate-500">{fmt(putVal)}</span>
        )}
      </div>
    </div>
  );
}

export default function Calculator() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [S, setS] = useState(100);
  const [K, setK] = useState(100);
  const [T, setT] = useState(0.5);
  const [r, setR] = useState(0.05);
  const [sigma, setSigma] = useState(0.2);

  const res = blackScholes(S, K, T, r, sigma);

  return (
    <section id="calculator" className="py-28 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-cyan-400 text-sm mb-3">04. interactive</p>
          <h2 className="text-4xl font-bold mb-3">Live BSM Calculator</h2>
          <p className="text-slate-400 max-w-xl">
            Real-time options pricing using the exact formula implemented in the C++ engine.
            Adjust the parameters and watch prices and Greeks update instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-800 bg-[#0a0f1e]/60">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-amber-500/60" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
            <span className="ml-3 text-xs text-slate-500 font-mono">black_scholes_calculator.cpp</span>
          </div>

          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {/* Inputs */}
            <div className="p-8 space-y-7">
              <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-6">
                // inputs
              </h3>
              <Slider
                label="Spot Price" symbol="S"
                value={S} min={50} max={200} step={1}
                format={(v) => `$${v.toFixed(0)}`}
                onChange={setS}
              />
              <Slider
                label="Strike Price" symbol="K"
                value={K} min={50} max={200} step={1}
                format={(v) => `$${v.toFixed(0)}`}
                onChange={setK}
              />
              <Slider
                label="Time to Expiry" symbol="T"
                value={T} min={0.01} max={2} step={0.01}
                format={(v) => `${v.toFixed(2)}y`}
                onChange={setT}
              />
              <Slider
                label="Risk-free Rate" symbol="r"
                value={r} min={0} max={0.15} step={0.001}
                format={(v) => `${(v * 100).toFixed(1)}%`}
                onChange={setR}
              />
              <Slider
                label="Volatility (IV)" symbol="σ"
                value={sigma} min={0.01} max={1} step={0.01}
                format={(v) => `${(v * 100).toFixed(0)}%`}
                onChange={setSigma}
              />

              <div className="pt-2 border-t border-slate-800 font-mono text-xs text-slate-600 space-y-1">
                <p>d₁ = {res.d1.toFixed(4)}</p>
                <p>d₂ = {res.d2.toFixed(4)}</p>
              </div>
            </div>

            {/* Outputs */}
            <div className="p-8">
              <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-6">
                // outputs
              </h3>

              {/* Price display */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[#0a1628] border border-cyan-400/20 rounded-xl p-4 text-center">
                  <div className="text-xs font-mono text-slate-500 mb-1">CALL</div>
                  <div className="text-2xl font-bold font-mono text-cyan-400">
                    ${res.callPrice.toFixed(2)}
                  </div>
                </div>
                <div className="bg-[#0a0f1e] border border-slate-700 rounded-xl p-4 text-center">
                  <div className="text-xs font-mono text-slate-500 mb-1">PUT</div>
                  <div className="text-2xl font-bold font-mono text-slate-300">
                    ${res.putPrice.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Greeks */}
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-600 pb-2 border-b border-slate-800 mb-1">
                  <span>GREEK</span>
                  <div className="flex gap-6">
                    <span className="text-cyan-400/60">CALL</span>
                    <span>PUT</span>
                  </div>
                </div>
                <GreekRow symbol="Δ" name="Delta" callVal={res.deltaCall} putVal={res.deltaPut} color="text-cyan-400" />
                <GreekRow symbol="Γ" name="Gamma" callVal={res.gamma} decimals={5} color="text-violet-400" />
                <GreekRow symbol="θ" name="Theta/day" callVal={res.thetaCall} putVal={res.thetaPut} decimals={4} color="text-amber-400" />
                <GreekRow symbol="ν" name="Vega/1%" callVal={res.vega} decimals={4} color="text-emerald-400" />
                <GreekRow symbol="ρ" name="Rho/1%" callVal={res.rhoCall} putVal={res.rhoPut} decimals={4} color="text-pink-400" />
              </div>

              <p className="mt-4 text-xs text-slate-600 font-mono">
                Formula identical to C++ engine implementation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
