"use client";

import { useState } from "react";

type TabKey = "profile" | "impact";

export function HeroSpecCard() {
  const [tab, setTab] = useState<TabKey>("profile");

  return (
    <div className="surface-card overflow-hidden rounded-2xl shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/60 dark:bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/60 dark:bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/60 dark:bg-zinc-600" />
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[var(--bg)] p-0.5 border border-[var(--border)]">
          <button
            type="button"
            onClick={() => setTab("profile")}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              tab === "profile"
                ? "bg-[var(--bg-subtle)] text-[var(--fg)]"
                : "text-[var(--fg-subtle)] hover:text-[var(--fg)]"
            }`}
          >
            profile.ts
          </button>
          <button
            type="button"
            onClick={() => setTab("impact")}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              tab === "impact"
                ? "bg-[var(--bg-subtle)] text-[var(--fg)]"
                : "text-[var(--fg-subtle)] hover:text-[var(--fg)]"
            }`}
          >
            impact.json
          </button>
        </div>
      </div>

      <div className="p-5 font-mono text-[12.5px] leading-6 sm:p-6">
        {tab === "profile" ? (
          <pre className="overflow-x-auto text-[var(--fg-muted)]">
            <code>
              <span className="text-[var(--accent)]">const</span>{" "}
              <span className="text-[var(--fg)]">engineer</span> = {"{\n"}
              {"  "}name: <span className="text-[var(--fg)]">&quot;Jay Kumar Sahu&quot;</span>,{"\n"}
              {"  "}role: <span className="text-[var(--fg)]">&quot;Senior Software Engineer&quot;</span>,{"\n"}
              {"  "}location: <span className="text-[var(--fg)]">&quot;Raipur, India&quot;</span>,{"\n"}
              {"  "}experience: <span className="text-[var(--fg)]">&quot;4+ years&quot;</span>,{"\n"}
              {"  "}focus: [{"\n"}
              {"    "}<span className="text-[var(--fg)]">&quot;Next.js &amp; React Architecture&quot;</span>,{"\n"}
              {"    "}<span className="text-[var(--fg)]">&quot;Agentic AI &amp; LangGraph&quot;</span>,{"\n"}
              {"    "}<span className="text-[var(--fg)]">&quot;RAG &amp; Meilisearch&quot;</span>,{"\n"}
              {"  "}],{"\n"}
              {"  "}clouds: [<span className="text-[var(--fg)]">&quot;AWS&quot;</span>, <span className="text-[var(--fg)]">&quot;GCP&quot;</span>, <span className="text-[var(--fg)]">&quot;Azure&quot;</span>],{"\n"}
              {"  "}openToWork: <span className="text-[var(--accent)]">true</span>,{"\n"}
              {"};"}
            </code>
          </pre>
        ) : (
          <pre className="overflow-x-auto text-[var(--fg-muted)]">
            <code>
              {"{\n"}
              {"  "}<span className="text-[var(--fg)]">&quot;lcpReduction&quot;</span>: <span className="text-[var(--accent)]">&quot;50%&quot;</span>,{"\n"}
              {"  "}<span className="text-[var(--fg)]">&quot;legacyUiRefactored&quot;</span>: <span className="text-[var(--accent)]">&quot;70%+&quot;</span>,{"\n"}
              {"  "}<span className="text-[var(--fg)]">&quot;searchLatency&quot;</span>: <span className="text-[var(--accent)]">&quot;&lt;1ms&quot;</span>,{"\n"}
              {"  "}<span className="text-[var(--fg)]">&quot;seoTrafficGrowth&quot;</span>: <span className="text-[var(--accent)]">&quot;+18%&quot;</span>,{"\n"}
              {"  "}<span className="text-[var(--fg)]">&quot;keyPlatforms&quot;</span>: [{"\n"}
              {"    "}<span className="text-[var(--fg)]">&quot;Accubate&quot;</span>,{"\n"}
              {"    "}<span className="text-[var(--fg)]">&quot;Kataalyst&quot;</span>,{"\n"}
              {"    "}<span className="text-[var(--fg)]">&quot;Oblic&quot;</span>{"\n"}
              {"  "}],{"\n"}
              {"  "}<span className="text-[var(--fg)]">&quot;education&quot;</span>: <span className="text-[var(--fg)]">&quot;B.Tech · IIIT Naya Raipur&quot;</span>{"\n"}
              {"}"}
            </code>
          </pre>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-[11px] text-[var(--fg-subtle)]">
          <span className="flex items-center gap-2">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
            Ready for high-impact engineering teams
          </span>
          <span>TS 5 · Next 16</span>
        </div>
      </div>
    </div>
  );
}
