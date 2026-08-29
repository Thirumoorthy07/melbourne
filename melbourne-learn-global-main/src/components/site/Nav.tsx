import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Why Us", href: "#why-us" },
  { label: "Student Journey", href: "#journey" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-deep/90 backdrop-blur-xl border-b border-gold/15 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a href="#home" className="flex items-center gap-3" aria-label="Melbourne English Academy home">
          <img
            src={logo}
            alt="Melbourne English Academy crest"
            width={1024}
            height={1024}
            className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[0.95rem] tracking-wide text-ivory">
              Melbourne English Academy
            </span>
            <span className="block text-[0.6rem] tracking-[0.28em] text-gold uppercase">
              Speak Confidently
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-[0.82rem] font-medium text-ivory/75 transition-colors hover:text-ivory after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-sm border border-gold/60 bg-gold/10 px-5 py-2.5 text-[0.78rem] font-semibold tracking-wide text-gold-light transition-all duration-300 hover:bg-gold hover:text-navy-deep hover:shadow-[var(--shadow-gold)] lg:inline-block"
          >
            Book a Free Consultation
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ivory/20 text-ivory xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="fixed inset-0 top-0 z-40 flex flex-col surface-night px-6 pt-24 pb-10 xl:hidden">
          <img
            src={logo}
            alt=""
            width={1024}
            height={1024}
            loading="lazy"
            className="mx-auto mb-8 h-20 w-20"
          />
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ivory/10 py-4 font-display text-2xl text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 block rounded-sm bg-gold px-6 py-4 text-center text-sm font-semibold tracking-wide text-navy-deep"
          >
            Book a Free Consultation
          </a>
        </div>
      ) : null}
    </header>
  );
}
