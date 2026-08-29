import { motion } from "motion/react";
import { Reveal, SectionHeading } from "./Reveal";

const stages = [
  { label: "Beginner", note: "First words, first confidence." },
  { label: "Elementary", note: "Everyday conversation basics." },
  { label: "Intermediate", note: "Express ideas with clarity." },
  { label: "Upper Intermediate", note: "Nuance, fluency and range." },
  { label: "Advanced", note: "Professional and academic command." },
  { label: "Confident Communicator", note: "English without hesitation." },
];

export function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden bg-navy-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_0%,color-mix(in_oklab,var(--navy)_75%,transparent),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Progression"
          tone="dark"
          title={
            <>
              Your <span className="italic text-gold">English Journey</span>
            </>
          }
          intro="Every learner moves through the same arc — from first words to full confidence. Each stage unlocks as your command of English deepens."
        />

        <div className="relative mt-20">
          <div className="absolute top-[22px] left-0 hidden h-px w-full bg-ivory/12 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="absolute top-[22px] left-0 hidden h-px w-full bg-[linear-gradient(90deg,var(--gold),var(--gold-light))] lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-6 lg:gap-4">
            {stages.map((s, i) => (
              <motion.li
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-5 lg:block"
              >
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-navy shadow-[0_0_30px_-8px_color-mix(in_oklab,var(--gold)_60%,transparent)]">
                  <span className="font-display text-sm text-gold">{i + 1}</span>
                </div>
                <div className="lg:mt-7 lg:pr-6">
                  <h3 className="text-lg leading-snug text-ivory">{s.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/55">{s.note}</p>
                </div>
                <span className="absolute top-11 left-[21px] h-[calc(100%+2.5rem)] w-px bg-gold/25 lg:hidden" />
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-20 text-sm text-ivory/45">
            Not sure where you sit? A free consultation places you accurately.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
