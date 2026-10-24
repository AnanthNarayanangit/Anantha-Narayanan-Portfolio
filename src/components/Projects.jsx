import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { GithubIcon } from "./BrandIcons.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="container-edit py-24 md:py-32">
      <Reveal>
        <SectionHeading number="3" label="Projects" title="What I've built" />
      </Reveal>

      <div className="space-y-20 md:space-y-28">
        {projects.map((project, i) => {
          const reversed = i % 2 === 1;
          return (
            <Reveal key={project.slug}>
              <div className="group grid items-center gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} case study`}
                  className={`relative block aspect-[4/3] overflow-hidden border border-line bg-charcoal ${reversed ? "md:order-2" : ""
                    }`}
                >
                  {project.images[0] ? (
                    <img
                      src={project.images[0].src}
                      alt={project.images[0].caption || project.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage:
                            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
                          backgroundSize: "28px 28px",
                        }}
                      />
                      <span className="monogram-mark relative text-8xl font-semibold text-line">
                        {project.index}
                      </span>
                    </div>
                  )}
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100" />
                </Link>

                <div className={reversed ? "md:order-1" : ""}>
                  <span className="archive-label">{project.index}</span>
                  <h3 className="mt-4 font-display text-3xl text-paper transition group-hover:text-signal md:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-lg text-muted">{project.subtitle}</p>
                  <p className="mt-6 leading-relaxed text-muted">
                    {project.description || "Case study details coming soon."}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/cta flex items-center gap-2 label-meta text-paper transition hover:text-signal"
                    >
                      View on GitHub
                      <ArrowRight size={14} className="transition group-hover/cta:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
