import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { skills } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="container-edit py-24 md:py-32">
      <Reveal>
        <SectionHeading number="4" label="Skills" title="Technical inventory" />
      </Reveal>

      <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.05} className="border-t border-line pt-6">
            <p className="label-meta mb-5">{group.category}</p>
            <ul className="divide-y divide-line/70">
              {group.items.map((item, idx) => (
                <li
                  key={item}
                  className="group flex items-center gap-4 py-2.5 transition hover:pl-2"
                >
                  <span className="font-mono text-xs text-signal">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-paper transition group-hover:text-teal">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
