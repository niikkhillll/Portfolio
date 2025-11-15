"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code,
  Database,
  FileCode,
  Leaf,
  Atom,
  Wind,
  Wrench,
  MonitorCog,
  Github,
  Terminal,
  GitBranch,
  Table,
  BarChart3,
  FileSpreadsheet,
  Lightbulb,
  Layers,
  Check,
} from "lucide-react";

function getSkillIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("mongo")) return <Leaf className="h-4 w-4" />;
  if (n.includes("mysql")) return <Database className="h-4 w-4" />;
  if (n.includes("html") || n.includes("css") || n.includes("javascript") || n.includes("java") || n.includes("c++") || n.includes("c/")) return <FileCode className="h-4 w-4" />;
  if (n.includes("python")) return <Code className="h-4 w-4" />;
  if (n.includes("react")) return <Atom className="h-4 w-4" />;
  if (n.includes("tailwind")) return <Wind className="h-4 w-4" />;
  if (n.includes("bootstrap") || n.includes("next")) return <Code className="h-4 w-4" />;
  if (n.includes("sublime") || n.includes("tool")) return <Wrench className="h-4 w-4" />;
  if (n.includes("vscode")) return <MonitorCog className="h-4 w-4" />;
  if (n === "github") return <Github className="h-4 w-4" />;
  if (n.includes("repl")) return <Terminal className="h-4 w-4" />;
  if (n === "git") return <GitBranch className="h-4 w-4" />;
  if (n.includes("pandas") || n.includes("table")) return <Table className="h-4 w-4" />;
  if (n.includes("numpy") || n.includes("matplotlib") || n.includes("power bi")) return <BarChart3 className="h-4 w-4" />;
  if (n.includes("excel")) return <FileSpreadsheet className="h-4 w-4" />;
  if (n.includes("data structures")) return <Layers className="h-4 w-4" />;
  if (n.includes("problem")) return <Lightbulb className="h-4 w-4" />;
  return <Code className="h-4 w-4" />;
}

export default function SkillCard({ title, items }: { title: string; items: string[] }) {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex(null), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <Card className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardContent>
        <h3 className="font-medium">{title}</h3>
        <ul className="mt-2 space-y-1 text-sm text-[var(--secondary)]">
          {items.map((x, i) => (
            <li
              key={i}
              className="group flex items-center gap-2 rounded-md px-2 py-1 transition-colors hover:bg-[var(--tertiary)]/10 focus-within:bg-[var(--tertiary)]/10"
            >
              <button
                type="button"
                onClick={() => handleCopy(x, i)}
                title="Click to copy"
                className="flex w-full items-center gap-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--tertiary)]/60 rounded-md"
              >
                {copiedIndex === i ? <Check className="h-4 w-4 text-green-600" /> : getSkillIcon(x)}
                <span>{x}</span>
              </button>
            </li>
          ))}
        </ul>
        <span aria-live="polite" className="sr-only">
          {copiedIndex !== null ? `${items[copiedIndex]} copied to clipboard` : ""}
        </span>
      </CardContent>
    </Card>
  );
}
