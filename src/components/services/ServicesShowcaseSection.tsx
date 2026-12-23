"use client";

import React from "react";
import Link from "next/link";
import { services, serviceUrl, type Service } from "@/data/services";
import SplineSceneViewer from "./SplineSceneViewer";
import {
  WebArchitectureVisual,
  LocalSeoVisual,
  ChatAssistantsVisual,
} from "./ServiceShowcaseVisuals";
import styles from "./ServicesShowcaseSection.module.css";

interface ServiceShowcaseItem {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  accent: string;
  blocks: {
    label: string;
    text: string;
  }[];
  ctaText: string;
  ctaHref: string;
  visualAlignment: "left" | "right";
  VisualComponent: React.ComponentType;
}

const showcaseServices: ServiceShowcaseItem[] = [
  {
    id: "ai-automation",
    eyebrow: "01 / CORE SERVICE",
    headline: services[0].name,
    description: services[0].fix,
    accent: "#9333EA",
    blocks: [
      {
        label: "WHAT CHANGES",
        text: "A new request goes straight to the right person.",
      },
      {
        label: "YOUR RESULT",
        text: "Your team has more time to talk to customers.",
      },
    ],
    ctaText: "Explore AI Automation →",
    ctaHref: serviceUrl(services[0]),
    visualAlignment: "left",
    VisualComponent: () => (
      <SplineSceneViewer url="/scene.splinecode" />
    ),
  },
  {
    id: "web-development",
    eyebrow: "02 / DIGITAL EXPERIENCE",
    headline: services[1].name,
    description: services[1].fix,
    accent: "#38BDF8",
    blocks: [
      {
        label: "CLEAR OFFER",
        text: "Show what you sell and who it helps.",
      },
      {
        label: "QUICK PAGES",
        text: "Customers can browse on a phone.",
      },
      {
        label: "EASY CONTACT",
        text: "One tap opens the quote form.",
      },
    ],
    ctaText: "Explore Web Development →",
    ctaHref: serviceUrl(services[1]),
    visualAlignment: "right",
    VisualComponent: WebArchitectureVisual,
  },
  {
    id: "local-seo",
    eyebrow: "03 / LOCAL VISIBILITY",
    headline: services[2].name,
    description: services[2].fix,
    accent: "#10B981",
    blocks: [
      {
        label: "YOUR LISTING",
        text: "People see your hours and number.",
      },
      {
        label: "YOUR AREA",
        text: "Show customers where you work.",
      },
      {
        label: "YOUR RESULTS",
        text: "Count calls and bookings from each area.",
      },
    ],
    ctaText: "Explore Local SEO →",
    ctaHref: serviceUrl(services[2]),
    visualAlignment: "left",
    VisualComponent: LocalSeoVisual,
  },
  {
    id: "chat-assistants",
    eyebrow: "04 / INTELLIGENT CONVERSATIONS",
    headline: services[3].name,
    description: services[3].fix,
    accent: "#FD6BC4",
    blocks: [
      {
        label: "QUICK ANSWERS",
        text: "Share answers your team approves.",
      },
      {
        label: "USEFUL DETAILS",
        text: "Ask what the customer needs and when.",
      },
      {
        label: "PERSONAL HELP",
        text: "The right person can pick up the chat.",
      },
    ],
    ctaText: "Explore AI Chat Assistants →",
    ctaHref: serviceUrl(services[3]),
    visualAlignment: "right",
    VisualComponent: () => (
      <SplineSceneViewer
        url="/assistant-robot.spline"
        compressedUrl="/assistant-robot.spline.gz"
        disableZoom
        className={styles.assistantRobot}
        label="Interactive AI chat assistant robot"
        fallback={<ChatAssistantsVisual />}
      />
    ),
  },
];

export function ServiceVisual({ id }: { id: Service["id"] }) {
  const Visual = showcaseServices.find(item => item.ctaHref === `/solutions#${id}`)?.VisualComponent;
  return Visual ? <Visual /> : null;
}

export default function ServicesShowcaseSection() {
  return (
    <section className={styles.sectionContainer} id="showcase">
      {/* Background ambient lighting */}
      <div className={styles.sectionAmbientGlow} aria-hidden="true" />

      <div className={styles.contentWrapper}>
        {showcaseServices.map((service, index) => {
          const Visual = service.VisualComponent;
          const isVisualLeft = service.visualAlignment === "left";

          return (
            <article
              key={service.id}
              id={service.id === "chat-assistants" ? service.id : undefined}
              className={`${styles.serviceRow} ${isVisualLeft ? styles.visualLeftRow : styles.visualRightRow}`}
              style={{ "--service-accent": service.accent } as React.CSSProperties}
            >
              {/* Visual Column */}
              <div className={styles.visualCol}>
                <Visual />
              </div>

              {/* Editorial Copy Column */}
              <div className={styles.copyCol}>
                {/* Eyebrow */}
                <span className={styles.eyebrow}>{service.eyebrow}</span>

                {/* Main Headline */}
                <h3 className={styles.headline}>{service.headline}</h3>

                {/* Introductory Description */}
                <p className={styles.description}>{service.description}</p>

                {/* Supporting Information Blocks */}
                <div
                  className={`${styles.blocksGrid} ${
                    service.blocks.length === 2
                      ? styles.blocksGridTwo
                      : styles.blocksGridThree
                  }`}
                >
                  {service.blocks.map((block, bIdx) => (
                    <div key={bIdx} className={styles.blockItem}>
                      <h4 className={styles.blockLabel}>{block.label}</h4>
                      <p className={styles.blockText}>{block.text}</p>
                    </div>
                  ))}
                </div>

                {/* Primary CTA */}
                <div className={styles.ctaRow}>
                  <Link href={service.ctaHref} className={styles.primaryCta}>
                    <span>{service.ctaText}</span>
                  </Link>
                </div>
              </div>

              {/* Row subtle divider */}
              {index < showcaseServices.length - 1 && (
                <div className={styles.rowDivider} aria-hidden="true" />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
