"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import HeroVisual from "./HeroVisual";

const GITHUB_URL = "https://github.com/emmanuelokocha1234-commits/mophins";

export default function Hero() {
  return (
    <section className="container grid gap-16 py-20 md:grid-cols-2 md:items-center md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-6"
      >
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          Real pretrained AI models · no fabricated results
        </span>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          AI Recording <span className="gradient-text">Enhancement</span> Studio
        </h1>

        <p className="max-w-lg text-balance text-lg text-muted-foreground">
          Record or upload audio, run it through real pretrained AI models or
          traditional DSP algorithms, and compare the result with objective
          quality metrics — SNR, PESQ, and STOI.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/studio" className={buttonVariants({ size: "lg" })}>
            Start Enhancing <ArrowRight className="size-4" />
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            <Code2 className="size-4" /> View on GitHub
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <HeroVisual />
      </motion.div>
    </section>
  );
}
