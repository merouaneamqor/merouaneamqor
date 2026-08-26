"use client";

import { useState } from "react";
import { skillGroups as groups, tools } from "@/data/skills";
import SectionReveal from "@/components/ui/SectionReveal";

const chipColors: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/25",
  indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/25",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/25",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/25",
};

export default function Skills() {
  const [activeCat, setActiveCat] = useState(0);
  const active = groups[activeCat];

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-x-0 top-0 h-px section-rule" />

      <div className="site-container">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div className="flex flex-col gap-3">
              <span
                className="self-start label-hand px-2.5 py-1 rounded"
                style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
              >
                Skills & Tech Stack
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-snug" style={{ color: "var(--text)" }}>
                Production-Grade Depth,<br />
                <span className="text-gradient-accent">Every Layer of the Stack</span>
              </h2>
            </div>
            <p className="text-sm max-w-xs sm:text-right hidden sm:block" style={{ color: "var(--text-muted)" }}>
              8+ yrs production reps — UI, APIs, infra, LLMs, and leadership.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div
            className="rounded-2xl p-5 sm:p-6 mb-4"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div
              role="tablist"
              aria-label="Skill categories"
              className="flex flex-wrap gap-2 mb-6"
            >
              {groups.map((g, i) => {
                const isActive = activeCat === i;
                return (
                  <button
                    key={g.cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCat(i)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                    style={{
                      background: isActive ? "var(--accent-dim)" : "var(--bg-card-alt)",
                      color: isActive ? "var(--accent)" : "var(--text-muted)",
                      border: `1px solid ${isActive ? "rgba(107,127,59,0.3)" : "var(--border)"}`,
                    }}
                  >
                    {g.cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 min-h-[88px]">
              {active.skills.map((s) => (
                <span
                  key={s.n}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium border ${chipColors[active.color]}`}
                >
                  {s.n}
                  <span className="text-[10px] tabular-nums opacity-70" style={{  }}>
                    {s.v}%
                  </span>
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12}>
          <div
            className="rounded-2xl p-5"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className="label-hand text-[0.95rem] px-2 py-0.5 rounded-sm"
                style={{ background: "var(--bg-card-alt)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
              >
                Full Ecosystem
              </span>
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>40+ tools</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs rounded-lg border cursor-default transition-colors duration-150"
                  style={{ color: "var(--text-muted)", background: "var(--bg-card-alt)", borderColor: "var(--border)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(107,127,59,0.3)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
