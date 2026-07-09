import { useEffect, useRef, useState } from "react";
import {
  useMotionValue,
  useSpring,
  useReducedMotion as useFramerReducedMotion,
  type MotionValue,
} from "framer-motion";

/** Signature easing used across the site — a slow, weighted deceleration. */
export const easeLuxe = [0.16, 1, 0.3, 1] as const;

export function usePrefersReducedMotion(): boolean {
  return useFramerReducedMotion() ?? false;
}

/**
 * Magnetic hover: the element subtly follows the cursor within its own
 * bounding box, then eases back to rest on mouse leave. Automatically
 * disabled for touch input and when the user prefers reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const [isTouch] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || isTouch) return;

    function handleMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      x.set(relX * strength);
      y.set(relY * strength);
    }
    function handleLeave() {
      x.set(0);
      y.set(0);
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [reduced, isTouch, strength, x, y]);

  return { ref, x: springX as MotionValue<number>, y: springY as MotionValue<number> };
}
