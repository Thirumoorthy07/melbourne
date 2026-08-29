import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep pt-20 pb-10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={logo}
                alt="Melbourne English Academy crest"
                width={1024}
                height={1024}
                loading="lazy"
                className="h-14 w-14"
              />
              <span className="font-display text-lg leading-tight text-ivory">
                Melbourne
                <br />
                English Academy
              </span>
            </div>
            <p className="mt-7 font-display text-xl text-gold italic">
              Speak Confidently. Succeed Globally.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-ivory/40">Navigate</h2>
            <ul className="mt-6 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-ivory/40">Follow</h2>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <span
                  key={s.label}
                  title={`${s.label} — link to be provided`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/60"
                >
                  <s.icon size={17} strokeWidth={1.3} />
                  <span className="sr-only">{s.label} placeholder</span>
                </span>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-ivory/40">
              Social media links are placeholders until official accounts are supplied.
            </p>
          </div>
        </div>

        <div className="rule-gold mt-16" />
        <p className="mt-8 text-center text-xs text-ivory/45">
          © {new Date().getFullYear()} Melbourne English Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
