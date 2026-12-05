import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useScrollingTextAnimation = (speed: number = 1.5) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // The context scopes cleanup to this component's tweens and ScrollTriggers;
    // killing ScrollTrigger.getAll() here used to remove every section's triggers.
    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row, index) => {
        if (!row) return;

        const direction = index % 2 !== 0 ? 1 : -1; // 1 for right, -1 for left

        gsap.to(row, {
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: speed,
          },
          xPercent: direction * 50,
          ease: "none",
        });
      });
    }, container);

    return () => ctx.revert();
  }, [speed]);

  return { containerRef, rowsRef };
};
