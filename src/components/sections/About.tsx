"use client";

import { useState } from "react";
import Image from "next/image";
import { values, helps, languages } from "@/data/about";
import SectionReveal from "@/components/ui/SectionReveal";

const ICONS: Record<string, React.ReactNode> = {
  target: <svg className="w-5 h-5" style={{ color: "var(--accent)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></svg>,
  layers: <svg className="w-5 h-5" style={{ color: "var(--accent)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>,
  cpu:    <svg className="w-5 h-5" style={{ color: "var(--accent)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><rect x="7" y="7" width="10" height="10" rx="1" /><path strokeLinecap="round" d="M9 7V4M12 7V4M15 7V4M9 20v-3M12 20v-3M15 20v-3M7 9H4M7 12H4M7 15H4M20 9h-3M20 12h-3M20 15h-3" /></svg>,
  bolt:   <svg className="w-5 h-5" style={{ color: "var(--accent)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
};

export default function About() {
  const [openValue, setOpenValue] = useState<string | null>(null);

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-x-0 top-0 h-px section-rule" />

      <div className="site-container">
        <SectionReveal>
          <div className="grid lg:grid-cols-[1fr_min(27.5rem,100%)] gap-8 lg:gap-14 items-start">

            <div className="order-2 lg:order-1 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <span
                  className="self-start label-hand px-2.5 py-1 rounded"
                  style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
                >
                  Engineering Profile
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold leading-snug" style={{ color: "var(--text)" }}>
                  Senior engineer who<br />
                  <span className="marker-ul">owns the outcome</span>
                </h2>
                <p className="text-base leading-relaxed max-w-lg" style={{ color: "var(--text-muted)" }}>
                  R&D Engineering Lead at <span style={{ color: "var(--text)", fontWeight: 600 }}>Cegid</span> · 700k+ businesses · 8+ yrs shipping SaaS, growth platforms, and AI systems.
                  I scope, architect, and deliver — full stack, no hand-holding.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <p
                  className="label-hand mb-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  What I deliver
                </p>
                {helps.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full shrink-0" style={{ background: "var(--accent)" }} />
                    <span className="text-sm" style={{ color: "var(--text-muted)" }}>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 flex-wrap pt-1">
                <a href="#contact" className="px-5 py-2.5 text-white text-sm font-semibold rounded-xl transition-colors btn-accent">
                  Work with me →
                </a>
                <a
                  href="https://linkedin.com/in/merouaneamqor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-sm font-medium rounded-xl transition-colors"
                  style={{ border: "1px solid var(--border-strong)", color: "var(--text-muted)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLElement).style.color = "var(--accent)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex flex-col gap-3">
              <figure className="photo-polaroid relative mb-2">
                <Image
                  src="/avatar.jpg"
                  alt="Merouane Amqor at his desk in Casablanca"
                  width={880}
                  height={1100}
                  className="w-full h-auto rounded-sm"
                />
                <figcaption
                  className="absolute bottom-2 left-0 right-0 text-center font-hand text-xl"
                  style={{ color: "var(--accent)" }}
                >
                  that&apos;s me — Casablanca
                </figcaption>
              </figure>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {values.map((v) => {
                  const isOpen = openValue === v.title;
                  return (
                    <button
                      key={v.title}
                      type="button"
                      className="group relative text-left rounded-xl px-4 py-4 transition-colors duration-150 min-h-[88px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      style={{
                        background: "var(--bg-card)",
                        border: `1px solid ${isOpen ? "rgba(107,127,59,0.35)" : "var(--border)"}`,
                      }}
                      onClick={() => setOpenValue(isOpen ? null : v.title)}
                      onMouseEnter={() => setOpenValue(v.title)}
                      onMouseLeave={() => setOpenValue(null)}
                      onFocus={() => setOpenValue(v.title)}
                      onBlur={() => setOpenValue(null)}
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 shrink-0">{ICONS[v.icon]}</div>
                        <div className="flex flex-col gap-1 min-w-0">
                          <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{v.title}</p>
                          <p
                            className="text-xs leading-relaxed transition-opacity duration-200"
                            style={{
                              color: "var(--text-muted)",
                              opacity: isOpen ? 1 : 0,
                              maxHeight: isOpen ? 120 : 0,
                              overflow: "hidden",
                            }}
                          >
                            {v.desc}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                className="rounded-xl px-4 py-3 flex items-center gap-4"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
              >
                <span
                  className="label-hand text-[0.95rem] shrink-0"
                  style={{ color: "var(--text-muted)" }}
                >
                  Languages
                </span>
                <div className="flex items-center gap-3 flex-wrap">
                  {languages.map((l) => (
                    <div key={l.lang} className="flex items-center gap-1.5">
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm"
                        style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                      >
                        {l.code}
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{l.lang}</span>
                      <span className="text-[10px]" style={{ color: "var(--border-strong)" }}>·</span>
                      <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{l.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
