import { Compass, Handshake, HeartHandshake, Layers, Lightbulb, Globe } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const features = [
  { icon: Compass, title: "Expert Guidance", body: "Learn with structured and supportive teaching." },
  { icon: Handshake, title: "Practical English", body: "Focus on English you can actually use." },
  {
    icon: HeartHandshake,
    title: "Confidence Building",
    body: "Develop the confidence to speak without fear.",
  },
  { icon: Layers, title: "Personalised Learning", body: "Learning designed around individual needs." },
  { icon: Lightbulb, title: "Modern Learning", body: "A contemporary approach to English education." },
  { icon: Globe, title: "Global Mindset", body: "Prepare for communication beyond the classroom." },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-navy py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Melbourne English Academy"
          tone="dark"
          align="center"
          title={
            <>
              Why <span className="italic text-gold">Learn With Us?</span>
            </>
          }
        />

        <div className="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="group h-full bg-navy p-9 transition-colors duration-500 hover:bg-navy-deep sm:p-11">
                <f.icon
                  size={30}
                  strokeWidth={0.9}
                  className="text-gold transition-transform duration-500 group-hover:-translate-y-1"
                />
                <h3 className="mt-8 text-xl text-ivory">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{f.body}</p>
                <span className="mt-8 block h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-20" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
