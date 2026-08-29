import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import city from "@/assets/melbourne-experience.jpg";
import { Reveal } from "./Reveal";

const highlights = ["Skyline", "Laneways", "Café culture", "Global campus life", "Real conversation"];

export function MelbourneExperience() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-deep">
      <motion.div style={reduced ? {} : { y }} className="absolute inset-[-12%] -z-10">
        <img
          src={city}
          alt="Melbourne at blue hour with trams, heritage architecture and modern towers"
          width={1920}
          height={1088}
          loading="lazy"
          className="h-full w-full object-cover opacity-50"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--navy-deep)_92%,transparent),color-mix(in_oklab,var(--navy-deep)_45%,transparent))]" />

      <div className="mx-auto max-w-[1400px] px-5 py-32 sm:px-8 sm:py-44">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-gold">The City</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-[clamp(2.1rem,5.2vw,4.2rem)] leading-[1.05] text-ivory">
              Learn English.
              <span className="block italic text-gold">Experience Melbourne.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 text-base leading-relaxed text-ivory/75 sm:text-lg">
              Melbourne is a classroom without walls — a city of laneways, coffee, trams and people
              from everywhere. Studying here means practising English in the places it truly lives:
              in cafés, on campus, at work and in everyday conversation.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-12 flex flex-wrap gap-3">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="glass-card rounded-sm px-4 py-2.5 text-xs tracking-[0.14em] text-ivory/85 uppercase"
                >
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
