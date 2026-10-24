import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, X, ZoomIn } from "lucide-react";

/**
 * Fullscreen image viewer: keyboard nav, swipe, click-to-zoom, download.
 * images: [{ src, caption }]
 */
export default function Lightbox({ images, startIndex = 0, onClose }) {
  const [index, setIndex] = useState(startIndex);
  const [zoomed, setZoomed] = useState(false);
  const [touchX, setTouchX] = useState(null);

  const count = images.length;
  const current = images[index];

  const next = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose]);

  if (!current) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Image viewer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex flex-col bg-ink/97 backdrop-blur-sm"
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX === null) return;
          const delta = e.changedTouches[0].clientX - touchX;
          if (delta > 60) prev();
          else if (delta < -60) next();
          setTouchX(null);
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <span className="archive-label">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="rounded-full border border-line p-2 text-paper transition hover:border-signal hover:text-signal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative mx-4 mb-6 flex flex-1 items-center justify-center overflow-hidden border border-signal/20 px-4 py-4">
          {count > 1 && (
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 z-10 rounded-full border border-line bg-ink/60 p-2 text-paper transition hover:border-signal hover:text-signal md:left-6"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <motion.img
            key={current.src}
            src={current.src}
            alt={current.caption || ""}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: zoomed ? 1.8 : 1 }}
            transition={{ duration: 0.3 }}
            onClick={() => setZoomed((z) => !z)}
            className={`max-h-[75vh] max-w-full select-none object-contain transition-transform ${
              zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          />

          {count > 1 && (
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 z-10 rounded-full border border-line bg-ink/60 p-2 text-paper transition hover:border-signal hover:text-signal md:right-6"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-5 py-4 md:px-8">
          <p className="text-sm text-muted">{current.caption}</p>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 label-meta md:flex">
              <ZoomIn size={12} /> click image to zoom
            </span>
            <a
              href={current.src}
              download
              className="flex items-center gap-1.5 label-meta text-signal hover:text-paper"
            >
              <Download size={12} /> download
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
