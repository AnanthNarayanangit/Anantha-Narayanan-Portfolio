import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/** Scroll-triggered fade/slide reveal used across all sections. */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  as = "div",
}) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </Comp>
  );
}
