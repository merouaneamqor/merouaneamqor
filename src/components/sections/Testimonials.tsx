"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonials, testimonialStats } from "@/data/testimonials";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const reduce = useReducedMotion();
  const t = testimonials[index];

  const goTo = useCallback((nextIdx: number, dir: 1 | -1) => {
    setDirection(dir);
    setIndex(nextIdx);
  }, []);

  const prev = () =>
    goTo((index - 1 + testimonials.length) % testimonials.length, -1);
  const next = () =>
    goTo((index + 1) % testimonials.length, 1);

  const jumpTo = (i: number) => {
    if (i === index) return;
    const len = testimonials.length;
    const forward = (i - index + len) % len;
    const backward = (index - i + len) % len;
    goTo(i, forward <= backward ? 1 : -1);
  };

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="absolute inset-x-0 top-0 h-px section-rule" />

      <div className="site-container relative">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div className="flex flex-col gap-3">
              <span
                className="self-start label-hand px-2.5 py-1 rounded"
                style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(107,127,59,0.2)" }}
              >
                Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-snug" style={{ color: "var(--text)" }}>
                What CTOs & Founders<br />
                <span className="text-gradient-accent">Say After Shipping Together</span>
              </h2>
            </div>
            <p className="text-sm max-w-xs sm:text-right hidden sm:block" style={{ color: "var(--text-muted)" }}>
              Engineering leaders who brought me in for the hard problems.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div
            className="rounded-2xl p-6 sm:p-8 mb-4 relative overflow-hidden"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="flex gap-0.5 mb-5">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>

            <div className="relative min-h-[140px] sm:min-h-[120px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={t.name}
                  custom={direction}
                  initial={reduce ? false : { opacity: 0, x: direction >= 0 ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: direction >= 0 ? -24 : 24 }}
                  transition={{ duration: 0.3 }}
                  className="text-base sm:text-lg leading-relaxed absolute inset-0"
                  style={{ color: "var(--text-muted)" }}
                >
                  “{t.quote}”
                </motion.blockquote>
              </AnimatePresence>
              {/* Spacer for absolute quote height */}
              <p className="text-base sm:text-lg leading-relaxed invisible" aria-hidden="true">
                “{t.quote}”
              </p>
            </div>

            <div className="mt-6 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderTop: "1px solid var(--border)" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: "var(--accent)" }}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{t.role} · {t.company}</p>
                  <p className="text-[10px]" style={{ color: "var(--text-muted)", opacity: 0.6 }}>{t.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="w-9 h-9 rounded-lg flex items-center justify-center border transition-colors"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Go to testimonial ${i + 1}`}
                      onClick={() => jumpTo(i)}
                      className="rounded-full transition-all"
                      style={{
                        width: i === index ? 18 : 6,
                        height: 6,
                        background: i === index ? "var(--accent)" : "var(--border-strong)",
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="w-9 h-9 rounded-lg flex items-center justify-center border transition-colors"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-6"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            {testimonialStats.map((s) => (
              <div key={s.l} className="text-center">
                <p className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>{s.v}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{s.l}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
