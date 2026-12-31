import { useScroll, useTransform, motion, useReducedMotion } from 'framer-motion';

/**
 * GPU-composited vertical charcoal-to-black scroll backdrop.
 * Uses a single opacity crossfade layer with zero React re-renders and a
 * static gradient fallback when `prefers-reduced-motion: reduce` is active.
 */
export function ScrollBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const obsidianOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0, 0.55, 1]);

  if (prefersReducedMotion) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none backdrop-static"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Base top layer: Deep Charcoal Grey (#242426 -> #1f1f22 -> #141416) / Light warm grey */}
      <div className="absolute inset-0 backdrop-top" />

      {/* Scroll-linked overlay: Rich Graphite -> Pure Obsidian Black (#050505 -> #000000) */}
      <motion.div
        style={{ opacity: obsidianOpacity, willChange: 'opacity' }}
        className="absolute inset-0 backdrop-bottom"
      />
    </div>
  );
}
