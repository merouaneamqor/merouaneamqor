"use client";

import { useEffect, useState } from "react";

const chapters = [
  { label: "Work",       href: "#work" },
  { label: "About",      href: "#about" },
  { label: "Services",   href: "#services" },
  { label: "Skills",     href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact" },
];

export default function ChapterRail() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = chapters
      .map((c) => document.querySelector(c.href) as HTMLElement | null)
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          const id = (topmost.target as HTMLElement).id;
          if (id) setActive("#" + id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter navigation"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col gap-3"
    >
      {chapters.map((c) => {
        const isActive = active === c.href;
        return (
          <a
            key={c.href}
            href={c.href}
            className="group flex items-center justify-end gap-2"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className="label-hand text-sm opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
              style={{
                color: isActive ? "var(--accent)" : "var(--text-muted)",
                opacity: isActive ? 1 : undefined,
                transform: isActive ? "translateX(0)" : undefined,
              }}
            >
              {c.label}
            </span>
            <span
              className="block rounded-full transition-all duration-200"
              style={{
                width: isActive ? 10 : 6,
                height: isActive ? 10 : 6,
                background: isActive ? "var(--accent)" : "var(--border-strong)",
                boxShadow: isActive ? "0 0 0 3px var(--accent-dim)" : "none",
              }}
            />
          </a>
        );
      })}
    </nav>
  );
}
