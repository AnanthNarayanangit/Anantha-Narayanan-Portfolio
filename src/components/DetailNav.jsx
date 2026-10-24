import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function BackToPortfolio() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2 label-meta text-muted transition hover:text-signal"
    >
      <ArrowLeft size={14} />
      Back to portfolio
    </Link>
  );
}

/** Prev/next footer navigation linking sibling detail pages together. */
export function ContinueExploring({ previous, next }) {
  if (!previous && !next) return null;
  return (
    <div className="border-t border-line pt-8">
      <p className="archive-label mb-6">Continue Exploring</p>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {previous ? (
          <Link
            to={previous.to}
            className="group flex items-center gap-2 text-paper transition hover:text-signal"
          >
            <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
            <span>{previous.label}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={next.to}
            className="group flex items-center gap-2 text-paper transition hover:text-signal"
          >
            <span>{next.label}</span>
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}
