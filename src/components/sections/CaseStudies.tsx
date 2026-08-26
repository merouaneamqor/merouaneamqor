"use client";

import { useState } from "react";
import { cases } from "@/data/caseStudies";
import SectionReveal from "@/components/ui/SectionReveal";
import Expandable from "@/components/ui/Expandable";

const colors: Record<string, { badge: string; metric: string }> = {
  cyan:   { badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",       metric: "text-cyan-400" },
  blue:   { badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",       metric: "text-blue-400" },
  indigo: { badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20", metric: "text-indigo-400" },
};

export default function CaseStudies() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex((prev) => (prev === i ? null : i));
  }

  return (
    <section id="case-studies" className="py-20 relative">
      <div className="absolute inset-x-0 top-0 h-px section-rule" />

      <div className="site-container">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div className="flex flex-col gap-3">
              <span
                className="self-start label-hand px-2.5 py-1 rounded"
                style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
              >
                Case Studies
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-snug" style={{ color: "var(--text)" }}>
                Hard Technical Problems,<br />
                <span className="text-gradient-accent">Quantified Business Impact</span>
              </h2>
            </div>
            <p className="text-sm max-w-xs sm:text-right hidden sm:block" style={{ color: "var(--text-muted)" }}>
              Real production problems — decisions, trade-offs, and the metrics after.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div className="flex flex-col gap-4">
            {cases.map((c, i) => {
              const col = colors[c.color];
              const isOpen = openIndex === i;
              const panelId = `case-panel-${i}`;
              const heroMetric = c.metrics[0];

              return (
                <div
                  key={c.title}
                  className="rounded-2xl overflow-hidden transition-colors duration-150"
                  style={{
                    background: "var(--bg-card)",
                    border: `1px solid ${isOpen ? "rgba(107,127,59,0.3)" : "var(--border)"}`,
                  }}
                >
                  <div className="px-5 sm:px-6 py-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${col.badge}`} style={{  }}>
                            {c.label}
                          </span>
                          <span className="text-[10px] font-bold" style={{ color: "var(--border-strong)" }}>
                            #{String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold mb-1" style={{ color: "var(--text)" }}>{c.title}</h3>
                        <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>{c.desc}</p>

                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {c.tech.slice(0, 3).map((t) => (
                            <span key={t} className="px-2 py-0.5 text-[10px] rounded border" style={{ color: "var(--text-muted)", background: "var(--bg-card-alt)", borderColor: "var(--border)" }}>
                              {t}
                            </span>
                          ))}
                          {c.tech.length > 3 && (
                            <span className="px-2 py-0.5 text-[10px] rounded" style={{ color: "var(--text-muted)" }}>
                              +{c.tech.length - 3}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end gap-3 shrink-0">
                        <div className={`rounded-xl px-4 py-3 text-center border min-w-[100px] ${col.badge}`}>
                          <p className={`text-xl font-bold tabular-nums ${col.metric}`}>{heroMetric.v}</p>
                          <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{heroMetric.l}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggle(i)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                          style={{
                            color: "var(--accent)",
                            background: isOpen ? "var(--accent-dim)" : "transparent",
                            border: "1px solid rgba(107,127,59,0.25)",
                          }}
                        >
                          {isOpen ? "Hide story" : "Read the story"}
                          <svg
                            className="w-3.5 h-3.5 transition-transform duration-200"
                            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  <Expandable open={isOpen} id={panelId}>
                    <div className="px-5 sm:px-6 pb-5" style={{ borderTop: "1px solid var(--border)" }}>
                      <div className="pt-5">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                          {c.metrics.map((m) => (
                            <div key={m.l} className={`rounded-xl p-3 text-center border ${col.badge}`}>
                              <p className={`text-lg font-bold tabular-nums ${col.metric}`}>{m.v}</p>
                              <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{m.l}</p>
                            </div>
                          ))}
                        </div>

                        <div className="grid md:grid-cols-2 gap-3 mb-4">
                          <div className="rounded-xl p-4 border" style={{ background: "var(--bg-card-alt)", borderColor: "var(--border)" }}>
                            <p className="label-hand text-[0.95rem] mb-1.5" style={{ color: "var(--text-muted)" }}>Challenge</p>
                            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{c.challenge}</p>
                          </div>
                          <div className="rounded-xl p-4 border" style={{ background: "var(--bg-card-alt)", borderColor: "var(--border)" }}>
                            <p className="label-hand text-[0.95rem] mb-1.5" style={{ color: "var(--text-muted)" }}>Solution</p>
                            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{c.solution}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {c.tech.map((t) => (
                            <span key={t} className="px-2 py-0.5 text-[10px] rounded border" style={{ color: "var(--text-muted)", background: "var(--bg-card-alt)", borderColor: "var(--border)" }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Expandable>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-2.5 text-white font-semibold rounded-xl text-sm btn-accent transition-colors">
              Discuss Your Technical Problem →
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
