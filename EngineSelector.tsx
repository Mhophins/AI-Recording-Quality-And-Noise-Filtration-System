"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, SlidersHorizontal } from "lucide-react";

import { listEngines } from "@/lib/api";
import type { EngineInfo } from "@/types/api";
import { Badge } from "@/components/ui/badge";

interface EngineSelectorProps {
  selectedEngineId: string | null;
  onSelect: (engineId: string) => void;
}

export default function EngineSelector({
  selectedEngineId,
  onSelect,
}: EngineSelectorProps) {
  const [engines, setEngines] = useState<EngineInfo[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listEngines()
      .then(setEngines)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load engines"));
  }, []);

  if (error) {
    return <p className="text-sm text-destructive">Could not load engines: {error}</p>;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {engines.map((engine, i) => {
        const isSelected = selectedEngineId === engine.id;
        return (
          <motion.button
            key={engine.id}
            type="button"
            disabled={!engine.available}
            onClick={() => engine.available && onSelect(engine.id)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            whileHover={engine.available ? { y: -3 } : undefined}
            className={`glass flex flex-col gap-1.5 rounded-2xl border p-4 text-left transition-colors ${
              !engine.available
                ? "cursor-not-allowed opacity-50"
                : isSelected
                  ? "border-brand-indigo ring-2 ring-brand-indigo/40"
                  : "border-border hover:border-brand-indigo/50"
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span
                className={`flex size-7 items-center justify-center rounded-lg text-white ${
                  !engine.available
                    ? "bg-muted-foreground/40"
                    : engine.engine_type === "ai"
                      ? "bg-gradient-to-br from-brand-indigo to-brand-violet"
                      : "bg-gradient-to-br from-brand-cyan to-brand-emerald"
                }`}
              >
                {engine.engine_type === "ai" ? (
                  <Cpu className="size-3.5" />
                ) : (
                  <SlidersHorizontal className="size-3.5" />
                )}
              </span>
              {engine.display_name}
              <Badge variant={engine.available ? "default" : "muted"} className="ml-auto">
                {engine.available ? engine.engine_type : "planned"}
              </Badge>
            </span>
            <span className="text-xs text-muted-foreground">{engine.description}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
