"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Exact Brixentra Framer scroll-appear engine:
 * - `threshold: 0.15`, `once: true`, `y: 56px -> 0`, `duration: 1.0s` (`bounce: 0`)
 * - Fast-scroll safety: elements scrolled past (`bottom < 0`) also mark revealed.
 * - Above-the-fold heroes use deterministic CSS `[data-mount-reveal="y56"]` keyframes.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (!nodes.length) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((el) => {
        el.dataset.revealed = "true";
      });
      return;
    }

    nodes.forEach((el) => {
      if (el.getBoundingClientRect().bottom < 0) {
        el.dataset.revealed = "true";
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            (entry.isIntersecting && entry.intersectionRatio >= 0.15) ||
            entry.boundingClientRect.bottom < 0
          ) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: [0, 0.15, 0.25, 0.5] }
    );

    const raf1 = window.requestAnimationFrame(() => {
      nodes.forEach((el) => {
        if (el.dataset.revealed === "true") return;
        io.observe(el);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      io.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}
