"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Application } from "@splinetool/runtime";
import styles from "./HeroSplineEarth.module.css";

const SPLINE_EARTH_SCENE_URL =
  process.env.NEXT_PUBLIC_SPLINE_EARTH_URL?.trim() ||
  "/hero-earth.spline";

export default function HeroSplineEarth() {
  const [enabled, setEnabled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<Application | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !container || !canvas) return;

    let visible = true;
    let ready = false;
    const sync = () => {
      if (!ready) return;
      if (visible && !document.hidden) appRef.current?.play();
      else appRef.current?.stop();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(container);
    document.addEventListener("visibilitychange", sync);

    let isCancelled = false;

    const init = async () => {
      try {
        const { Application } = await import("@splinetool/runtime");
        if (isCancelled || !canvasRef.current) return;

        // Matches SplineSceneViewer.tsx: initialize directly on a native <canvas>
        const app = new Application(canvasRef.current);
        appRef.current = app;

        await app.load(SPLINE_EARTH_SCENE_URL);
        if (isCancelled) return;

        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && typeof app.setSize === "function") {
          app.setSize(Math.round(rect.width), Math.round(rect.height));
        }

        ready = true;
        sync();
        setIsLoaded(true);
      } catch (err) {
        console.warn("Hero Spline Earth failed to initialize:", err);
        if (!isCancelled) {
          setHasError(true);
        }
      }
    };

    init();

    const ro = new ResizeObserver(() => {
      const app = appRef.current;
      if (!app || !container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && typeof app.setSize === "function") {
        app.setSize(Math.round(rect.width), Math.round(rect.height));
      }
    });
    ro.observe(container);

    return () => {
      isCancelled = true;
      ro.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (appRef.current) {
        try {
          appRef.current.dispose();
        } catch {
          // ignore
        }
        appRef.current = null;
      }
    };
  }, [enabled]);

  return (
    <div className={styles.earthStage}>
      {/* Subtle atmospheric illumination behind the transparent WebGL Earth */}
      <div className={styles.atmosphereHalo} aria-hidden="true" />

      <div ref={containerRef} className={styles.canvasFrame}
        onPointerMove={event => {
          if (enabled || event.pointerType !== "mouse") return;
          const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
          if (!connection?.saveData && window.matchMedia(
            "(min-width: 1081px) and (hover: hover) and (prefers-reduced-motion: no-preference)"
          ).matches) setEnabled(true);
        }}>
        <Image src="/earth-preview.webp" alt="Earth at night" fill unoptimized
          fetchPriority="high" loading="eager" className={styles.preview} data-ready={isLoaded} />
        {enabled && !hasError && (
          <canvas ref={canvasRef} aria-label="3D Earth"
            className={`${styles.splineCanvas} ${isLoaded ? styles.splineCanvasVisible : ""}`} />
        )}
        {!isLoaded && (
          <button type="button" className={styles.activate} disabled={enabled}
            onClick={() => setEnabled(true)} aria-live="polite">
            {hasError ? "3D unavailable" : enabled ? "Loading 3D…" : "View in 3D"}
          </button>
        )}
      </div>
    </div>
  );
}
