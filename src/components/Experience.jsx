import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import ProofBadge from "./ProofBadge.jsx";
import { experience } from "../data/experience.js";

export default function Experience() {
  return (
    <section id="experience" className="container-edit py-24 md:py-32">
      <Reveal>
        <SectionHeading number="02" label="Experience" title="Where I've worked" />
      </Reveal>

      <div className="relative border-t border-line">
        {experience.map((item, i) => (
          <Reveal key={item.slug} delay={i * 0.05}>
            <Link
              to={`/experience/${item.slug}`}
              className="group relative grid gap-4 border-b border-line py-10 pl-10 transition hover:bg-charcoal/40 md:grid-cols-[1fr_auto] md:items-center md:gap-8 md:pl-14"
            >
              {/* timeline rail */}
              <span className="absolute bottom-0 left-3 top-0 w-px bg-line transition-colors group-hover:bg-signal md:left-5" />
              <span className="absolute left-[7px] top-10 h-2.5 w-2.5 -translate-x-1/2 border border-signal bg-ink transition group-hover:bg-signal md:left-[21px]" />

              <div>
                <span className="archive-label">{item.index}</span>
                <h3 className="mt-3 font-display text-xl text-paper transition group-hover:translate-x-1 group-hover:text-signal md:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-muted">{item.company}</p>
                {item.period && (
                  <p className="mt-1 font-mono text-xs text-muted">{item.period}</p>
                )}
                {item.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-4">
                  <ProofBadge available={item.proof.available} />
                </div>
              </div>

              <span className="flex items-center gap-2 label-meta text-paper transition group-hover:gap-3 group-hover:text-signal">
                View Experience
                <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
