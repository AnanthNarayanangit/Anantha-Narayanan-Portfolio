import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { certifications } from "../data/certifications.js";

export default function Certifications() {
  return (
    <section id="certifications" className="container-edit py-24 md:py-32">
      <Reveal>
        <SectionHeading number="5" label="Certifications" title="Verified learning" />
      </Reveal>

      <div className="border-t border-line">
        {certifications.map((cert) => (
          <Link
            key={cert.slug}
            to={`/certifications/${cert.slug}`}
            className="group flex items-center justify-between gap-6 border-b border-line py-6 transition hover:pl-3"
          >
            <div className="flex items-baseline gap-5">
              <span className="archive-label">{cert.index}</span>
              <div>
                {cert.issuer && (
                  <p className="font-mono text-xs uppercase tracking-wide text-teal">
                    {cert.issuer}
                  </p>
                )}
                <h3 className="mt-1 font-display text-lg text-paper transition group-hover:text-signal md:text-xl">
                  {cert.title}
                </h3>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-2 label-meta text-signal opacity-70 transition group-hover:gap-3 group-hover:opacity-100">
              Proof
              <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
