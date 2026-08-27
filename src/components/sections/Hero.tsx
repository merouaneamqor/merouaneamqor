"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reduce = useReducedMotion();

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="relative flex flex-col justify-center overflow-x-clip min-h-screen md:min-h-[88vh]">
      <div className="site-container relative z-10 pt-28 pb-16 sm:py-24">
        <div className="mx-auto w-full max-w-4xl flex flex-col items-center text-center">

          <motion.div {...enter(0)} className="mb-6 sm:mb-8">
            <div className="portrait-ring">
              <Image
                src="/avatar.jpg"
                alt="Merouane Amqor"
                width={176}
                height={176}
                priority
                className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full object-cover object-[center_18%]"
              />
            </div>
            <p
              className="font-hand text-base sm:text-lg mt-2 sm:mt-3"
              style={{ color: "var(--accent)", transform: "rotate(-4deg)" }}
            >
              hi — I&apos;m Merouane
            </p>
          </motion.div>

          <motion.h1
            {...enter(0.08)}
            className="font-hand font-bold leading-[1.18] tracking-tight text-[2rem] sm:text-[3rem] md:text-[4rem] lg:text-[4.75rem]"
            style={{ color: "var(--ink)" }}
          >
            I build &amp; ship <span className="marker-circle">SaaS</span> products
            <br className="hidden sm:block" />
            {" "}
            <span className="marker-hl">designed to make a difference</span>.
          </motion.h1>

          <motion.p
            {...enter(0.16)}
            className="font-hand font-semibold leading-snug mt-4 sm:mt-6 text-xl sm:text-2xl md:text-[2rem] max-w-xl"
            style={{ color: "var(--ink)" }}
          >
            Rails, Next.js &amp; AI — simple, senior, and{" "}
            <span className="marker-ul">fast</span> !
          </motion.p>

          <motion.div {...enter(0.24)} className="relative mt-8 sm:mt-10 w-full">
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 w-full max-w-md sm:max-w-none mx-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold btn-accent w-full sm:w-auto"
              >
                Start a Project — {"it's"} free to chat
              </a>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold btn-ghost w-full sm:w-auto"
              >
                View Case Studies
              </a>
            </div>

            <p
              className="md:hidden font-hand text-lg leading-tight mt-5"
              style={{ color: "var(--accent)" }}
            >
              &lt; 24h reply · open to NEW projects
            </p>

            <div
              className="hidden md:block absolute left-full top-full ml-4 -mt-2 pointer-events-none"
              aria-hidden="true"
            >
              <svg width="34" height="30" viewBox="0 0 34 30" fill="none" className="ml-2">
                <path
                  d="M6 2 C10 14, 18 22, 30 26 M30 26 L22 25 M30 26 L26 19"
                  stroke="var(--accent)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p
                className="font-hand text-xl leading-tight whitespace-nowrap mt-1"
                style={{ color: "var(--accent)", transform: "rotate(-6deg)" }}
              >
                &lt; 24h reply
                <br />
                open to NEW projects
              </p>
            </div>
          </motion.div>

        </div>
      </div>

      <svg className="hero-wave" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,32 C240,56 480,8 720,28 C960,48 1200,56 1440,24 L1440,64 L0,64 Z"
          fill="var(--bg-card-alt)"
        />
      </svg>
    </section>
  );
}
