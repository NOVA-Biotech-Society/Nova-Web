"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ProsthesisScene = dynamic(
  () => import("@/components/ui/ProsthesisScene").then((mod) => mod.ProsthesisScene),
  { ssr: false },
);

type ProsthesisSceneLazyProps = {
  className?: string;
  modelSrc?: string;
};

/**
 * Defers loading the Three.js scene (and the `three` chunk) until the canvas is
 * near the viewport. Renders a lightweight CSS placeholder until then so the
 * heavy bundle never blocks the initial render.
 */
export function ProsthesisSceneLazy({ className, modelSrc }: ProsthesisSceneLazyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const node = containerRef.current;

    if (!node || shouldRender) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setShouldRender(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div
      className={["prosthesis-3d-scene", className ?? ""].filter(Boolean).join(" ")}
      ref={containerRef}
    >
      {shouldRender ? <ProsthesisScene modelSrc={modelSrc} /> : null}
    </div>
  );
}
