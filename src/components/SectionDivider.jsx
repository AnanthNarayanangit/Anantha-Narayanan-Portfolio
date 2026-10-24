import { motion } from "framer-motion";

/** Thin animated rule used as a quiet transition between major sections. */
export default function SectionDivider({ number }) {
  return (
    <div className="container-edit">
      <div className="relative flex items-center justify-center py-2">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="divider-line w-full origin-center"
        />
        {number && (
          <span className="absolute bg-ink px-3 font-mono text-[11px] text-muted">
            {number}
          </span>
        )}
      </div>
    </div>
  );
}
