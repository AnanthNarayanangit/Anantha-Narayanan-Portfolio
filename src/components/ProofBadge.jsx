import { ArrowUpRight } from "lucide-react";

/** Small evidence indicator shown on cards when proof exists for a claim. */
export default function ProofBadge({ available, label = "Proof available" }) {
  if (!available) return null;
  return (
    <span className="inline-flex items-center gap-2 label-meta text-signal">
      <span className="h-1.5 w-1.5 bg-signal" />
      {label.toUpperCase()}
      <ArrowUpRight size={12} strokeWidth={2.5} />
    </span>
  );
}
