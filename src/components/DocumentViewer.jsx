import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, Maximize2, X } from "lucide-react";

/**
 * Document cards for certificates / offer letters. Opens embedded PDF in a
 * fullscreen viewer. documents: [{ src, label }]
 */
export default function DocumentViewer({ documents = [] }) {
  const [active, setActive] = useState(null);

  if (!documents.length) {
    return (
      <div className="flex items-center gap-3 border border-dashed border-line px-5 py-6 text-sm text-muted">
        <FileText size={16} />
        Document coming soon.
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {documents.map((doc) => (
          <button
            key={doc.src}
            type="button"
            onClick={() => setActive(doc)}
            className="flex items-center justify-between gap-3 border border-line bg-charcoal px-5 py-4 text-left transition hover:border-signal"
          >
            <span className="flex items-center gap-3 text-sm text-paper">
              <FileText size={18} className="text-signal" />
              {doc.label}
            </span>
            <Maximize2 size={14} className="text-muted" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink/97 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-8">
              <span className="label-meta">{active.label}</span>
              <div className="flex items-center gap-4">
                <a
                  href={active.src}
                  download
                  className="flex items-center gap-1.5 label-meta text-signal hover:text-paper"
                >
                  <Download size={12} /> download
                </a>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close document viewer"
                  className="border border-line p-2 text-paper transition hover:border-signal hover:text-signal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="flex-1 border border-signal/30 bg-charcoal p-2 md:p-4">
              <iframe src={active.src} title={active.label} className="h-full w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
