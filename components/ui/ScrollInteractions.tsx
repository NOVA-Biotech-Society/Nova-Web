"use client";

import { useEffect } from "react";

export function ScrollInteractions() {
  useEffect(() => {
    let frameId = 0;
    let lastScrollY = window.scrollY;

    function updateScrollState() {
      const currentScrollY = Math.max(window.scrollY, 0);
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0 ? currentScrollY / scrollableHeight : 0;
      const direction = currentScrollY >= lastScrollY ? "down" : "up";

      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(Math.min(Math.max(progress, 0), 1)),
      );
      document.body.dataset.scroll =
        currentScrollY > 24 ? "scrolled" : "top";
      document.body.dataset.scrollDirection = direction;

      lastScrollY = currentScrollY;
      frameId = 0;
    }

    function requestUpdate() {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateScrollState);
      }
    }

    updateScrollState();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return <div aria-hidden="true" className="scroll-progress" />;
}
