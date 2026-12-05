"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  children: ReactNode;
}

function ScrollOnNavigation() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      const target = document.querySelector<HTMLElement>(":target");
      lenis.scrollTo(target ?? 0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}

// Drive Lenis from GSAP's ticker and update ScrollTrigger on each Lenis scroll,
// so smooth scrolling and scroll-linked animations share one frame loop.
function GsapSync() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;

    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true, autoRaf: false }}>
      <GsapSync />
      <ScrollOnNavigation />
      {children}
    </ReactLenis>
  );
}
