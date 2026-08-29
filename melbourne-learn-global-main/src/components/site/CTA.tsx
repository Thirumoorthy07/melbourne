import object3d from "@/assets/hero-object.png";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section className="relative isolate overflow-hidden surface-night py-28 sm:py-40">
      <img
        src={object3d}
        alt=""
        aria-hidden
        width={1024}
        height={1024}
        loading="lazy"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[520px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 animate-float opacity-15 blur-[1px]"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,color-mix(in_oklab,var(--gold)_18%,transparent),transparent_70%)]" />

      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-[clamp(2rem,5vw,3.8rem)] leading-[1.08] text-ivory">
            Your Confidence Starts With
            <span className="block italic text-gold">One Conversation.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-xl text-base text-ivory/70 sm:text-lg">
            Take the next step towards confident English communication.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="rounded-sm bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-navy-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-[var(--shadow-gold)]"
            >
              Book a Free Consultation
            </a>
            <a
              href="#courses"
              className="rounded-sm border border-ivory/25 px-8 py-4 text-sm font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold-light"
            >
              Explore Courses
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
