import { Link } from "react-router-dom";
import { ArrowRight, Award } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import ProofBadge from "./ProofBadge.jsx";
import { achievements } from "../data/achievements.js";

export default function Achievements() {
  const featured = achievements.filter((item) => item.hasDetailPage);
  const others = achievements.filter((item) => !item.hasDetailPage);

  return (
    <section id="achievements" className="container-edit py-24 md:py-32">
      <Reveal>
        <SectionHeading number="6" label="Achievements" title="Recognized work" />
      </Reveal>

      <div className="space-y-6">
        {featured.map((item) => (
          <Reveal key={item.title}>
            <Link
              to={`/achievements/${item.slug}`}
              className="group relative flex flex-col gap-8 overflow-hidden border border-line p-8 transition hover:border-signal md:flex-row md:items-center md:justify-between md:p-12"
            >
              <span
                aria-hidden="true"
                className="monogram-mark pointer-events-none absolute -right-6 -top-10 text-[9rem] font-semibold text-line/40 transition group-hover:text-signal/10"
              >
                {item.index}
              </span>

              <div className="relative">
                <Award size={22} strokeWidth={1.5} className="text-signal" />
                <p className="archive-label mt-5">{item.status}</p>
                <h3 className="mt-3 font-display text-3xl leading-tight text-paper transition group-hover:text-signal md:text-5xl">
                  {item.title}
                </h3>
              </div>

              <span className="relative flex shrink-0 items-center gap-2 label-meta text-signal transition group-hover:gap-3">
                View Achievement
                <ArrowRight size={14} />
              </span>
            </Link>
          </Reveal>
        ))}

        {others.length > 0 && (
          <Reveal className="divide-y divide-line border-t border-line">
            {others.map((item) => (
              <div key={item.title} className="flex items-center justify-between gap-6 py-5">
                <div>
                  <h3 className="font-display text-lg text-paper">{item.title}</h3>
                  <p className="mt-1 label-meta">{item.status}</p>
                </div>
                <ProofBadge available={item.proof.available} label="Details coming soon" />
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
