"use client";

import { useEffect, useRef } from "react";

export function HeroVideoBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const videos = Array.from(root.querySelectorAll("video"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let swapTimer = 0;
    let pauseTimer = 0;
    let current = 0;
    let running = false;

    const update = () => {
      const hero = root.parentElement?.getBoundingClientRect();
      if (hero) {
        const shift = Math.max(0, Math.min(86, -hero.top * 0.16));
        root.style.setProperty("--hero-shift", `${shift.toFixed(1)}px`);
      }
      frame = 0;
    };

    const onScroll = () => {
      if (reduceMotion.matches || frame) return;
      frame = requestAnimationFrame(update);
    };

    const clearTimers = () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(pauseTimer);
    };

    const scheduleSwap = () => {
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(swapVideo, 6400);
    };

    const swapVideo = async () => {
      if (!running) return;
      const outgoing = videos[current];
      const nextIndex = current === 0 ? 1 : 0;
      const incoming = videos[nextIndex];

      incoming.currentTime = 0;
      try {
        await incoming.play();
        incoming.classList.add("is-active");
        outgoing.classList.remove("is-active");
        current = nextIndex;
        pauseTimer = window.setTimeout(() => {
          outgoing.pause();
          outgoing.currentTime = 0;
        }, 1250);
      } finally {
        scheduleSwap();
      }
    };

    const startVideos = () => {
      if (running || reduceMotion.matches) return;
      running = true;
      clearTimers();
      current = 0;
      videos[0].classList.add("is-active");
      videos[1].classList.remove("is-active");
      videos[0].currentTime = 0;
      videos[1].pause();
      videos[0].play().catch(() => undefined);
      scheduleSwap();
    };

    const stopVideos = () => {
      running = false;
      clearTimers();
      videos.forEach((video) => video.pause());
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startVideos();
      else stopVideos();
    }, { threshold: 0.05 });

    observer.observe(root);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      stopVideos();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="hero__media hero-motion" ref={rootRef} aria-hidden="true">
      <div className="hero-video__track">
        <video className="hero-video hero-video--one is-active" muted loop playsInline preload="auto" poster="/images/solnechnaya-stanciya-gostevoy-dom-krym.webp">
          <source src="/video/gostevoy-dom-solnechnaya-stanciya-krym.mp4" type="video/mp4" />
        </video>
        <video className="hero-video hero-video--two" muted loop playsInline preload="auto" poster="/images/solnechnye-paneli-dlya-dachi-snt-krym.webp">
          <source src="/video/avtonomnyy-dom-solnechnye-paneli-krym.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
