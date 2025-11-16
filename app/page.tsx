import SplineHero from "@/components/SplineHero";
import { profile } from "@/data/profile";
import ResumeButtons from "@/components/ResumeButtons";
import { IconLinkedIn, IconPhone, IconMail, IconGitHub } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import AnimatedTitle from "@/components/AnimatedTitle";
import AnimatedName from "@/components/AnimatedName";
import EducationCard from "@/components/EducationCard";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SkillCard from "@/components/SkillCard";
import { Building2, CalendarRange, MapPin } from "lucide-react";
import Certificates from "@/components/Certificates";
import HobbyMedia from "@/components/HobbyMedia";

export default function Home() {
  return (
    <div id="home" className="space-y-16 hero-gradient relative">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl border border-black/5 bg-[radial-gradient(circle_at_20%_0%,rgba(251,191,36,0.12),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(248,250,252,0.9),#fdf7f0)] px-6 py-12 shadow-[0_18px_60px_rgba(15,23,42,0.08)] lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(251,191,36,0.16),transparent_60%)]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            {/* Left: content */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(251,191,36,0.5)]">
                    Nikhil Kumar Singh
                  </span>
                </h1>
                <p className="text-base font-medium text-amber-100/95">
                  <span className="mr-1">I am</span>
                  <AnimatedTitle
                    className="inline-block text-base font-semibold text-amber-200"
                    items={["Web Developer", "Data Analyst"]}
                    intervalMs={2600}
                  />
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-base">
                <p className="font-medium text-slate-100">
                  I design and build fast, modern web experiences that feel smooth, responsive, and easy to use.
                </p>
                <p className="max-w-xl text-[var(--secondary)]">
                  From front-end interfaces to data-driven insights, I work with Next.js, React, Python, and BI tools to turn ideas into reliable, production-ready applications.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <a
                  href="#projects"
                  className={cn(
                    buttonVariants(),
                    "bg-amber-400/95 text-slate-950 shadow-md shadow-amber-400/40 transition-transform hover:scale-[1.03] hover:bg-amber-300"
                  )}
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "border-amber-400/70 bg-slate-950/40 text-amber-100 transition-transform hover:scale-[1.03] hover:bg-amber-400/10 hover:text-amber-50"
                  )}
                >
                  Contact Me
                </a>
                <ResumeButtons />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="inline-flex items-center gap-0.5">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "group inline-flex items-center gap-2 overflow-hidden border-0 ring-0"
                    )}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm">
                      <Image
                        src="/linkedin.png"
                        alt="LinkedIn"
                        width={28}
                        height={28}
                        className="h-5 w-5 object-contain transition-transform duration-700 ease-in-out group-hover:-rotate-3"
                      />
                    </span>
                    <span
                      className="max-w-0 overflow-hidden text-sm opacity-0 transition-all duration-700 ease-in-out group-hover:max-w-[160px] group-hover:opacity-100 animate-float-water"
                    >
                      LinkedIn
                    </span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "group inline-flex items-center gap-2 overflow-hidden border-0 ring-0"
                    )}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm">
                      <IconGitHub className="h-5 w-5 text-slate-900 transition-transform duration-700 ease-in-out group-hover:-rotate-3" />
                    </span>
                    <span
                      className="max-w-0 overflow-hidden text-sm opacity-0 transition-all duration-700 ease-in-out group-hover:max-w-[160px] group-hover:opacity-100 animate-float-water"
                    >
                      GitHub
                    </span>
                  </a>
                </span>
              </div>
            </div>

            {/* Right: profile photo card */}
            <div className="flex items-center justify-center lg:justify-end">
              <SplineHero />
            </div>
          </div>
        </section>
      </Reveal>

      <div className="h-px bg-gradient-to-r from-[var(--tertiary)] via-[var(--secondary)]/30 to-transparent" />

      {/* About */}
      <Reveal>
        <section id="about" className="space-y-3">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="max-w-3xl text-[var(--secondary)]">
            {profile.summary}
          </p>
        </section>
      </Reveal>

      {/* Education */}
      <Reveal>
        <section id="education" className="space-y-4">
          <h2 className="text-2xl font-semibold">Education</h2>
          {(() => {
            const pu = profile.education.find((e) => e.school === "Parul University");
            const kv = profile.education.filter((e) => e.school === "Kendriya Vidyalaya");
            return (
              <div className="grid gap-5 sm:grid-cols-2">
                <Reveal>
                  <EducationCard
                    logoSrc="/pu.png"
                    alt="Parul University logo"
                    title={pu?.school || "Parul University"}
                    subtitle={pu?.city}
                    details={[
                      pu?.degree ? { label: "Degree", value: pu.degree } : undefined,
                      pu?.start || pu?.end ? { label: "Years", value: `${pu?.start ?? ""}${pu?.start && pu?.end ? " – " : ""}${pu?.end ?? ""}` } : undefined,
                    ].filter(Boolean) as { label?: string; value: string }[]}
                  />
                </Reveal>
                <Reveal delayMs={120}>
                  <EducationCard
                    logoSrc="/kv.png"
                    alt="Kendriya Vidyalaya logo"
                    title="Kendriya Vidyalaya"
                    subtitle={kv[0]?.city}
                    details={kv.map((k) => ({
                      label: k.degree || undefined,
                      value: `${k.start ? `${k.start} – ` : ""}${k.end ?? ""}`,
                    }))}
                  />
                </Reveal>
              </div>
            );
          })()}
        </section>
      </Reveal>

      <div className="h-px bg-gradient-to-r from-[var(--tertiary)] via-[var(--secondary)]/30 to-transparent" />

      {/* Technical Skills */}
      <Reveal>
        <section id="skills" className="space-y-4">
          <h2 className="text-2xl font-semibold">Technical Skills</h2>
          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal><SkillCard title="Languages" items={profile.skills.languages} /></Reveal>
            <Reveal delayMs={80}><SkillCard title="Libraries/Frameworks" items={profile.skills.frameworks} /></Reveal>
            <Reveal delayMs={120}><SkillCard title="Development Tools" items={profile.skills.tools} /></Reveal>
            <Reveal delayMs={160}><SkillCard title="Data Analysis" items={profile.skills.data} /></Reveal>
            <Reveal delayMs={200}><SkillCard title="Other Skills" items={profile.skills.other} /></Reveal>
          </div>
        </section>
      </Reveal>

      {/* Experience */}
      <Reveal>
        <section id="experience" className="space-y-6">
          <h2 className="text-2xl font-semibold">Experience</h2>
          <div className="relative space-y-5 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-[var(--tertiary)]/60 before:via-[var(--secondary)]/20 before:to-transparent">
            {profile.experience.map((x, idx) => (
              <Reveal key={idx} delayMs={idx * 120}>
                <div className="relative pl-6">
                  <span className="absolute left-0 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--tertiary)] ring-4 ring-[var(--white)]" />
                  <Card className="transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                    <CardContent className="flex flex-wrap items-start justify-between gap-3 pt-5">
                      <div className="min-w-0">
                        <h3 className="font-medium leading-6">{x.role}</h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--secondary)]">
                          <span className="inline-flex items-center gap-1"><Building2 className="h-4 w-4" />{x.company}</span>
                          <span className="rounded-full border border-[var(--secondary)]/20 px-2 py-0.5 text-xs">{x.type}</span>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1 text-right text-sm text-[var(--secondary)] sm:flex-row sm:items-center sm:gap-3">
                        <span className="inline-flex items-center gap-1 whitespace-nowrap"><CalendarRange className="h-4 w-4" />{x.start} – {x.end}</span>
                        {x.city && (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap"><MapPin className="h-4 w-4" />{x.city}</span>
                        )}
                      </div>
                    </CardContent>
                    <CardContent className="pt-0">
                      <ul className="space-y-1 pl-1 text-sm text-[var(--secondary)]">
                        {x.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--secondary)]/60" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Projects */}
      <Reveal>
      <section id="projects" className="space-y-6">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {profile.projects.map((p, idx) => (
            <Reveal key={idx} delayMs={idx * 120}><Card>
              <CardContent className="pt-5">
              <h3 className="font-medium">
                {p.link ? (
                  <a className="underline-offset-4 hover:underline" href={p.link} target="_blank">{p.name}</a>
                ) : (
                  p.name
                )}
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--secondary)]">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              </CardContent>
            </Card></Reveal>
          ))}
        </div>
      </section>
      </Reveal>

      {/* Certificates */}
      <Reveal>
        <section id="certificates" className="space-y-4">
          <h2 className="text-2xl font-semibold">Certificates</h2>
          <Certificates items={profile.certificates} />
        </section>
      </Reveal>

      {/* Hobbies */}
      <Reveal>
        <section id="hobbies" className="space-y-4">
          <h2 className="text-2xl font-semibold">Hobbies</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.hobbies.map((h, i) => {
              const lower = h.toLowerCase();
              const base = lower.includes("travel") ? "travel" : "coding";
              return (
                <Card key={i} className="overflow-hidden">
                  <CardContent className="p-0">
                    <HobbyMedia base={base} alt={h} />
                    <div className="p-4 text-sm text-[var(--secondary)]">{h}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Contact */}
      <Reveal>
        <section id="contact" className="space-y-3">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <div className="space-y-1 text-[var(--secondary)]">
            <p className="flex items-center gap-2"><IconPhone className="h-4 w-4" /> {profile.phone}</p>
            <p className="flex items-center gap-2"><IconMail className="h-4 w-4" /> <a className="underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p className="flex items-center gap-2"><IconLinkedIn className="h-4 w-4" /> <a className="underline-offset-4 hover:underline" href={profile.linkedin} target="_blank">{profile.linkedin}</a></p>
            <p className="flex items-center gap-2"><IconGitHub className="h-4 w-4" /> <a className="underline-offset-4 hover:underline" href={profile.github} target="_blank">{profile.github}</a></p>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
