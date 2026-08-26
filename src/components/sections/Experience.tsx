"use client";

import { useState } from "react";
import { experiences } from "@/data/experience";
import SectionReveal from "@/components/ui/SectionReveal";
import Expandable from "@/components/ui/Expandable";

export default function Experience() {
  const [openRoles, setOpenRoles] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    experiences.forEach((e) => { init[e.role] = !!e.current; });
    return init;
  });

  function toggle(role: string) {
    setOpenRoles((prev) => ({ ...prev, [role]: !prev[role] }));
  }

  return (
    <section id="experience" className="py-20 relative">
      <div className="absolute inset-x-0 top-0 h-px section-rule" />

      <div className="site-container">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div className="flex flex-col gap-3">
              <span
                className="self-start label-hand px-2.5 py-1 rounded"
                style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
              >
                Experience
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-snug" style={{ color: "var(--text)" }}>
                IC to Engineering Lead —<br />
                <span className="text-gradient-accent">8 Years of Compounding Depth</span>
              </h2>
            </div>
            <p className="text-sm max-w-xs sm:text-right hidden sm:block" style={{ color: "var(--text-muted)" }}>
              Shipping and scaling — not just seniority.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <div
            className="rounded-xl px-5 py-4 mb-8 flex flex-col sm:flex-row sm:items-center gap-3"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <span
              className="label-hand text-[0.95rem] shrink-0"
              style={{ color: "var(--text-muted)" }}
            >
              Trajectory
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { label: "Full-Stack Developer", active: false },
                null,
                { label: "Senior Full-Stack Engineer", active: true },
                null,
                { label: "R&D Engineering Lead · Cegid", active: true, current: true },
              ].map((s, i) =>
                s === null ? (
                  <svg key={i} className="w-3.5 h-3.5 shrink-0 hidden sm:block" style={{ color: "var(--border-strong)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                ) : (
                  <span
                    key={i}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg"
                    style={{
                      background: s.active ? "var(--accent-dim)" : "var(--bg-card-alt)",
                      color: s.active ? "var(--accent)" : "var(--text-muted)",
                      border: s.current ? "1px solid rgba(107,127,59,0.3)" : "1px solid transparent",
                    }}
                  >
                    {s.label}
                  </span>
                )
              )}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="relative">
            <div className="absolute left-[22px] top-6 bottom-0 w-px hidden md:block" style={{ background: `linear-gradient(to bottom, rgba(107,127,59,0.4), var(--border), transparent)` }} />

            <div className="flex flex-col gap-5">
              {experiences.map((e) => {
                const isOpen = openRoles[e.role];
                const panelId = `exp-panel-${e.role.replace(/\s+/g, "-").toLowerCase()}`;
                return (
                  <div key={e.role} className="relative md:pl-14">
                    <div className="absolute left-3.5 top-5 w-4 h-4 rounded-full border-2 hidden md:flex items-center justify-center" style={{ borderColor: "rgba(107,127,59,0.5)", background: "var(--bg)" }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
                    </div>

                    <div
                      className="rounded-2xl overflow-hidden transition-colors duration-150"
                      style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
                    >
                      <button
                        type="button"
                        className="w-full text-left p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset"
                        onClick={() => toggle(e.role)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                      >
                        <div className="flex flex-wrap justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                              <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>{e.role}</h3>
                              {e.current && (
                                <span
                                  className="label-hand text-[0.9rem] px-1.5 py-0.5 rounded-sm"
                                  style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
                                >
                                  Current
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              <span className="font-medium" style={{ color: "var(--accent)" }}>{e.company}</span>
                              <span style={{ color: "var(--border-strong)" }}>·</span>
                              <span style={{ color: "var(--text-muted)" }}>{e.type}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>{e.period}</span>
                            <svg
                              className="w-4 h-4 transition-transform duration-200"
                              style={{ color: "var(--text-muted)", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                        {!isOpen && (
                          <p className="text-xs mt-2 line-clamp-1" style={{ color: "var(--text-muted)" }}>{e.desc}</p>
                        )}
                      </button>

                      <Expandable open={isOpen} id={panelId}>
                        <div className="px-5 pb-5">
                          <p className="text-xs mb-4 leading-relaxed" style={{ color: "var(--text-muted)" }}>{e.desc}</p>

                          <div className="mb-3">
                            <p
                              className="label-hand text-[0.95rem] mb-2"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {e.current ? "Responsibilities" : "Contributions"}
                            </p>
                            <ul className="grid sm:grid-cols-2 gap-1.5">
                              {e.responsibilities.map((r) => (
                                <li key={r} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                                  <span className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: "var(--accent)" }} />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                            {e.tech.map((t) => (
                              <span key={t} className="px-2 py-0.5 text-[10px] rounded border" style={{ color: "var(--text-muted)", background: "var(--bg-card-alt)", borderColor: "var(--border)" }}>
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Expandable>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 px-4 py-3 rounded-xl text-center" style={{ background: "var(--bg-card-alt)", border: "1px solid var(--border)" }}>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Full timeline & references on request ·{" "}
              <a href="https://linkedin.com/in/merouane-amqor" target="_blank" rel="noopener noreferrer" className="transition-colors hover:underline" style={{ color: "var(--accent)" }}>
                Verify on LinkedIn →
              </a>
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
