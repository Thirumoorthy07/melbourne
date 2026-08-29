import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "Melbourne English Academy helped me become much more confident when speaking English.",
    name: "Student Name",
    course: "Conversational English",
    location: "Melbourne, Australia",
  },
  {
    quote:
      "The lessons focused on the English I actually needed at work, not just textbook grammar.",
    name: "Student Name",
    course: "Business English",
    location: "Melbourne, Australia",
  },
  {
    quote:
      "I finally understood how to prepare properly, and my speaking felt natural for the first time.",
    name: "Student Name",
    course: "IELTS Preparation",
    location: "Melbourne, Australia",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i]!;

  return (
    <section id="testimonials" className="relative bg-mist/60 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-navy-soft">Student Voices</p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-16">
          <Quote size={64} strokeWidth={0.7} className="text-gold" aria-hidden />

          <div>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-[clamp(1.6rem,3.7vw,3rem)] leading-[1.2] text-navy-deep">
                  “{t.quote}”
                </p>
                <footer className="mt-10 flex items-center gap-4">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="text-sm">
                    <p className="font-semibold text-navy-deep">{t.name}</p>
                    <p className="text-navy-deep/60">
                      {t.course} · {t.location}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-12 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-deep/20 text-navy-deep transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setI((v) => (v + 1) % testimonials.length)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-deep/20 text-navy-deep transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowRight size={18} />
              </button>
              <span className="ml-4 text-xs tracking-[0.2em] text-navy-deep/40 uppercase">
                Placeholder reviews — awaiting real student feedback
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
