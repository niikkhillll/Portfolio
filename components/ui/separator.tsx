import * as React from "react";
import { cn } from "@/lib/utils";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({ orientation = "horizontal", className, ...props }: SeparatorProps) {
  const base = "shrink-0 bg-black/10";
  const styles = orientation === "horizontal" ? "h-px w-full" : "h-full w-px";
  return <div role="separator" className={cn(base, styles, className)} {...props} />;
}
