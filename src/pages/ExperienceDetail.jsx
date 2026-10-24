import { Navigate, useParams } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import DetailHero from "../components/DetailHero.jsx";
import ProofBlock from "../components/ProofBlock.jsx";
import StoryContent from "../components/StoryContent.jsx";
import { BackToPortfolio, ContinueExploring } from "../components/DetailNav.jsx";
import { experience, getExperienceBySlug } from "../data/experience.js";

export default function ExperienceDetail() {
  const { slug } = useParams();
  const item = getExperienceBySlug(slug);
  if (!item) return <Navigate to="/" replace />;

  const idx = experience.findIndex((e) => e.slug === slug);
  const previous = experience[idx - 1];
  const next = experience[idx + 1];

  const meta = [
    item.period && { label: "Timeline", value: item.period },
    item.location && { label: "Location", value: item.location },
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
        eyebrow={`EXPERIENCE / ${item.index}`}
        kicker={item.role}
        title={item.company}
        meta={meta}
      />

      <section className="container-edit border-t border-line py-16">
        <p className="archive-label mb-6">Proof of Experience</p>
        <ProofBlock
          available={item.proof.available}
          documents={item.proof.documents}
          images={item.proof.images}
        />
      </section>

      <section className="container-edit border-t border-line py-16">
        <p className="archive-label mb-8">My Experience</p>
        {item.story.available ? (
          <StoryContent
            intro={item.story.intro}
            sections={item.story.sections}
            highlights={item.story.highlights}
          />
        ) : (
          <p className="max-w-md border border-dashed border-line px-5 py-6 text-sm text-muted">
            The full story for this experience will be added soon.
          </p>
        )}
      </section>

      <section className="container-edit pb-24">
        <ContinueExploring
          previous={previous && { to: `/experience/${previous.slug}`, label: previous.company }}
          next={next && { to: `/experience/${next.slug}`, label: next.company }}
        />
      </section>
    </PageTransition>
  );
}
