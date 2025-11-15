import { profile } from "@/data/profile";

export const metadata = {
  title: "Resume",
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl bg-white p-6 text-black print:p-0">
      <header className="mb-6 border-b pb-4">
        <h1 className="text-3xl font-bold">{profile.name}</h1>
        <p className="text-zinc-700">{profile.title}</p>
        <div className="mt-2 text-sm text-zinc-700">
          <p>{profile.phone} · <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a></p>
          <p><a className="underline" href={profile.linkedin} target="_blank">{profile.linkedin}</a> · <a className="underline" href={profile.github} target="_blank">{profile.github}</a></p>
        </div>
      </header>

      <Section title="Education">
        <div className="space-y-3">
          {profile.education.map((e, idx) => (
            <div key={idx} className="flex items-baseline justify-between gap-3">
              <div>
                <div className="font-medium">{e.school}</div>
                {e.degree && <div className="text-sm text-zinc-700">{e.degree}</div>}
                {e.city && <div className="text-sm text-zinc-700">{e.city}</div>}
              </div>
              <div className="text-sm text-zinc-700">{e.start ? `${e.start} – ` : ""}{e.end || ""}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Technical Skills">
        <Line title="Languages" items={profile.skills.languages} />
        <Line title="Libraries/Frameworks" items={profile.skills.frameworks} />
        <Line title="Development Tools" items={profile.skills.tools} />
        <Line title="Data Analysis" items={profile.skills.data} />
        <Line title="Other Skills" items={profile.skills.other} />
      </Section>

      <Section title="Experience">
        <div className="space-y-4">
          {profile.experience.map((x, idx) => (
            <div key={idx} className="break-inside-avoid">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <div className="font-medium">{x.role}</div>
                  <div className="text-sm text-zinc-700">{x.company} • {x.type}{x.city ? ` • ${x.city}` : ""}</div>
                </div>
                <div className="text-sm text-zinc-700">{x.start} – {x.end}</div>
              </div>
              <ul className="mt-2 list-disc pl-5 text-sm text-zinc-800">
                {x.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="grid gap-3">
          {profile.projects.map((p, idx) => (
            <div key={idx} className="break-inside-avoid">
              <div className="font-medium">{p.name}</div>
              <ul className="mt-1 list-disc pl-5 text-sm text-zinc-800">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Certificates">
        <ul className="list-disc pl-5 text-sm text-zinc-800">
          {profile.certificates.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
      </Section>

      <Section title="Hobbies">
        <p className="text-sm text-zinc-800">{profile.hobbies.join(', ')}</p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5 break-inside-avoid">
      <h2 className="mb-2 border-b pb-1 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Line({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="text-sm text-zinc-800">
      <span className="font-medium">{title}: </span>
      <span>{items.join(', ')}</span>
    </div>
  );
}
