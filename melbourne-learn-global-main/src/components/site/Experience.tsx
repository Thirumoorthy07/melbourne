import { motion } from "motion/react";
import { SectionHeading } from "./Reveal";

const steps = [
  { n: "01", title: "Discover", body: "Understand your English level and goals." },
  { n: "02", title: "Learn", body: "Build vocabulary, grammar and communication skills." },
  { n: "03", title: "Practise", body: "Speak, listen and interact in real-world scenarios." },
  { n: "04", title: "Grow", body: "Develop confidence and fluency." },
  { n: "05", title: "Succeed", body: "Use English confidently in study, work and life." },
];

export function Experience() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Student Experience"
          title={
            <>
              Five steps from first word to
              <span className="italic text-navy-soft"> fluent conversation.</span>
            </>
          }
        />

        <div className="relative mt-16 border-l border-navy-deep/12 pl-8 sm:pl-14">
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute top-0 -left-px h-full w-px bg-[linear-gradient(180deg,var(--gold),transparent)]"
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative grid gap-4 py-9 sm:grid-cols-[auto_1fr_1.4fr] sm:items-baseline sm:gap-10"
            >
              <span className="absolute top-[3.1rem] -left-[calc(2rem+5px)] h-2.5 w-2.5 rounded-full bg-gold transition-transform duration-500 group-hover:scale-150 sm:-left-[calc(3.5rem+5px)]" />
              <span className="font-display text-sm text-gold">{s.n}</span>
              <h3 className="text-[clamp(1.6rem,3.4vw,2.4rem)] leading-tight text-navy-deep">
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-navy-deep/65">{s.body}</p>
              <span className="absolute bottom-0 left-0 h-px w-full bg-navy-deep/10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
