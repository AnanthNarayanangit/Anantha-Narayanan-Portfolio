/** Minimal recurring "NV" personal mark used in the navbar, hero, and footer. */
export default function Monogram({ className = "", size = "text-xl" }) {
  return (
    <span className={`monogram-mark font-medium text-signal ${size} ${className}`}>
      N<span className="text-paper">V</span>
    </span>
  );
}
