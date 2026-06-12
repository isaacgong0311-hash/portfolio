"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Cursor() {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  // Ring lags behind for trailing effect
  const rx = useSpring(mx, { stiffness: 160, damping: 18, mass: 0.5 });
  const ry = useSpring(my, { stiffness: 160, damping: 18, mass: 0.5 });
  // Dot snaps instantly
  const dx = useSpring(mx, { stiffness: 1200, damping: 40 });
  const dy = useSpring(my, { stiffness: 1200, damping: 40 });

  const ringLeft = useTransform(rx, (v) => v - 16);
  const ringTop  = useTransform(ry, (v) => v - 16);
  const dotLeft  = useTransform(dx, (v) => v - 3);
  const dotTop   = useTransform(dy, (v) => v - 3);

  useEffect(() => {
    const move = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <div className="hidden md:block pointer-events-none">
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400/35 z-[9999]"
        style={{ left: ringLeft, top: ringTop }}
      />
      <motion.div
        className="fixed top-0 left-0 w-[7px] h-[7px] rounded-full bg-cyan-400/90 z-[9999]"
        style={{ left: dotLeft, top: dotTop }}
      />
    </div>
  );
}
