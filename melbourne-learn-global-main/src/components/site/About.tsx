import { MessageCircle, Globe2, Sparkles } from "lucide-react";
import about from "@/assets/about-melbourne.jpg";
import catherine from "../../../catherine.jpeg";
import vinothKumar from "../../../vinoth kumar.jpeg";
import { Reveal } from "./Reveal";

const values = [
  {
    icon: Sparkles,
    title: "Confidence",
    body: "Develop the confidence to communicate naturally, without hesitation.",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    body: "Learn English for real-world conversations and professional situations.",
  },
  {
    icon: Globe2,
    title: "Global Opportunities",
    body: "Prepare yourself for study, work and international communication.",
  },
];

const leaders = [
  {
    name: "Catherine",
    role: "Founder & Director",
    subtitle: "Melbourne English Academy",
    image: catherine,
    alt: "Catherine, Founder & Director of Melbourne English Academy",
    description:
      "Catherine leads the academy with a warm, student-first approach that blends academic excellence with practical confidence-building. Her vision is to help every learner feel supported, inspired and ready to connect with the world.",
  },
  {
    name: "Vinoth Kumar",
    role: "Co. Founder & Deputy Director",
    subtitle: "Melbourne English Academy",
    image: vinothKumar,
    alt: "Vinoth Kumar, Co-founder & Deputy Director of Melbourne English Academy",
    description:
      "Vinoth brings strategic leadership and a strong commitment to student growth, helping shape a supportive and forward-thinking learning environment for every learner.",
  },
];

export function About() {
  return (
    <section id="about" className="relative bg-mist/50 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative">
            <div className="absolute -top-6 -left-6 hidden h-40 w-40 border-t border-l border-gold/50 lg:block" />
            <img
              src={about}
              alt="International students walking through a Melbourne laneway"
              width={1200}
              height={1504}
              loading="lazy"
              className="relative aspect-[4/5] w-full object-cover shadow-[var(--shadow-lift)]"
            />
            <div className="absolute -right-4 -bottom-8 hidden max-w-[220px] bg-navy-deep p-6 shadow-[var(--shadow-lift)] sm:block">
              <p className="font-display text-xl text-ivory">Speak Confidently.</p>
              <p className="font-display text-xl text-gold italic">Succeed Globally.</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow text-navy-soft">About the Academy</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.1] text-navy-deep">
                Learn With Purpose.
                <span className="block italic text-navy-soft">Speak With Confidence.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-7 text-base leading-relaxed text-navy-deep/70">
                Our mission is simple: help every student use English with clarity and confidence.
                We combine structured learning with constant speaking practice, so progress is felt
                in conversation — not only on paper. Learning is personalised, paced and grounded in
                the situations you will actually face.
              </p>
            </Reveal>

            <div className="mt-12 space-y-px">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={0.2 + i * 0.08}>
                  <div className="group flex gap-6 border-t border-navy-deep/10 py-7 transition-colors hover:border-gold/60">
                    <v.icon
                      size={26}
                      strokeWidth={1.1}
                      className="mt-1 shrink-0 text-gold transition-transform duration-500 group-hover:scale-110"
                    />
                    <div>
                      <h3 className="text-lg text-navy-deep">{v.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-deep/65">{v.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-navy-deep/10 pt-16 lg:mt-28 lg:pt-20">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow text-navy-soft">Leadership</p>
                <h2 className="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.1] text-navy-deep">
                  Meet the <span className="italic text-navy-soft">Founders</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-navy-deep/65 lg:text-right">
                The academy is led by a founder team focused on student confidence, academic
                excellence and a supportive learning environment.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-8 xl:gap-10">
            {leaders.map((leader, i) => (
              <Reveal key={leader.name} delay={0.08 + i * 0.1} className="h-full">
                <article className="grid h-full overflow-hidden border border-navy-deep/10 bg-white shadow-[var(--shadow-soft)] lg:grid-cols-[minmax(220px,34%)_minmax(0,1fr)]">
                  <div className="relative bg-mist max-lg:aspect-[4/5] sm:max-lg:aspect-[5/6] lg:h-full lg:min-h-[320px]">
                    <img
                      src={leader.image}
                      alt={leader.alt}
                      className="absolute inset-0 size-full object-cover object-[center_20%]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col justify-center px-6 py-7 sm:px-8 sm:py-8 lg:py-9">
                    <h3 className="font-display text-[1.75rem] leading-[1.12] text-navy-deep xl:text-[2rem]">
                      {leader.name}
                    </h3>
                    <p className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      {leader.role}
                    </p>
                    <p className="mt-1.5 text-[0.65rem] uppercase tracking-[0.22em] text-navy-deep/50">
                      {leader.subtitle}
                    </p>
                    <span className="mt-5 block h-px w-12 bg-gold/70" />
                    <p className="mt-5 text-sm leading-relaxed text-navy-deep/70">
                      {leader.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
