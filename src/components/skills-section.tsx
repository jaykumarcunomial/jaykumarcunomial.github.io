"use client";

import { useState } from "react";
import { profile, skillGroups } from "@/data/portfolio";
import { GlobeIcon } from "./icons";

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleGroups =
    activeTab === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeTab);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
              Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
              Skills &amp; Technologies
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                activeTab === "all"
                  ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
            >
              All
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeTab === group.id}
                onClick={() => setActiveTab(group.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === group.id
                    ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <h3 className="text-base font-semibold text-[var(--fg)]">
                  {group.label}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {group.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--fg)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {activeTab === "all" && (
            <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GlobeIcon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--fg)]">
                  Spoken Languages
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                  Effective technical communication across distributed global teams.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {profile.spokenLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--fg)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
