import { AudioWaveform, Code2 } from "lucide-react";

import packageJson from "@/package.json";

const GITHUB_URL = "https://github.com/emmanuelokocha1234-commits/mophins";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export default function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <AudioWaveform className="size-4" />
          Mophins · v{packageJson.version}
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href={`${API_BASE_URL}/docs`} target="_blank" rel="noreferrer" className="hover:text-foreground">
            API Docs
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground"
          >
            <Code2 className="size-4" /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
