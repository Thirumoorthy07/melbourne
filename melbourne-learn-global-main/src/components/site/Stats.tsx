import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";

const stats = [
  { value: 100, suffix: "%", label: "Commitment to Student Growth" },
  { value: null, display: "24/7", label: "Learning Support" },
  { value: 6, suffix: "+", label: "Learning Pathways" },
  { value: null, display: "∞", label: "Opportunities Through English" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setN(to);
      return;
    }
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduced]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 rule-gold" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="text-center lg:text-left">
                <p className="font-display text-[clamp(2.8rem,6vw,4.2rem)] leading-none text-gold-gradient">
                  {s.value !== null ? <Counter to={s.value} suffix={s.suffix ?? ""} /> : s.display}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-ivory/70">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3}>
          <p className="mt-14 text-center text-[0.7rem] tracking-[0.18em] text-ivory/35 uppercase lg:text-left">
            Placeholder content — to be replaced with verified academy figures
          </p>
        </Reveal>
      </div>
    </section>
  );
}
