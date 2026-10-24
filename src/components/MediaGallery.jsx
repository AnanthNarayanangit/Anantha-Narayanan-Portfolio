import { useState } from "react";
import { ImageOff } from "lucide-react";
import Lightbox from "./Lightbox.jsx";

/**
 * Grid of proof photographs/screenshots that opens into a fullscreen Lightbox.
 * images: [{ src, caption }]
 */
export default function MediaGallery({ images = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!images.length) {
    return (
      <div className="flex items-center gap-3 border border-dashed border-line px-5 py-6 text-sm text-muted">
        <ImageOff size={16} />
        Photographs coming soon.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative aspect-[4/3] overflow-hidden border border-line bg-charcoal transition hover:border-signal"
          >
            <img
              src={img.src}
              alt={img.caption || ""}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
              <span className="label-meta text-paper">{img.caption || "View"}</span>
            </div>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox images={images} startIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  );
}
