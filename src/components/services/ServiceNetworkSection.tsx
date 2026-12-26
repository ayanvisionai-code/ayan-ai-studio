"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { services, serviceUrl } from "@/data/services";
import Image from "next/image";
import SectionEyebrow from "@/components/SectionEyebrow";
import styles from "./ServiceNetworkSection.module.css";

const ServiceCircuit = dynamic(() => import("./ServiceCircuit"), { ssr: false });

interface ServiceItem {
  id: string;
  name: string;
  lines: string[];
  href: string;
  accent: string;
  iconSrc: string;
}

const servicesList: ServiceItem[] = [
  {
    id: "automation",
    name: services[0].name.toUpperCase(),
    lines: ["AI AUTOMATION"],
    href: serviceUrl(services[0]),
    accent: "#00F0C8",
    iconSrc: "/services/icon-ai-automation.png",
  },
  {
    id: "websites",
    name: services[1].name.toUpperCase(),
    lines: ["HIGH-CONVERTING", "WEB DEVELOPMENT"],
    href: serviceUrl(services[1]),
    accent: "#38BDF8",
    iconSrc: "/services/icon-web-dev.png",
  },
  {
    id: "localseo",
    name: services[2].name.toUpperCase(),
    lines: ["LOCAL SEO"],
    href: serviceUrl(services[2]),
    accent: "#7DFF32",
    iconSrc: "/services/icon-local-seo.png",
  },
  {
    id: "assistants",
    name: services[3].name.toUpperCase(),
    lines: ["AI CHAT ASSISTANTS"],
    href: serviceUrl(services[3]),
    accent: "#FD6BC4",
    iconSrc: "/services/icon-ai-assistants.png",
  },
];

export default function ServiceNetworkSection() {
  const [nearby, setNearby] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w <= 0) return;
      if (w >= 1200) {
        el.style.setProperty("--diagram-scale", "1");
      } else {
        // Continuous smooth scaling between 640px and 1200px
        const scale = Math.min(1, Math.max(0.48, w / 1200));
        el.style.setProperty("--diagram-scale", scale.toFixed(4));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    // The diagram is hidden on phones. Only mount its moving parts near the viewport.
    const observer = new IntersectionObserver(([entry]) => {
      setNearby(entry.isIntersecting);
    }, { rootMargin: "300px 0px" });
    observer.observe(el);
    return () => {
      observer.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <section className={styles.section} id="services">
      {/* Background ambient radiant glow */}
      <div className={styles.ambientGlow} aria-hidden="true" />

      {/* Section Header */}
      <div className={styles.sectionHeader}>
        <SectionEyebrow label="Connected Systems" variant="teal" />
        <h2 className={styles.sectionTitle}>
          Four ways to <br />
          <span className="title-gradient">grow your business.</span>
        </h2>
        <p className={styles.sectionDescription}>
          Choose a service to see how it helps people find you, get a quick reply or book a visit.
        </p>
      </div>

      {/* Interactive Connected Service Network Diagram */}
      <div className={styles.diagramWrapper} ref={wrapperRef}>
        <div className={styles.diagramViewport}>
        {nearby && <ServiceCircuit />}
        {/* ─── 06. Four Compact Charcoal Service Modules (Moved Inward) ─── */}
        {servicesList.map((svc, index) => {
          const cardClass = [
            styles.serviceModule,
            styles[`module${index + 1}`],
            hoveredCard === svc.id ? styles.moduleHovered : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <Link
              key={svc.id}
              href={svc.href}
              className={cardClass}
              onMouseEnter={() => setHoveredCard(svc.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onFocus={() => setHoveredCard(svc.id)}
              onBlur={() => setHoveredCard(null)}
            >
              {/* Left Column: 3D Dimensional Polished Icon */}
              <div className={styles.moduleIconCol}>
                <Image
                  src={svc.iconSrc}
                  alt={svc.name}
                  width={64}
                  height={64}
                  className={styles.moduleIconImg}
                />
              </div>

              {/* Right Column: Bold Condensed Uppercase Service Label */}
              <div className={styles.moduleTextCol}>
                <span className={styles.moduleTitle}>
                  {svc.lines.map((line, lIdx) => (
                    <React.Fragment key={lIdx}>
                      {line}
                      {lIdx < svc.lines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
              </div>
            </Link>
          );
        })}
        </div>
      </div>
    </section>
  );
}
