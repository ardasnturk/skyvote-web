import { useEffect, useRef, useState, type RefObject } from "react";

/** Whether the element has scrolled into view (stays true after the first time). Used for reveal-on-scroll. */
export function useInView<T extends Element>(
  options: { rootMargin?: string; threshold?: number } = {},
): [RefObject<T | null>, boolean] {
  const { rootMargin = "0px 0px -10% 0px", threshold = 0.15 } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);
  return [ref, inView];
}
