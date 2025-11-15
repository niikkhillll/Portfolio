"use client";

import React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Check } from "lucide-react";

function parseCert(text: string): { title: string; link?: string } {
  // If the text contains a URL in parentheses, extract it
  const match = text.match(/^(.*)\((https?:\/\/[^)]+)\)\s*$/i);
  if (match) {
    return { title: match[1].trim(), link: match[2] };
  }
  return { title: text };
}

function LogoWithFallback({ provider }: { provider: { name: string; sources: string[] } }) {
  const [idx, setIdx] = React.useState(0);
  const src = provider.sources[idx];
  if (!src) return <Award className="h-5 w-5 text-[var(--tertiary)]" />;
  return (
    <Image
      src={src}
      alt={`${provider.name} logo`}
      width={20}
      height={20}
      className="h-5 w-5 opacity-90"
      onError={() => setIdx((i) => i + 1)}
    />
  );
}

export default function Certificates({ items }: { items: string[] }) {
  const getProvider = (title: string) => {
    const t = title.toLowerCase();
    const build = (file: string, name: string) => ({ name, sources: [`/logos/${file}`] });
    if (t.includes("udemy")) return build("udemy logo.svg", "Udemy");
    if (t.includes("nptel")) return build("nptel logo.svg", "NPTEL");
    if (t.includes("jpmorgan") || t.includes("jpmorgan chase") || t.includes("forage")) return build("forage logo.svg", "Forage");
    return null;
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((raw, i) => {
        const { title, link } = parseCert(raw);
        const provider = getProvider(title);
        const content = (
          <Card key={i} className="h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
            <CardContent className="flex items-center gap-3 pt-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--secondary)]/5">
                {provider ? (
                  <LogoWithFallback provider={provider} />
                ) : (
                  <Award className="h-4 w-4 text-[var(--tertiary)]" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-6 text-[var(--foreground)]">{title}</p>
              </div>
            </CardContent>
          </Card>
        );

        if (link) {
          return (
            <a key={i} href={link} target="_blank" rel="noreferrer" className="group block h-full">
              {content}
            </a>
          );
        }

        return (
          <div key={i} className="h-full">
            {content}
          </div>
        );
      })}
    </div>
  );
}
