import { motion } from "motion/react";
import { Reveal } from "./Reveal";

const words = ["Speak", "Connect", "Learn", "Grow", "Succeed"];

export function Intro() {
  return (
    <section className="relative bg-ivory py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow text-gold">The Academy</p>
            </Reveal>
            <h2 className="mt-7 text-[clamp(2rem,5vw,4rem)] leading-[1.06] text-navy-deep">
              {["English is more than a language.", "It's your confidence to"].map((line, i) => (
                <Reveal key={line} delay={i * 0.1}>
                  <span className="block">{line}</span>
                </Reveal>
              ))}
              <Reveal delay={0.2}>
                <span className="block italic text-navy-soft">connect with the world.</span>
              </Reveal>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <Reveal delay={0.15}>
              <div className="rule-gold mb-8 w-24" />
              <p className="text-base leading-relaxed text-navy-deep/70">
                Melbourne English Academy is built for learners who want more than grammar drills.
                We teach English the way it is actually spoken — in classrooms, workplaces,
                interviews, cafés and conversations that matter. Every pathway is structured,
                supportive and designed around real communication.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-navy-deep/10 pt-10">
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-5 font-display text-[clamp(1.5rem,3.2vw,2.6rem)] text-navy-deep/85"
            >
              {w}
              {i < words.length - 1 ? <span className="text-gold text-2xl">/</span> : null}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
