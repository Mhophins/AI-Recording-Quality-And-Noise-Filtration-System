"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileAudio2, GitCompare, Mic2, Cpu } from "lucide-react";

const STEPS = [
  { icon: Mic2, title: "Record or Upload", description: "Capture audio in the browser or drop in a file." },
  { icon: Cpu, title: "Choose an Engine", description: "Pick a real AI model or the traditional DSP baseline." },
  { icon: FileAudio2, title: "Enhancement Runs", description: "The selected engine processes your audio." },
  { icon: GitCompare, title: "Compare & Download", description: "See before/after, real metrics, and download the result." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
        <p className="mt-3 text-muted-foreground">
          The same four-step flow every time you open the Studio.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-4">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="relative flex flex-col items-center gap-3 text-center"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-indigo to-brand-cyan text-white shadow-lg shadow-brand-indigo/25">
              <step.icon className="size-5" />
            </span>
            <h3 className="font-semibold">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.description}</p>

            {i < STEPS.length - 1 && (
              <ArrowRight className="absolute right-[-28px] top-4 hidden size-5 text-muted-foreground/50 md:block" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
