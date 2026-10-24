import { motion } from "framer-motion";

const NODES = [
  { x: 60, y: 70 }, { x: 180, y: 40 }, { x: 300, y: 90 },
  { x: 340, y: 210 }, { x: 240, y: 260 }, { x: 110, y: 230 },
  { x: 40, y: 150 }, { x: 200, y: 160 },
];

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0],
  [1, 7], [4, 7], [7, 0], [7, 2], [5, 7],
];

/** Abstract technical-diagram visualization for the hero — a quiet engineering artifact, not an illustration. */
export default function EngineeringGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <svg viewBox="0 0 380 320" className="h-full w-full" aria-hidden="true">
        <rect x="0.5" y="0.5" width="379" height="319" fill="none" stroke="var(--color-line)" />
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={(i + 1) * 63}
            y1="0"
            x2={(i + 1) * 63}
            y2="320"
            stroke="var(--color-line)"
            strokeWidth="1"
            opacity="0.4"
          />
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={(i + 1) * 64}
            x2="380"
            y2={(i + 1) * 64}
            stroke="var(--color-line)"
            strokeWidth="1"
            opacity="0.4"
          />
        ))}

        {EDGES.map(([a, b], i) => (
          <motion.line
            key={`${a}-${b}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="var(--color-signal)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 1.1, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {NODES.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={i === 7 ? 4.5 : 3}
            fill={i === 7 ? "var(--color-signal)" : "var(--color-teal)"}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
            transition={{
              opacity: { duration: 3.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" },
              scale: { duration: 0.4, delay: i * 0.07 },
            }}
          />
        ))}

        <text
          x="18"
          y="300"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="2"
          fill="var(--color-muted)"
        >
          FIG. 01 — SYSTEM MAP
        </text>
      </svg>
    </div>
  );
}
