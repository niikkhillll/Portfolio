"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ResumeButtons() {
  const onPrint = () => {
    if (typeof window !== "undefined") window.print();
  };
  return (
    <div className="flex flex-wrap gap-3 text-sm">
      <a href="/resume" className={cn(buttonVariants({ variant: "outline" }))}>View Resume</a>
      <Button onClick={onPrint}>Print</Button>
    </div>
  );
}
