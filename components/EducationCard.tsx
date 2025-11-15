"use client";

import Image from "next/image";

type Detail = {
  label?: string;
  value: string;
};

export default function EducationCard({
  logoSrc,
  alt,
  title,
  subtitle,
  details,
}: {
  logoSrc: string;
  alt: string;
  title: string;
  subtitle?: string;
  details: Detail[];
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-lg focus-within:shadow-lg"
      tabIndex={0}
      aria-label={`${title} education card`}
    >
      <div className="flex aspect-[4/3] items-center justify-center p-8 transition-transform duration-300 group-hover:-translate-y-0.5 group-focus-within:-translate-y-0.5">
        <Image
          src={logoSrc}
          alt={alt}
          width={240}
          height={240}
          className="h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-95 group-focus-within:scale-95 sm:h-36 md:h-40"
          priority
        />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background/95 via-background/60 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
        <div className="pointer-events-auto space-y-2 p-4 transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0">
          <div className="space-y-1">
            <h3 className="text-base font-semibold leading-tight">{title}</h3>
            {subtitle ? (
              <p className="text-sm text-[var(--secondary)]">{subtitle}</p>
            ) : null}
          </div>
          <ul className="grid gap-1 text-sm text-[var(--secondary)]">
            {details.map((d, i) => (
              <li key={i} className="flex gap-2">
                {d.label ? (
                  <span className="min-w-20 shrink-0 font-medium text-foreground/80">{d.label}:</span>
                ) : null}
                <span className="">{d.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
