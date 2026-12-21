"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import styles from "./SplineSceneViewer.module.css";

interface SplineSceneViewerProps {
  url?: string;
  className?: string;
  fallback?: React.ReactNode;
  label?: string;
  disableZoom?: boolean;
  compressedUrl?: string;
}

export default function SplineSceneViewer({
  url = "/scene.splinecode",
  className = "",
  fallback,
  label,
  disableZoom = false,
  compressedUrl,
}: SplineSceneViewerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const appRef = useRef<any>(null);
  const isInitializedRef = useRef(false);
  const hasFallback = Boolean(fallback);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isCancelled = false;
    const controller = new AbortController();

    const startLoading = async () => {
      if (isInitializedRef.current || isCancelled) return;
      isInitializedRef.current = true;

      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const [{ Application }, bytes] = await Promise.all([
          import("@splinetool/runtime"),
          compressedUrl && typeof DecompressionStream !== "undefined"
            ? fetch(compressedUrl, { signal: controller.signal })
                .then((response) => {
                  if (!response.ok || !response.body) return null;
                  const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
                  return new Response(stream).arrayBuffer();
                })
                .catch(() => null)
            : null,
        ]);
        if (isCancelled || !canvasRef.current) return;

        const app = new Application(canvasRef.current);
        appRef.current = app;

        // Try local model first; fallback to remote URL if needed
        const primaryUrl = url;
        const fallbackUrl =
          "https://prod.spline.design/asbzzgfkFPt8bELG/scene.splinecode";

        try {
          if (bytes) await app.start(bytes);
          else await app.load(primaryUrl);
        } catch (loadErr) {
          if (primaryUrl !== "/scene.splinecode") throw loadErr;
          console.warn(
            "Primary spline load failed, trying fallback URL:",
            loadErr
          );
          if (!isCancelled) {
            await app.load(fallbackUrl);
          } else {
            throw loadErr;
          }
        }

        if (!isCancelled) {
          try {
            app.play();
            if (disableZoom && app.controls?.orbitControls) {
              app.controls.orbitControls.enableZoom = false;
            }
          } catch {
            // ignore if play is not available
          }
          setIsLoaded(true);
        }
      } catch (err) {
        console.warn(
          "Spline runtime failed to initialize, using high-fidelity fallback:",
          err
        );
        if (!isCancelled) {
          setHasError(true);
        }
      }
    };

    // Give the larger robot scene extra lead time before it enters view.
    // and toggle play/stop to optimize background rendering
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!isInitializedRef.current) {
            startLoading();
          } else if (appRef.current && typeof appRef.current.play === "function") {
            try {
              appRef.current.play();
            } catch {
              // ignore
            }
          }
        } else {
          // Pause rendering loop when scrolled away to conserve GPU resources
          if (appRef.current && typeof appRef.current.stop === "function") {
            try {
              appRef.current.stop();
            } catch {
              // ignore
            }
          }
        }
      },
      { rootMargin: compressedUrl ? "400px 0px 1400px" : "400px" }
    );

    observer.observe(container);

    // 2. Safety fallback timer: guarantee load starts within 2.5s even if IntersectionObserver delays
    const timer = !hasFallback ? setTimeout(() => {
      if (!isInitializedRef.current && !isCancelled) {
        startLoading();
      }
    }, 2500) : undefined;

    return () => {
      isCancelled = true;
      controller.abort();
      clearTimeout(timer);
      observer.disconnect();
      if (appRef.current) {
        try {
          appRef.current.dispose();
        } catch {
          // ignore
        }
        appRef.current = null;
      }
      isInitializedRef.current = false;
    };
  }, [url, hasFallback, disableZoom, compressedUrl]);

  if (hasError && fallback) return <>{fallback}</>;

  return (
    <div ref={containerRef} data-ready={isLoaded} className={`${styles.splineWrapper} ${className}`}>
      {/* Background ambient radial glow matching scene's purple radiance */}
      <div className={styles.ambientBackdrop} aria-hidden="true" />

      {/* High-fidelity static illustration fallback (shown while loading or on WebGL failure) */}
      {!fallback && <div
        className={`${styles.fallbackContainer} ${
          isLoaded && !hasError ? styles.fallbackHidden : styles.fallbackVisible
        }`}
        aria-hidden={isLoaded}
      >
        <Image
          src="/services/ai-automation-fallback.png"
          alt="AI Automation 3D Visual"
          width={520}
          height={500}
          priority
          className={styles.fallbackImg}
        />
      </div>}

      {/* Native WebGL Canvas for 3D Interactive Model */}
      {!hasError && (
        <canvas
          ref={canvasRef}
          aria-label={label}
          className={`${styles.splineCanvas} ${
            isLoaded ? styles.canvasVisible : styles.canvasHidden
          }`}
        />
      )}
    </div>
  );
}
