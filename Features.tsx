"use client";

import { motion } from "framer-motion";
import {
  Mic,
  UploadCloud,
  Cpu,
  SlidersHorizontal,
  LineChart,
  Zap,
  AudioWaveform,
  Download,
} from "lucide-react";

const FEATURES = [
  { icon: Mic, title: "Record Audio", description: "Record directly in the browser with pause, resume, and a live waveform." },
  { icon: UploadCloud, title: "Upload Audio", description: "Drag and drop WAV, MP3, FLAC, or OGG files." },
  { icon: Cpu, title: "AI Enhancement", description: "Real pretrained models: MetricGAN+, SepFormer, and Denoiser." },
  { icon: SlidersHorizontal, title: "DSP Noise Reduction", description: "A traditional spectral-gating baseline to compare against AI." },
  { icon: LineChart, title: "Real Objective Metrics", description: "SNR, PESQ, and STOI — or honest signal-level estimates when there's no clean reference." },
  { icon: Zap, title: "Fast Processing", description: "Lightweight engines run in seconds; heavier models are clearly labeled." },
  { icon: AudioWaveform, title: "Waveform Visualization", description: "Before/after waveform and spectrogram comparison." },
  { icon: Download, title: "Download Results", description: "Grab the enhanced audio once processing finishes." },
];

export default function Features() {
  return (
    <section id="features" className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Everything you need to enhance a recording
        </h2>
        <p className="mt-3 text-muted-foreground">
          A focused set of real, working features — no placeholders.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-indigo to-brand-violet text-white">
              <feature.icon className="size-5" />
            </span>
            <h3 className="mt-4 font-semibold">{feature.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
