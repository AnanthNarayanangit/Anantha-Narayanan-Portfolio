/** Numbered editorial section label, e.g. "ARCHIVE / 001 — ABOUT". */
export default function SectionHeading({ number, label, title, description, align = "left" }) {
  return (
    <div className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : ""}`}>
      <div className={`archive-label ${align === "center" ? "text-center" : ""}`}>
        ARCHIVE / {String(number).padStart(3, "0")}
      </div>
      <div
        className={`mt-3 flex items-center gap-3 label-meta ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-signal/60" />
        <span>{label}</span>
      </div>
      {title && (
        <h2 className="mt-4 font-display text-3xl font-medium leading-[1.05] text-paper md:text-5xl">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 max-w-xl text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
