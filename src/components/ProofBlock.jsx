import MediaGallery from "./MediaGallery.jsx";
import DocumentViewer from "./DocumentViewer.jsx";

/**
 * Unified "Claim → Proof" block used on experience, certification, and
 * achievement detail pages.
 */
export default function ProofBlock({ documents = [], images = [], available }) {
  if (!available) {
    return (
      <div className="border border-dashed border-line px-6 py-14 text-center">
        <span className="archive-label">Evidence Coming Soon</span>
        <p className="mt-3 text-sm text-muted">
          Supporting documents and photographs will be added here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {documents.length > 0 && (
        <div>
          <p className="label-meta mb-3">Documents</p>
          <DocumentViewer documents={documents} />
        </div>
      )}
      {images.length > 0 && (
        <div>
          <p className="label-meta mb-3">Photographs</p>
          <MediaGallery images={images} />
        </div>
      )}
    </div>
  );
}
