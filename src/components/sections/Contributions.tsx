"use client";

import { orgs } from "@/data/contributions";
import SectionReveal from "@/components/ui/SectionReveal";

const featured = orgs.filter((o) => o.wordmark);
const community = orgs.filter((o) => !o.wordmark);

const DESCRIPTIONS: Record<string, { metric: string; body: string }> = {
  Cegid: {
    metric: "700k+ businesses",
    body: "Leading R&D engineering teams at Europe's top enterprise SaaS platform — finance, HR & retail verticals.",
  },
  DabaDoc: {
    metric: "MENA-scale platform",
    body: "Built scalable healthcare infrastructure connecting patients with doctors across Africa & MENA.",
  },
  ByteDance: {
    metric: "MENA market entry",
    body: "Established MENA engineering workflows and culturally-adapted productivity systems for regional scale.",
  },
  Solocal: {
    metric: "400k+ French SMBs",
    body: "Shipped digital presence stack — websites, SEO, and local marketing platforms for French businesses.",
  },
};

export default function Contributions() {
  const marquee = [...community, ...community];

  return (
    <section id="work" className="py-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px section-rule" />

      <div className="site-container">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="label-hand px-2.5 py-1 rounded"
                  style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
                >
                  Track Record
                </span>
                <span className="text-xs font-medium label-hand" style={{ color: "var(--text-muted)" }}>
                  8+ yrs · 4 companies · 80+ products
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-snug" style={{ color: "var(--text)" }}>
                Companies &amp; Projects<br />
                <span className="text-gradient-accent">I&apos;ve Shaped</span>
              </h2>
            </div>
            <p className="text-sm max-w-xs text-right hidden sm:block" style={{ color: "var(--text-muted)" }}>
              Enterprise SaaS leadership to open-source contributions across the Rails &amp; JS ecosystem.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {featured.map((org) => {
              const info = DESCRIPTIONS[org.name];
              return (
                <a
                  key={org.name}
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between gap-6 rounded-2xl p-6 overflow-hidden transition-all duration-200"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    boxShadow: "inset 3px 0 0 var(--accent)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(107,127,59,0.35)";
                    (e.currentTarget as HTMLElement).style.background = "var(--bg-card-alt)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.background = "var(--bg-card)";
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={org.logo}
                      alt={org.name}
                      className="h-7 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                    <svg
                      className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: "var(--accent)" }}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span
                      className="self-start label-hand px-2 py-0.5 rounded-sm"
                      style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                    >
                      {org.tag}
                    </span>
                    {info && (
                      <p className="text-[11px] font-semibold" style={{ color: "var(--accent)" }}>{info.metric}</p>
                    )}
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {info?.body ?? ""}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12}>
          <div
            className="rounded-2xl px-6 py-5 overflow-hidden"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span
                className="label-hand text-[0.95rem] px-2 py-0.5 rounded-sm"
                style={{ background: "var(--bg-card-alt)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
              >
                Field Contributions
              </span>
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                {community.length} repositories
              </span>
            </div>

            <div className="relative overflow-hidden group/marquee">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-12 z-10"
                style={{ background: "linear-gradient(90deg, var(--bg-card), transparent)" }}
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-12 z-10"
                style={{ background: "linear-gradient(270deg, var(--bg-card), transparent)" }}
              />
              <div className="flex w-max gap-3 animate-logo-marquee group-hover/marquee:[animation-play-state:paused]">
                {marquee.map((org, i) => (
                  <a
                    key={`${org.name}-${i}`}
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border shrink-0 transition-colors duration-150"
                    style={{ borderColor: "var(--border)", background: "var(--bg-card-alt)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(107,127,59,0.35)";
                      (e.currentTarget as HTMLElement).style.background = "var(--accent-dim)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                      (e.currentTarget as HTMLElement).style.background = "var(--bg-card-alt)";
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={org.logo}
                      alt={org.name}
                      className="w-5 h-5 object-contain shrink-0 grayscale hover:grayscale-0 transition-all duration-200"
                    />
                    <span className="text-[11px] font-medium whitespace-nowrap" style={{ color: "var(--text-muted)" }}>{org.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
