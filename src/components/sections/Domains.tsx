"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Reveal from "@/components/ui/Reveal";
import ScrambleText from "@/components/ui/ScrambleText";
import TypeText from "@/components/ui/TypeText";
import useInView from "@/hooks/useInView";
import useReducedMotion from "@/hooks/useReducedMotion";
import { domains } from "@/data/domains";

const caption = "text-[0.8rem] font-semibold uppercase leading-tight";
const control =
  "cursor-pointer font-mono text-xs uppercase underline-offset-4 hover:underline disabled:cursor-default disabled:text-muted disabled:no-underline";

export default function Domains() {
  const reduced = useReducedMotion();
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.3);
  const scroller = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const autoPaused = useRef(false);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(() => domains.map(() => false));
  const last = domains.length - 1;

  // Which slide is showing: the one more than 60% visible inside the scroller
  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.intersectionRatio >= 0.6) {
            const index = slides.current.indexOf(e.target as HTMLElement);
            setActive(index);
            if (inView) {
              setSeen((prev) =>
                prev[index] ? prev : prev.map((v, i) => v || i === index),
              );
            }
          }
        });
      },
      { root, threshold: [0.6] },
    );
    slides.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [inView]);

  const goTo = useCallback(
    (i: number) => {
      const el = scroller.current;
      if (!el) return;
      const next = Math.min(last, Math.max(0, i));
      el.scrollTo({
        left: next * el.clientWidth,
        behavior: reduced ? "auto" : "smooth",
      });
    },
    [last, reduced],
  );

  useEffect(() => {
    if (reduced || !inView) return;
    const timer = window.setInterval(() => {
      if (!autoPaused.current) goTo(active === last ? 0 : active + 1);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [active, goTo, inView, last, reduced]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  }

  return (
    <section
      id="domains"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Areas of work"
      className="relative border-t border-border"
    >
      <div
        ref={scroller}
        role="group"
        aria-label="Slides"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => {
          autoPaused.current = true;
        }}
        onMouseLeave={() => {
          autoPaused.current = false;
        }}
        onFocus={() => {
          autoPaused.current = true;
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            autoPaused.current = false;
          }
        }}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-offset-[-4px] [&::-webkit-scrollbar]:hidden"
      >
        {domains.map((d, i) => {
          const on = seen[i];
          return (
            <article
              key={d.id}
              id={d.id}
              ref={(el) => {
                slides.current[i] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${domains.length}: ${d.title}`}
              className="@container flex min-h-svh w-full shrink-0 snap-start flex-col justify-end gap-[clamp(1.5rem,5svh,3rem)] px-gutter pb-28 pt-32 md:pt-28"
            >
              <h2 className="text-[clamp(3rem,min(22cqw,22svh),11rem)] font-semibold leading-[0.86] tracking-[-0.05em]">
                <ScrambleText
                  text={d.title}
                  active={on}
                  stagger={70}
                  settle={450}
                />
              </h2>

              <div className="grid gap-6 xl:grid-cols-[14rem_minmax(0,36rem)_1fr] xl:gap-x-8">
                <div className="space-y-4">
                  <TypeText
                    as="p"
                    text={d.tagline}
                    active={on}
                    delay={500}
                    className={caption}
                  />
                  <TypeText
                    as="p"
                    text={d.code}
                    active={on}
                    delay={900}
                    className="font-mono text-[0.78rem]"
                  />
                </div>

                <ul className="divide-y divide-border border-y border-border">
                  {d.points.map((point, j) => (
                    <Reveal
                      as="li"
                      key={point}
                      active={on}
                      delay={700 + j * 120}
                      className="py-3 leading-snug"
                    >
                      {point}
                    </Reveal>
                  ))}
                </ul>

                <ul className="flex flex-wrap content-start gap-2 xl:justify-end">
                  {d.stack.map((tech, j) => (
                    <Reveal
                      as="li"
                      key={tech}
                      active={on}
                      delay={900 + j * 70}
                      className="border border-border px-2 py-1 font-mono text-xs uppercase"
                    >
                      {tech}
                    </Reveal>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {/* Controls: three segments (one per slide) and prev/next */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-gutter pb-gutter">
        <nav
          aria-label="Areas of work"
          className="pointer-events-auto flex flex-1 gap-3 md:max-w-xl"
        >
          {domains.map((d, i) => (
            <button
              key={d.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={active === i ? "true" : undefined}
              className="group flex-1 cursor-pointer text-left font-mono text-xs uppercase"
            >
              <span
                className={`block h-0.5 transition-colors motion-reduce:transition-none ${
                  active === i ? "bg-signal" : "bg-border group-hover:bg-muted"
                }`}
              />
              <span
                className={`mt-2 block ${active === i ? "text-foreground" : "text-muted"}`}
              >
                {String(i + 1).padStart(2, "0")} {d.title}
              </span>
            </button>
          ))}
        </nav>

        <div className="pointer-events-auto flex gap-5">
          <button
            type="button"
            className={control}
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous area"
          >
            [Prev]
          </button>
          <button
            type="button"
            className={control}
            onClick={() => goTo(active + 1)}
            disabled={active === last}
            aria-label="Next area"
          >
            [Next]
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {domains[active].title}, {active + 1} of {domains.length}
      </p>
    </section>
  );
}
