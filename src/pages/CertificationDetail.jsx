import { Navigate, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import DetailHero from "../components/DetailHero.jsx";
import DocumentViewer from "../components/DocumentViewer.jsx";
import { BackToPortfolio, ContinueExploring } from "../components/DetailNav.jsx";
import { certifications, getCertificationBySlug } from "../data/certifications.js";

export default function CertificationDetail() {
  const { slug } = useParams();
  const item = getCertificationBySlug(slug);
  if (!item) return <Navigate to="/" replace />;

  const idx = certifications.findIndex((c) => c.slug === slug);
  const previous = certifications[idx - 1];
  const next = certifications[idx + 1];

  return (
    <PageTransition>
      <div className="container-edit pt-28">
        <BackToPortfolio />
      </div>

      <DetailHero
        eyebrow={`CERTIFICATION / ${item.index}`}
        kicker={item.issuer}
        title={item.title}
      />

      <section className="container-edit border-t border-line py-16">
        <p className="archive-label mb-6">Certificate</p>
        <DocumentViewer
          documents={item.certificate ? [{ src: item.certificate, label: item.title }] : []}
        />
      </section>

      <section className="container-edit grid gap-12 border-t border-line py-16 md:grid-cols-2">
        <div>
          <p className="archive-label mb-4">About the Certification</p>
          <p className="leading-relaxed text-muted">
            {item.about || "A description of this certification will be added soon."}
          </p>
        </div>
        <div>
          <p className="archive-label mb-4">What I Learned</p>
          {Array.isArray(item.learning) && item.learning.length > 0 ? (
            <ol className="space-y-2 text-muted">
              {item.learning.map((point, i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <span className="shrink-0 font-mono text-xs text-signal mt-1">{String(i + 1).padStart(2, "0")}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="leading-relaxed text-muted">
              {item.learning || "Learning notes for this certification will be added soon."}
            </p>
          )}
        </div>
      </section>

      {item.verificationUrl && (
        <section className="container-edit border-t border-line py-10">
          <a
            href={item.verificationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 label-meta text-signal hover:text-paper"
          >
            Verify Certification <ExternalLink size={14} />
          </a>
        </section>
      )}

      <section className="container-edit pb-24">
        <ContinueExploring
          previous={previous && { to: `/certifications/${previous.slug}`, label: previous.title }}
          next={next && { to: `/certifications/${next.slug}`, label: next.title }}
        />
      </section>
    </PageTransition>
  );
}
