import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/profile.js";
import { education } from "../data/education.js";

const FOCUS_AREAS = ["Full-Stack Development", "Cloud Infrastructure", "DevOps", "GIS"];

export default function About() {
  return (
    <section id="about" className="container-edit py-24 md:py-32">
      <Reveal>
        <SectionHeading number="1" label="About" />
      </Reveal>

      <div className="grid gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <p className="font-display text-2xl font-medium leading-snug text-paper md:text-4xl">
            {profile.statement}
          </p>
          <p className="mt-6 border-l border-signal/50 pl-4 italic text-muted">
            &ldquo;{profile.designNote}&rdquo;
          </p>

          <div className="mt-10 border-t border-line pt-6">
            <p className="label-meta mb-4">Focus</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {FOCUS_AREAS.map((area) => (
                <span key={area} className="flex items-center gap-2 text-sm text-paper">
                  <span className="h-1 w-1 bg-signal" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-10">
          <p className="leading-relaxed text-muted">{profile.summary}</p>

          <div className="border-t border-line pt-6">
            <p className="label-meta mb-6">Education</p>
            {education.map((ed) => (
              <div key={ed.institution} className="grid grid-cols-[auto_1fr] gap-x-6">
                <p className="font-mono text-sm text-signal">{ed.period}</p>
                <div>
                  <p className="font-display text-lg text-paper">{ed.institution}</p>
                  <p className="mt-1 text-sm text-muted">{ed.degree}</p>
                  <p className="mt-2 font-mono text-xs text-muted">{ed.score}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
