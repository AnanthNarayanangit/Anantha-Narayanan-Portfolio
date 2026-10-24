import { Navigate, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import DetailHero from "../components/DetailHero.jsx";
import MediaGallery from "../components/MediaGallery.jsx";
import { GithubIcon } from "../components/BrandIcons.jsx";
import { BackToPortfolio, ContinueExploring } from "../components/DetailNav.jsx";
import { projects, getProjectBySlug } from "../data/projects.js";

const CaseStudyBlock = ({ label, content }) => {
  if (!content) return null;
  return (
    <div className="border-t border-line py-8">
      <p className="archive-label mb-3">{label}</p>
      <p className="max-w-2xl leading-relaxed text-muted">{content}</p>
    </div>
  );
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const item = getProjectBySlug(slug);
  if (!item) return <Navigate to="/" replace />;

  const idx = projects.findIndex((p) => p.slug === slug);
  const previous = projects[idx - 1];
  const next = projects[idx + 1];
  const { caseStudy } = item;

  const meta = [
    item.category && { label: "Category", value: item.category },
    item.technologies.length > 0 && {
      label: "Technologies",
      value: item.technologies.join(", "),
    },
  ].filter(Boolean);

  return (
    <PageTransition>
      <div className="container-edit pt-28">
        <BackToPortfolio />
      </div>

      <DetailHero
        eyebrow={`PROJECT / ${item.index}`}
        kicker={item.subtitle}
        title={item.title}
        meta={meta}
      />

      <section className="container-edit border-t border-line py-10">
        <p className="leading-relaxed text-muted">
          {item.description || "Full overview coming soon."}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 label-meta text-paper hover:text-signal"
            >
              <GithubIcon size={14} /> GitHub Repository
            </a>
          )}
          {item.liveDemo && (
            <a
              href={item.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 label-meta text-paper hover:text-signal"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </section>

      <section className="container-edit">
        <CaseStudyBlock label="Problem" content={caseStudy.problem} />
        <CaseStudyBlock label="Solution" content={caseStudy.solution} />

        {caseStudy.features.length > 0 && (
          <div className="border-t border-line py-8">
            <p className="archive-label mb-3">Key Features</p>
            <ul className="max-w-2xl list-disc space-y-2 pl-5 text-muted">
              {caseStudy.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        )}

        <CaseStudyBlock label="Architecture" content={caseStudy.architecture} />
        <CaseStudyBlock label="Challenges" content={caseStudy.challenges} />
        <CaseStudyBlock label="Results" content={caseStudy.results} />

        <div className="border-t border-line py-8">
          <p className="archive-label mb-4">Screenshots</p>
          <MediaGallery images={item.images} />
        </div>
      </section>

      <section className="container-edit pb-24">
        <ContinueExploring
          previous={previous && { to: `/projects/${previous.slug}`, label: previous.title }}
          next={next && { to: `/projects/${next.slug}`, label: next.title }}
        />
      </section>
    </PageTransition>
  );
}
