"use client";

import { useEffect, useRef, useState } from "react";
import type { Application } from "@splinetool/runtime";
import styles from "./HeroSplineEarth.module.css";

const SPLINE_EARTH_SCENE_URL =
  process.env.NEXT_PUBLIC_SPLINE_EARTH_URL?.trim() ||
  "/hero-earth.spline";

/**
 * Interactive Spline 3D Earth component for the homepage hero.
 * Reuses the exact same @splinetool/runtime `new Application(canvas)`
 * architecture as `SplineSceneViewer.tsx` (AI Automation section).
 */
export default function HeroSplineEarth() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<Application | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let isCancelled = false;

    const init = async () => {
      try {
        const testCanvas = document.createElement("canvas");
        const gl =
          testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
        if (!gl) {
          throw new Error("WebGL is not supported");
        }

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

        try {
          app.play?.();
        } catch {
          // ignore if play() is not applicable
        }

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
      if (appRef.current) {
        try {
          appRef.current.dispose();
        } catch {
          // ignore
        }
        appRef.current = null;
      }
    };
  }, []);

  return (
    <div className={styles.earthStage}>
      {/* Subtle atmospheric illumination behind the transparent WebGL Earth */}
      <div className={styles.atmosphereHalo} aria-hidden="true" />

      {hasError ? (
        <div
          className={styles.errorFallback}
          role="img"
          aria-label="Stylized dark navy Earth with cyan atmospheric rim lighting"
        >
          <div className={styles.fallbackPlanet}>
            <div className={styles.fallbackTerminator} />
            <div className={styles.fallbackAtmosphere} />
          </div>
        </div>
      ) : (
        <div ref={containerRef} className={styles.canvasFrame}>
          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D Earth — Ayan AI Studio global digital systems"
            className={`${styles.splineCanvas} ${
              isLoaded ? styles.splineCanvasVisible : ""
            }`}
          />
        </div>
      )}
    </div>
  );
}
