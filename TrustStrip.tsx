"use client";

import { motion } from "framer-motion";
import { BadgeCheck, FlaskConical, Code2, ShieldCheck } from "lucide-react";

const ITEMS = [
  { icon: BadgeCheck, label: "Real pretrained AI models" },
  { icon: FlaskConical, label: "Real objective metrics (PESQ / STOI / SNR)" },
  { icon: ShieldCheck, label: "No fabricated or simulated results" },
  { icon: Code2, label: "Open source" },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-border/60 bg-muted/40">
      <div className="container flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-8">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <item.icon className="size-4 text-brand-indigo" />
            {item.label}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
