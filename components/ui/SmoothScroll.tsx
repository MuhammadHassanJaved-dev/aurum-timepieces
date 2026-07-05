"use client";

import { useEffect, ReactNode } from "react";

type LenisInstance = {
  raf: (time: number) => void;
  destroy: () => void;
};

export default function SmoothScroll({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    let lenis: LenisInstance | null = null;
    let raf = 0;

    const initLenis = async () => {
      try {
        const { default: Lenis } = await import("lenis");

        lenis = new Lenis({
          duration: 1.4,
          easing: (t: number) =>
            Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        const animate = (time: number) => {
          lenis?.raf(time);
          raf = requestAnimationFrame(animate);
        };

        raf = requestAnimationFrame(animate);
      } catch (error) {
        console.error("Failed to initialize Lenis:", error);
      }
    };

    initLenis();

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}