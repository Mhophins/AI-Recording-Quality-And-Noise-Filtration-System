"use client";

import { motion } from "framer-motion";
import { Cpu, Sparkles } from "lucide-react";

const BAR_HEIGHTS = [18, 34, 52, 30, 60, 24, 44, 66, 28, 50, 20, 38, 58, 26, 46];

export default function HeroVisual() {
  return (
    <div className="relative mx-auto flex h-[380px] w-full max-w-md items-center justify-center">
      {/* gradient blobs */}
      <div className="absolute -left-10 -top-10 size-56 rounded-full bg-brand-violet/30 blur-3xl" />
      <div className="absolute -bottom-10 -right-6 size-64 rounded-full bg-brand-cyan/25 blur-3xl" />

      {/* central glass card with waveform */}
      <div className="glow-ring glass relative flex h-56 w-full flex-col justify-center gap-4 rounded-3xl p-6">
        <div className="flex items-end justify-center gap-1.5">
          {BAR_HEIGHTS.map((h, i) => (
            <motion.span
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-brand-indigo to-brand-cyan"
              style={{ height: h }}
              animate={{ scaleY: [1, 1.4, 0.7, 1.2, 1] }}
              transition={{
                duration: 1.6 + (i % 5) * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.05,
              }}
            />
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Live enhancement waveform
        </p>
      </div>

      {/* floating AI chip card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute -left-6 top-4 flex items-center gap-2 rounded-2xl px-4 py-3 shadow-lg"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-indigo to-brand-violet text-white">
          <Cpu className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-medium">MetricGAN+</p>
          <p className="text-muted-foreground">Real inference</p>
        </div>
      </motion.div>

      {/* floating metrics card */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="glass absolute -right-4 bottom-2 flex items-center gap-2 rounded-2xl px-4 py-3 shadow-lg"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand-emerald/15 text-brand-emerald">
          <Sparkles className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-medium">PESQ · STOI · SNR</p>
          <p className="text-muted-foreground">Real computed metrics</p>
        </div>
      </motion.div>
    </div>
  );
}
