import { CopyButton } from "@/components/copy-button";
import { HeroSpecCard } from "@/components/hero-spec-card";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GraduationCapIcon,
  LayersIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ServerIcon,
  SparklesIcon,
} from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { SkillsSection } from "@/components/skills-section";
import {
  capabilities,
  education,
  experiences,
  metrics,
  profile,
  projects,
} from "@/data/portfolio";

function CapabilityIcon({ icon }: { icon: "layers" | "sparkles" | "server" }) {
  const cls = "h-5 w-5";
  if (icon === "sparkles") return <SparklesIcon className={cls} />;
  if (icon === "server") return <ServerIcon className={cls} />;
  return <LayersIcon className={cls} />;
}

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-full flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-dot-grid relative overflow-hidden border-b border-[var(--border)]">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)" }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)] backdrop-blur-sm">
                  <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <span>{profile.availability}</span>
                </div>

                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-6xl">
                  {profile.name}
                </h1>
                <p className="mt-3 font-mono text-sm font-medium text-[var(--accent)] sm:text-base">
                  {profile.role} &middot; {profile.specialization}
                </p>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
                  {profile.headline} Cutting LCP by 50%, refactoring 70%+ of legacy
                  enterprise UIs, and shipping production RAG &amp; LangGraph workflows
                  with sub-millisecond search.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
                  >
                    <span>Explore Experience</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span>Get in Touch</span>
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[var(--fg-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="h-4 w-4 text-[var(--fg-subtle)]" />
                    {profile.location}
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
                  >
                    <MailIcon className="h-4 w-4 text-[var(--fg-subtle)]" />
                    {profile.email}
                  </a>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
                  >
                    <LinkIcon className="h-4 w-4 text-[var(--fg-subtle)]" />
                    {profile.handle}
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroSpecCard />
              </div>
            </div>
          </div>
        </section>

        {/* Impact Metrics Strip */}
        <section className="border-b border-[var(--border)] bg-[var(--bg-elevated)]/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 divide-y divide-[var(--border)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-8 sm:py-10 ${
                    idx % 2 === 1 ? "border-l border-[var(--border)] pl-5 lg:border-l-0" : "pr-5"
                  } lg:px-8 lg:first:pl-0 lg:last:pr-0`}
                >
                  <p className="font-mono text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--fg)]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--fg-subtle)]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Capabilities */}
        <section id="about" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                  About
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                  Bridging craft, performance &amp; AI systems
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[var(--fg-muted)]">
                  {profile.summary}
                </p>
              </div>

              <div className="grid gap-4 lg:col-span-7">
                {capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="surface-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-start"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <CapabilityIcon icon={cap.icon} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-[var(--fg)]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {cap.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {cap.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section
          id="experience"
          className="border-y border-[var(--border)] bg-[var(--bg-subtle)]/40 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                Career
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                Work Experience
              </h2>
            </div>

            <div className="relative mt-12 space-y-8 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[var(--border)] md:before:left-[185px]">
              {experiences.map((exp, index) => (
                <article
                  key={`${exp.company}-${exp.role}`}
                  className="relative grid gap-4 pl-8 md:grid-cols-[160px_1fr] md:gap-12 md:pl-0"
                >
                  <div className="pt-1 md:text-right">
                    <p className="font-mono text-xs font-medium text-[var(--fg)]">
                      {exp.period}
                    </p>
                    <p className="mt-1 text-xs text-[var(--fg-subtle)]">
                      {exp.location}
                    </p>
                  </div>

                  <span
                    className={`absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] md:left-[179px] ${
                      index === 0 ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="surface-card rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--fg)]">
                          {exp.role}{" "}
                          <span className="font-normal text-[var(--fg-subtle)]">
                            &middot; {exp.type}
                          </span>
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                          {exp.company}
                        </p>
                      </div>
                      {exp.progression && (
                        <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
                          {exp.progression}
                        </span>
                      )}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Platforms & Systems */}
        <section id="work" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                  Selected Work
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                  Platforms &amp; Systems Built
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[var(--fg-muted)]">
                Key enterprise platforms and AI infrastructure architected in production.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="surface-card group flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                        {project.category}
                      </span>
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-right">
                        <p className="font-mono text-sm font-semibold leading-none text-[var(--fg)]">
                          {project.metric}
                        </p>
                        <p className="mt-1 text-[10px] leading-none text-[var(--fg-subtle)]">
                          {project.metricLabel}
                        </p>
                      </div>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--fg)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-[var(--fg-muted)]">
                      {project.details.map((detail) => (
                        <li key={detail} className="flex gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--fg-subtle)]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills (interactive filter) */}
        <div className="border-t border-[var(--border)] bg-[var(--bg-subtle)]/40">
          <SkillsSection />
        </div>

        {/* Education */}
        <section
          id="education"
          className="border-t border-[var(--border)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                Academics
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                Education
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {education.map((edu, idx) => (
                <div
                  key={edu.institution}
                  className={`surface-card flex flex-col justify-between rounded-2xl p-6 ${
                    idx === 0 ? "md:border-[var(--accent)]/40" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <GraduationCapIcon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-[var(--fg-subtle)]">
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold leading-snug text-[var(--fg)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--fg-muted)]">
                      {edu.degree} &middot; {edu.location}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--border)] pt-3">
                    <span className="font-mono text-xs font-semibold text-[var(--fg)]">
                      {edu.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-[var(--border)] bg-[var(--bg-subtle)]/40 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="surface-card overflow-hidden rounded-3xl p-8 sm:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                    Contact
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                    Let&apos;s build something fast and intelligent.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
                    Interested in discussing Senior Frontend, AI Systems, or full-stack
                    engineering opportunities? Reach out directly via email or phone.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
                    >
                      <MailIcon className="h-4 w-4" />
                      <span>Send an Email</span>
                    </a>
                    <a
                      href={profile.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <LinkIcon className="h-4 w-4" />
                      <span>{profile.handle}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="grid gap-3 lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <MailIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[var(--fg-subtle)]">Email</p>
                        <a
                          href={`mailto:${profile.email}`}
                          className="block truncate text-sm font-medium text-[var(--fg)] hover:underline"
                        >
                          {profile.email}
                        </a>
                      </div>
                    </div>
                    <CopyButton value={profile.email} label="email" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <PhoneIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[var(--fg-subtle)]">Phone</p>
                        <a
                          href={`tel:${profile.phone}`}
                          className="block truncate text-sm font-medium text-[var(--fg)] hover:underline"
                        >
                          {profile.phoneDisplay}
                        </a>
                      </div>
                    </div>
                    <CopyButton value={profile.phone} label="phone number" />
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[var(--fg-subtle)]">Location</p>
                      <p className="text-sm font-medium text-[var(--fg)]">
                        {profile.location} (Remote &amp; Hybrid)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[var(--fg-subtle)] sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.</p>
          <a
            href="#top"
            className="font-mono transition-colors hover:text-[var(--fg)]"
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </div>
  );
}
