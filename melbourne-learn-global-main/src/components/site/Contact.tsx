import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { toast } from "sonner";
import { Reveal, SectionHeading } from "./Reveal";

const courses = [
  "General English",
  "Conversational English",
  "Business English",
  "IELTS Preparation",
  "Academic English",
  "English for Beginners",
];

const levels = [
  "Beginner",
  "Elementary",
  "Intermediate",
  "Upper Intermediate",
  "Advanced",
  "Not sure yet",
];

const details = [
  { icon: MapPin, label: "Address", value: "[Academy address to be provided]" },
  { icon: Phone, label: "Phone", value: "[Phone number to be provided]" },
  { icon: Mail, label: "Email", value: "[Email address to be provided]" },
  { icon: Clock, label: "Opening hours", value: "[Opening hours to be provided]" },
];

const fieldClass =
  "w-full rounded-sm border border-navy-deep/15 bg-card px-4 py-3.5 text-sm text-navy-deep transition-colors placeholder:text-navy-deep/35 focus:border-gold focus:outline-none";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Enquiry received", {
        description:
          "This form is a placeholder until the academy's email or booking system is connected.",
      });
    }, 600);
  };

  return (
    <section id="contact" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:gap-24">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Start your <span className="italic text-navy-soft">English journey.</span>
              </>
            }
            intro="Tell us where you are today and where you want to be. We'll recommend the right pathway."
          />

          <form onSubmit={onSubmit} className="mt-12 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-xs font-medium text-navy-deep/70">
                Full Name
              </label>
              <input id="name" name="name" required className={fieldClass} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-medium text-navy-deep/70">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={fieldClass}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-xs font-medium text-navy-deep/70">
                Phone
              </label>
              <input id="phone" name="phone" className={fieldClass} placeholder="Optional" />
            </div>
            <div>
              <label htmlFor="course" className="mb-2 block text-xs font-medium text-navy-deep/70">
                Course Interest
              </label>
              <select id="course" name="course" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  Select a course
                </option>
                {courses.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="level" className="mb-2 block text-xs font-medium text-navy-deep/70">
                English Level
              </label>
              <select id="level" name="level" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  Select your level
                </option>
                {levels.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-xs font-medium text-navy-deep/70">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className={fieldClass}
                placeholder="Tell us about your goals"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-sm bg-navy px-8 py-4 text-sm font-semibold tracking-wide text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-[var(--shadow-lift)] disabled:opacity-60 sm:w-auto"
              >
                {sending ? "Sending…" : "Start My English Journey"}
              </button>
            </div>
          </form>
        </div>

        <Reveal delay={0.15}>
          <aside className="h-full bg-navy-deep p-9 text-ivory sm:p-11">
            <h3 className="text-2xl text-ivory">Academy Details</h3>
            <p className="mt-3 text-sm text-ivory/55">
              Contact information is placeholder content until confirmed by the academy.
            </p>
            <dl className="mt-10 space-y-8">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <d.icon size={20} strokeWidth={1.1} className="mt-0.5 shrink-0 text-gold" />
                  <div>
                    <dt className="text-[0.68rem] tracking-[0.22em] text-ivory/45 uppercase">
                      {d.label}
                    </dt>
                    <dd className="mt-1.5 text-sm text-ivory/85">{d.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="rule-gold mt-10" />
            <p className="mt-8 font-display text-xl text-gold italic">
              Speak Confidently. Succeed Globally.
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
