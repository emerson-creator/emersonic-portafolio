import Readout from "@/components/sections/Readout";
import ScrambleText from "@/components/ui/ScrambleText";
import TypeText from "@/components/ui/TypeText";
import { profile } from "@/data/profile";

const caption = "text-[0.8rem] font-semibold uppercase leading-tight";

export default function Hero() {
  return (
    <section className="flex min-h-svh flex-col px-gutter pb-gutter pt-32 md:pt-28">
      <div className="hero-exit grid flex-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:gap-x-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] xl:gap-x-16">
        {/* Left column: the role. It comes first in the DOM so the h1 is read first */}
        <div className="@container flex flex-col justify-end gap-[clamp(1.5rem,5svh,3rem)] md:col-start-1 md:row-start-1">
          <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[0.68rem] uppercase text-muted">
            <span>01 / Profile</span>
            <span className="hidden sm:inline">Systems / Infrastructure</span>
          </div>

          <div className="max-w-[58rem]">
            <h1 className="text-[clamp(3rem,min(22cqw,21svh),12rem)] font-semibold leading-[0.86] tracking-[-0.05em]">
              {profile.roles.map((role, i) => (
                <span key={role} className="block">
                  <ScrambleText
                    text={`${role}.`}
                    delay={i * 200}
                    stagger={70}
                    settle={450}
                  />
                </span>
              ))}
            </h1>
          </div>

          <div className="grid gap-5 xl:grid-cols-[13rem_minmax(0,28rem)_1fr] xl:gap-x-8 xl:gap-y-6">
            <TypeText
              as="p"
              text={profile.title}
              delay={600}
              className={`${caption} xl:col-start-1`}
            />
            <TypeText
              as="p"
              text={profile.summary}
              delay={700}
              className={`${caption} xl:col-start-2`}
            />
            <TypeText
              as="p"
              text={profile.code}
              delay={1000}
              className="font-mono text-[0.78rem] xl:col-start-1 xl:row-start-2"
            />
            <a
              href="#backend"
              aria-label="Scroll to the next section"
              className="self-end justify-self-start xl:col-start-3 xl:row-start-2 xl:justify-self-end"
            >
              <svg
                viewBox="0 0 28 28"
                className="size-7"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path d="M14 2v23M4 15l10 10 10-10" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right column: a compact console aligned with the bottom of the hero */}
        <div className="self-end md:col-start-2 md:row-start-1">
          <Readout />
        </div>
      </div>
    </section>
  );
}
