import { useEffect, useRef, useState, type RefObject } from "react";

/** Lazily reports when an element enters the viewport — used to defer mounting heavy 3D canvases. */
export function useInView<T extends HTMLElement>(
  options: IntersectionObserverInit = { rootMargin: "200px" },
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, options]);

  return [ref, inView];
}
