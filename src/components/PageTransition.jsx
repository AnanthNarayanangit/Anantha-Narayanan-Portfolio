import { motion } from "framer-motion";

/**
 * Wraps route-level page content so AnimatePresence can animate transitions.
 * Opacity-only (no transform): a lingering transform here would create a new
 * containing block for any `position: fixed` descendant (e.g. the Lightbox /
 * DocumentViewer overlays), trapping them inside this wrapper instead of the
 * full viewport.
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
