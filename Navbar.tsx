"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AudioWaveform, Code2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#engines", label: "AI Models" },
];

const GITHUB_URL = "https://github.com/emmanuelokocha1234-commits/mophins";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "glass shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-indigo to-brand-violet text-white">
            <AudioWaveform className="size-4" />
          </span>
          Mophins
        </Link>

        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-foreground">
              {link.label}
            </a>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition hover:text-foreground"
          >
            <Code2 className="size-4" /> GitHub
          </a>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/studio" className={buttonVariants({ size: "sm" })}>
            Open Studio
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
