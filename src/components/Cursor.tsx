"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Cursor() {
  const mx = useMotionValue(-200), my = useMotionValue(-200);
  const rx = useSpring(mx, { stiffness: 160, damping: 18, mass: 0.5 });
  const ry = useSpring(my, { stiffness: 160, damping: 18, mass: 0.5 });
  const dx = useSpring(mx, { stiffness: 1200, damping: 40 });
  const dy = useSpring(my, { stiffness: 1200, damping: 40 });
  const rl = useTransform(rx, v => v - 16), rt = useTransform(ry, v => v - 16);
  const dl = useTransform(dx, v => v - 3),  dt = useTransform(dy, v => v - 3);

  useEffect(() => {
    const m = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [mx, my]);

  return (
    <div className="hidden md:block pointer-events-none">
      <motion.div className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400/40 z-[9999]"
        style={{ left: rl, top: rt }} />
      <motion.div className="fixed top-0 left-0 w-[7px] h-[7px] rounded-full bg-cyan-400/90 z-[9999]"
        style={{ left: dl, top: dt }} />
    </div>
  );
}
