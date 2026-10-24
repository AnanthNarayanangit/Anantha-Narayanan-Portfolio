import { Mail, Phone, ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx";
import { profile } from "../data/profile.js";

const contactLinks = (p) =>
  [
    p.email && { icon: Mail, label: p.email, href: `mailto:${p.email}` },
    p.phone && { icon: Phone, label: p.phone, href: `tel:${p.phone}` },
    p.github && { icon: GithubIcon, label: "GitHub", href: p.github },
    p.linkedin && { icon: LinkedinIcon, label: "LinkedIn", href: p.linkedin },
  ].filter(Boolean);

export default function Contact() {
  const links = contactLinks(profile);

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-edit relative">
        <Reveal>
          <SectionHeading number="7" label="Contact" />
        </Reveal>

        <Reveal>
          <h2 className="font-display text-6xl font-medium uppercase leading-[0.95] tracking-tight text-paper sm:text-8xl md:text-9xl">
            Let&rsquo;s
            <br />
            Build
            <br />
            <span className="text-signal">Something.</span>
          </h2>
          <div className="mt-8 flex items-center gap-4">
            <span className="h-px w-16 bg-signal" />
            <p className="max-w-sm text-muted">
              Have an opportunity, project, or idea worth discussing?
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          {links.length > 0 ? (
            <div className="flex flex-wrap gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-2 border border-line px-5 py-3 text-sm text-paper transition hover:border-signal hover:text-signal focus-visible:border-signal focus-visible:text-signal"
                >
                  <link.icon size={16} className="shrink-0" />
                  <span className="break-all">{link.label}</span>
                  <ArrowRight
                    size={14}
                    className="shrink-0 transition group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          ) : (
            <p className="border border-dashed border-line px-5 py-4 text-sm text-muted">
              Contact details coming soon.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
