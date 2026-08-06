"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, SlidersHorizontal } from "lucide-react";

import { listEngines } from "@/lib/api";
import type { EngineInfo } from "@/types/api";
import { Badge } from "@/components/ui/badge";

export default function EngineShowcase() {
  const [engines, setEngines] = useState<EngineInfo[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listEngines()
      .then(setEngines)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load engines"));
  }, []);

  return (
    <section id="engines" className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Our real engine catalog
        </h2>
        <p className="mt-3 text-muted-foreground">
          Fetched live from the backend — the same list the Studio uses.
          Nothing here is invented.
        </p>
      </div>

      {error && (
        <p className="mt-8 text-center text-sm text-destructive">
          Could not load engines: {error}
        </p>
      )}

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {engines.map((engine, i) => (
          <motion.div
            key={engine.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
            whileHover={engine.available ? { y: -4 } : undefined}
            className={`glass rounded-2xl p-6 ${!engine.available ? "opacity-50" : ""}`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`flex size-10 items-center justify-center rounded-xl text-white ${
                  engine.engine_type === "ai"
                    ? "bg-gradient-to-br from-brand-indigo to-brand-violet"
                    : "bg-gradient-to-br from-brand-cyan to-brand-emerald"
                }`}
              >
                {engine.engine_type === "ai" ? (
                  <Cpu className="size-5" />
                ) : (
                  <SlidersHorizontal className="size-5" />
                )}
              </span>
              <Badge variant={engine.available ? "default" : "muted"}>
                {engine.available ? engine.engine_type : "planned"}
              </Badge>
            </div>
            <h3 className="mt-4 font-semibold">{engine.display_name}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{engine.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
