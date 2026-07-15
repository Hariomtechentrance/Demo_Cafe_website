import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollRevealOptions {
  /** Selector (relative to the container) for items to stagger. Omit to animate the container itself. */
  stagger?: string;
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

/** Reveals an element (or its staggered children) as it scrolls into view. */
export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  {
    stagger,
    y = 40,
    duration = 1,
    delay = 0,
    start = "top 82%",
  }: ScrollRevealOptions = {},
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    if (reducedMotion) {
      gsap.set(container, { opacity: 1, y: 0 });
      return;
    }

    const targets = stagger
      ? container.querySelectorAll<HTMLElement>(stagger)
      : container;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          stagger: stagger ? 0.12 : 0,
          scrollTrigger: {
            trigger: container,
            start,
          },
        },
      );
    }, container);

    return () => ctx.revert();
  }, [ref, reducedMotion, stagger, y, duration, delay, start]);
}
