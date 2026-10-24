/**
 * Renders a flexible, data-driven long-form story: optional intro paragraphs
 * followed by free-form sections (each with its own paragraphs/bullets/
 * numbered lists). Used by the "MY EXPERIENCE" content on detail pages.
 */

function highlightText(text, terms) {
  if (!terms || terms.length === 0 || !text) return text;
  const escaped = terms
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (escaped.length === 0) return text;
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  return text.split(pattern).map((part, i) =>
    terms.includes(part) ? (
      <strong key={i} className="font-medium text-signal">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function SectionHeading({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-6 bg-signal/60" />
      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-signal">{children}</h3>
    </div>
  );
}

export default function StoryContent({ intro = [], sections = [], highlights = [] }) {
  return (
    <div className="max-w-2xl space-y-10 text-base leading-relaxed text-muted">
      {intro.length > 0 && (
        <div className="space-y-5">
          {intro.map((paragraph, i) => (
            <p key={i}>{highlightText(paragraph, highlights)}</p>
          ))}
        </div>
      )}

      {sections.map((section, i) => (
        <div key={section.heading ?? i} className="space-y-5">
          {section.heading && <SectionHeading>{section.heading}</SectionHeading>}

          {section.paragraphs?.map((paragraph, pi) => (
            <p key={pi}>{highlightText(paragraph, highlights)}</p>
          ))}

          {section.bullets?.length > 0 && (
            <ul className="list-disc space-y-2 pl-5 marker:text-signal">
              {section.bullets.map((bullet, bi) => (
                <li key={bi}>{highlightText(bullet, highlights)}</li>
              ))}
            </ul>
          )}

          {section.numbered?.length > 0 && (
            <ol className="list-decimal space-y-2 pl-5 marker:text-signal">
              {section.numbered.map((item, ni) => (
                <li key={ni}>{highlightText(item, highlights)}</li>
              ))}
            </ol>
          )}
        </div>
      ))}
    </div>
  );
}
