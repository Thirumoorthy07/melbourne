import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import skyline from "@/assets/hero-melbourne.jpg";
import object3d from "@/assets/hero-object.png";

const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 5.4 + 4) % 96}%`,
  delay: `${(i % 7) * 1.6}s`,
  duration: `${9 + (i % 5) * 2.5}s`,
  size: i % 3 === 0 ? 3 : 2,
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden surface-night"
    >
      <motion.div style={reduced ? {} : { y: skyY }} className="absolute inset-0 -z-20">
        <img
          src={skyline}
          alt="Melbourne skyline at dusk reflected in the Yarra river"
          width={1920}
          height={1088}
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--navy-deep)_0%,transparent_35%,color-mix(in_oklab,var(--navy-deep)_92%,transparent)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_75%_45%,color-mix(in_oklab,var(--gold)_16%,transparent),transparent_70%)]" />
      </motion.div>

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute bottom-24 rounded-full bg-gold-light/70"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animation: `mea-drift ${p.duration} linear ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      <motion.div
        style={reduced ? {} : { y: contentY, opacity: fade }}
        className="mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 pt-32 pb-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-28"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="inline-block h-px w-10 bg-gold/70" />
            Melbourne · Australia
          </motion.p>

          <h1 className="mt-7 text-[clamp(2.9rem,7.4vw,6.2rem)] leading-[0.98] text-ivory">
            {["Speak English.", "Open Your World."].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {i === 1 ? <span className="text-gold-gradient italic">{line}</span> : line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
          >
            Build confidence, communicate naturally and prepare for a global future with
            Melbourne English Academy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-11 flex flex-wrap gap-4"
          >
            <a
              href="#courses"
              className="group relative overflow-hidden rounded-sm bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-navy-deep transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold)]"
            >
              <span className="relative z-10">Explore Our Courses</span>
              <span className="absolute inset-0 -translate-x-full bg-gold-light transition-transform duration-500 group-hover:translate-x-0" />
            </a>
            <a
              href="#contact"
              className="rounded-sm border border-ivory/25 px-8 py-4 text-sm font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold-light"
            >
              Book a Free Consultation
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-12 text-[0.7rem] tracking-[0.24em] text-ivory/45 uppercase"
          >
            English Education · Confidence · Global Communication
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden max-w-md md:block"
        >
          <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--gold)_35%,transparent),transparent_65%)] blur-3xl" />
          <img
            src={object3d}
            alt="Golden compass and globe forming a speech bubble"
            width={1024}
            height={1024}
            className="relative w-full animate-float drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent,var(--ivory))]" />
    </section>
  );
}
