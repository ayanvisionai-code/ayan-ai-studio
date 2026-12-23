"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./CaseStudiesSection.module.css";

interface CaseStudyItem {
  id: string;
  client: string;
  category: string;
  accent: string;
  image: string;
  alt: string;
  href: string;
  description: string;
  params: {
    label: string;
    value: string;
  }[];
}

const caseStudiesData: CaseStudyItem[] = [
  {
    id: "paper-museum",
    client: "Paper Museum",
    category: "Retail website",
    accent: "#3CFBD2",
    image: "/paper-museum-hero.jpg",
    alt: "Paper Museum stationery and gift collections",
    href: "/transformations/website#paper-museum",
    description: "Shoppers compare gifts and ask the shop about an item on WhatsApp.",
    params: [
      { label: "Browse", value: "Gifts" },
      { label: "See", value: "Photos" },
      { label: "Pick", value: "An item" },
      { label: "Ask", value: "In chat" },
    ],
  },
  {
    id: "privet-jets",
    client: "Privet Jets",
    category: "Travel website",
    accent: "#66c6ff",
    image: "/privet-jets-hero.jpg",
    alt: "Privet Jets charter website",
    href: "/transformations/website#privet-jets",
    description: "Travellers compare aircraft and share their plans with the flight team.",
    params: [
      { label: "Browse", value: "Fleet" },
      { label: "See", value: "Cabins" },
      { label: "Plan", value: "A trip" },
      { label: "Ask", value: "For a jet" },
    ],
  },
  {
    id: "lead-routing",
    client: "Sales requests",
    category: "AI Automation / Studio demo",
    accent: "#b595ff",
    image: "/lab_lead_pipeline_1784544885964.png",
    alt: "How a sales request reaches the right person",
    href: "/transformations/automations#sales",
    description: "Chat collects the details so a salesperson can focus on the buyer's question.",
    params: [
      { label: "Ask", value: "Needs" },
      { label: "Check", value: "Timing" },
      { label: "Save", value: "Details" },
      { label: "Alert", value: "Sales" },
    ],
  },
];

export default function CaseStudiesSection() {
  return (
    <section className={styles.section} id="cases">
      {/* Background pattern */}
      <div className={styles.bgPattern} aria-hidden="true" />

      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.subtitleWrapper}>
            <div className={`${styles.laserLine} ${styles.laserLineLeft}`} />
            <span className={styles.subtitleText}>Case Studies</span>
            <div className={`${styles.laserLine} ${styles.laserLineRight}`} />
          </div>

          <h2 className={styles.title}>
            From a question <br />
            <span className={styles.titleGradient}>to a request.</span>
          </h2>

          <p className={styles.description}>
            Explore two websites and a studio demo that helps a sales team reply.
          </p>
        </div>

        {/* 3 Staggered Column Case Study Cards */}
        <div className={styles.resultsGrid}>
          {caseStudiesData.map((item, idx) => {
            const staggerClass =
              idx === 0
                ? styles.staggerCol1
                : idx === 1
                ? styles.staggerCol2
                : styles.staggerCol3;

            return (
              <div key={item.id} className={staggerClass}>
                <Link
                  href={item.href}
                  className={styles.caseCard}
                  style={{ "--card-accent": item.accent } as React.CSSProperties}
                >
                  {/* Glowing Neon Ambient Shadow */}
                  <div
                    className={styles.neonShadow}
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />

                  {/* Card Container */}
                  <div className={styles.cardWrapper}>
                    {/* Top Neon Tab */}
                    <div
                      className={styles.neonTopTab}
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: `0 0 16px ${item.accent}`,
                      }}
                      aria-hidden="true"
                    />

                    {/* Poster Frame */}
                    <div className={styles.posterFrame}>
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className={styles.posterImage}
                      />
                      <div className={styles.posterOverlay} />
                      <span className={styles.categoryBadge}>{item.category}</span>
                    </div>

                    {/* Content Body */}
                    <div className={styles.contentArea}>
                      <h3 className={styles.cardTitle}>{item.client}</h3>
                      <p className={styles.cardDescription}>{item.description}</p>

                      {/* 4-Column Parameter Grid */}
                      <div className={styles.paramsGrid}>
                        {item.params.map((param, pIdx) => (
                          <div key={pIdx} className={styles.paramBox}>
                            <span className={styles.paramLabel}>{param.label}</span>
                            <span className={styles.paramValue}>{param.value}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA link */}
                      <div className={styles.ctaRow}>
                        <span className={styles.ctaText}>
                          {item.id === "lead-routing" ? "See the studio demo" : "View case study"} →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className={styles.viewAllBtnWrapper}>
          <Link href="/transformations" className="btn-growrev-secondary">
            Explore all projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
