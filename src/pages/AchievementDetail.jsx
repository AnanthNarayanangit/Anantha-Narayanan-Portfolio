import { Navigate, useParams } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import DetailHero from "../components/DetailHero.jsx";
import ProofBlock from "../components/ProofBlock.jsx";
import { BackToPortfolio } from "../components/DetailNav.jsx";
import { getAchievementBySlug } from "../data/achievements.js";

export default function AchievementDetail() {
  const { slug } = useParams();
  const item = getAchievementBySlug(slug);
  if (!item || !item.hasDetailPage) return <Navigate to="/" replace />;

  return (
    <PageTransition>
      <div className="container-edit pt-28">
        <BackToPortfolio />
      </div>

      <DetailHero
        eyebrow={`ACHIEVEMENT / ${item.index}`}
        kicker={item.status}
        title={item.title}
      />

      <section className="container-edit border-t border-line py-16">
        <p className="archive-label mb-6">Verified Proof</p>
        <ProofBlock
          available={item.proof.available}
          documents={item.proof.certificates}
          images={item.proof.images}
        />
      </section>

      <section className="container-edit border-t border-line pb-24 pt-16">
        <p className="archive-label mb-6">The Experience</p>
        {item.story.available ? (
          <p className="max-w-2xl leading-relaxed text-muted">{item.story.content}</p>
        ) : (
          <p className="max-w-md border border-dashed border-line px-5 py-6 text-sm text-muted">
            The full story behind this achievement will be added soon.
          </p>
        )}
      </section>
    </PageTransition>
  );
}
