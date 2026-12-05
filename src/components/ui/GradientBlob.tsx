"use client";

import { useEffect, useRef } from "react";

export default function GradientBlob() {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blob = blobRef.current;
    if (!blob) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    // The blob is centred on the viewport in CSS; offset it from there.
    const update = () => {
      frame = 0;
      blob.style.transform = `translate3d(${x - window.innerWidth / 2}px, ${y - window.innerHeight / 2}px, 0)`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={blobRef} className="gradient-blob"></div>;
}
