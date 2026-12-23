"use client";

import { useEffect, useRef } from "react";
import type { Application } from "@splinetool/runtime";
import styles from "./StudioHero.module.css";

const growthScene = "https://prod.spline.design/RYEAZ2oYWYbpSrbL/scene.splinecode";

export default function StudioSculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const canvas = node;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let resize: ResizeObserver | undefined;
    let app: Application | undefined;
    let visible = false;
    let disposed = false;
    let loading = false;
    let frame = 0;
    let last = 0;
    let x = 0, y = 0;

    function point(event: PointerEvent) {
      const bounds = canvas.getBoundingClientRect();
      x = (event.clientX - bounds.left) / bounds.width - .5;
      y = (event.clientY - bounds.top) / bounds.height - .5;
    }
    function reset() { x = y = 0; }

    async function load() {
      loading = true;
      const { Application } = await import("@splinetool/runtime");
      if (disposed) return;
      const scene = new Application(canvas, { renderMode: "manual" });
      app = scene;
      await scene.load(growthScene);
      if (disposed) return;
      const chart = scene.findObjectByName("Growth Orbit");
      if (!chart) throw new Error("Growth Orbit is missing from the export");
      scene.setBackgroundColor("transparent");
      if (scene.controls?.orbitControls) scene.controls.orbitControls.enabled = false;
      // Give the export's built-in attribution a separate row at small sizes.
      const originalY = chart.position.y;
      const originalScale = { x: chart.scale.x, y: chart.scale.y, z: chart.scale.z };
      function fit() {
        if (!chart) return;
        const narrow = canvas.clientWidth < 470;
        const ratio = narrow ? .83 : .97;
        chart.position.y = originalY + (narrow ? 54 : 14);
        chart.scale.x = originalScale.x * ratio;
        chart.scale.y = originalScale.y * ratio;
        chart.scale.z = originalScale.z * ratio;
        scene.requestRender();
      }
      resize = new ResizeObserver(fit);
      resize.observe(canvas);
      fit();
      const baseX = chart.rotation.x;
      const baseY = chart.rotation.y;

      function draw(now: number) {
        if (disposed || !visible || !motion.matches || document.hidden || !chart) return;
        frame = requestAnimationFrame(draw);
        if (now - last < 40) return;
        last = now;
        chart.rotation.y += (baseY + Math.sin(now / 2100) * .12 + x * .78 - chart.rotation.y) * .14;
        chart.rotation.x += (baseX + y * .55 - chart.rotation.x) * .14;
        scene.requestRender();
      }
      animate = draw;
      loading = false;
      scene.requestRender();
      canvas.dataset.ready = "true";
      refresh();
    }

    let animate: FrameRequestCallback | undefined;
    function refresh() {
      cancelAnimationFrame(frame);
      if (!visible || !motion.matches || document.hidden || disposed) return;
      if (animate) frame = requestAnimationFrame(animate);
      else if (!loading) load().catch(() => {
        app?.dispose();
        app = undefined;
        delete canvas.dataset.ready;
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove", point);
    canvas.addEventListener("pointerleave", reset);
    canvas.addEventListener("pointerup", reset);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      disposed = true;
      observer.disconnect();
      resize?.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", point);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("pointerup", reset);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      app?.dispose();
    };
  }, []);

  return <canvas className={styles.model} ref={ref} />;
}
