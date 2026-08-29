import {
  BookOpen,
  Briefcase,
  GraduationCap,
  MessagesSquare,
  Sprout,
  Target,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const courses = [
  {
    icon: BookOpen,
    title: "General English",
    body: "Improve everyday English, vocabulary, grammar and communication.",
    level: "All levels",
    duration: "Flexible terms",
  },
  {
    icon: MessagesSquare,
    title: "Conversational English",
    body: "Speak naturally and confidently in real-world situations.",
    level: "Elementary — Advanced",
    duration: "Flexible terms",
  },
  {
    icon: Briefcase,
    title: "Business English",
    body: "Develop professional English for meetings, presentations and workplace communication.",
    level: "Intermediate +",
    duration: "Flexible terms",
  },
  {
    icon: Target,
    title: "IELTS Preparation",
    body: "Build the skills, strategies and confidence needed for IELTS success.",
    level: "Intermediate +",
    duration: "Flexible terms",
  },
  {
    icon: GraduationCap,
    title: "Academic English",
    body: "Prepare for academic communication, presentations and study.",
    level: "Upper intermediate +",
    duration: "Flexible terms",
  },
  {
    icon: Sprout,
    title: "English for Beginners",
    body: "Build a strong foundation and start communicating with confidence.",
    level: "Beginner",
    duration: "Flexible terms",
  },
];

export function Courses() {
  return (
    <section id="courses" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Courses"
            title={
              <>
                Find the Right <span className="italic text-navy-soft">English Journey</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-navy-deep/60">
              Six pathways, one outcome — English you can use with confidence. Course levels and
              durations are indicative and confirmed after your consultation.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-navy-deep/10 bg-navy-deep/10 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <article className="group relative h-full overflow-hidden bg-ivory p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-card hover:shadow-[var(--shadow-lift)] sm:p-10">
                <span className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-gold/55" />
                <span className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--gold)_28%,transparent),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between">
                  <c.icon size={30} strokeWidth={1.05} className="text-gold" />
                  <span className="font-display text-sm text-navy-deep/25">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="relative mt-8 text-2xl text-navy-deep">{c.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-navy-deep/65">{c.body}</p>

                <dl className="relative mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-navy-deep/10 pt-6 text-xs">
                  <div>
                    <dt className="tracking-[0.18em] text-navy-deep/40 uppercase">Level</dt>
                    <dd className="mt-1 font-medium text-navy-deep/80">{c.level}</dd>
                  </div>
                  <div>
                    <dt className="tracking-[0.18em] text-navy-deep/40 uppercase">Duration</dt>
                    <dd className="mt-1 font-medium text-navy-deep/80">{c.duration}</dd>
                  </div>
                </dl>

                <a
                  href="#contact"
                  className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep transition-colors group-hover:text-gold"
                >
                  Enquire about this course
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
