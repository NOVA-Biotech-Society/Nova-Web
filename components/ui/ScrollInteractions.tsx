"use client";

import { useEffect } from "react";

export function ScrollInteractions() {
  useEffect(() => {
    let frameId = 0;
    let lastScrollY = window.scrollY;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function clamp(value: number) {
      return Math.min(Math.max(value, 0), 1);
    }

    function updateScrollScenes() {
      if (reducedMotionQuery.matches) {
        return;
      }

      const viewportHeight = window.innerHeight;
      const scenes = document.querySelectorAll<HTMLElement>("[data-scroll-scene]");

      scenes.forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const progress = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height));

        scene.style.setProperty("--scene-progress", progress.toFixed(4));
        scene.style.setProperty("--product-y", `${(0.5 - progress) * 42}px`);
        scene.style.setProperty("--product-scale", String(0.965 + progress * 0.075));
        scene.style.setProperty("--product-frame-scale", String(0.985 + progress * 0.03));
        scene.style.setProperty("--product-rotate", `${(progress - 0.5) * 2.4}deg`);
        scene.style.setProperty("--product-axis-scale", String(0.72 + progress * 0.56));
        scene.style.setProperty("--product-side-shift", `${(progress - 0.5) * 18}px`);
        scene.style.setProperty("--product-base-y", `${(progress - 0.5) * -22}px`);
      });
    }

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
      updateScrollScenes();

      lastScrollY = currentScrollY;
      frameId = 0;
    }

    function requestUpdate() {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateScrollState);
      }
    }

    function scrollToHashTarget() {
      if (!window.location.hash) {
        return;
      }

      const targetId = decodeURIComponent(window.location.hash.slice(1));
      const target = document.getElementById(targetId);

      if (!target) {
        return;
      }

      const header = document.querySelector<HTMLElement>(".site-header");
      const headerOffset = header ? header.getBoundingClientRect().height + 16 : 96;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        behavior: "auto",
        top: Math.max(targetTop, 0),
      });
      requestUpdate();
    }

    function scheduleHashScroll() {
      window.requestAnimationFrame(() => {
        scrollToHashTarget();
        window.setTimeout(scrollToHashTarget, 120);
        window.setTimeout(scrollToHashTarget, 420);
      });
    }

    updateScrollState();
    scheduleHashScroll();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", scheduleHashScroll);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", scheduleHashScroll);

      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return <div aria-hidden="true" className="scroll-progress" />;
}
