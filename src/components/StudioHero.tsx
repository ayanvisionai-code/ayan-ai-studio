import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./StudioHero.module.css";

const actions = {
  perspective: "Explore our thinking",
  methodologies: "Explore our approach",
  solutions: "Explore services",
  transformations: "Browse case studies",
  insights: "Browse essays",
  lab: "Explore the lab",
  principles: "Read the principles",
  resources: "Browse resources",
  website: "Explore the projects",
  "website-plus-applications": "Explore Rongdhonu",
  "custom-applications": "Explore AgencyOS",
  automations: "Explore the workflow",
};

const previews: Partial<Record<keyof typeof actions, string>> = {
  website: "/paper-museum-hero.jpg",
  "website-plus-applications": "/rongdhonu-home.jpg",
  "custom-applications": "/agencyos-dashboard.png",
  automations: "/lab_lead_pipeline_1784544885964.png",
};

interface StudioHeroProps {
  page: keyof typeof actions | "start";
  label: ReactNode;
  title: ReactNode;
  children: ReactNode;
}

export default function StudioHero({ page, label, title, children }: StudioHeroProps) {
  const compact = page === "start";
  const preview = compact ? undefined : previews[page];
  return (
    <header className={styles.hero} data-compact={compact}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          {preview && (
            <Link className={styles.back} href="/transformations">
              <ArrowLeft size={16} /> Transformations
            </Link>
          )}
          <div className={styles.label}>{label}</div>
          <h1>{title}</h1>
          <p>{children}</p>
          {!compact && (
            <a className={styles.action} href="#explore">
              {actions[page]} <ArrowDown size={17} />
            </a>
          )}
        </div>
        {!compact && (
          <div className={styles.art} aria-hidden="true">
            <Image
              className={preview ? styles.screen : styles.sculpture}
              src={preview ?? `/studio/${page}.webp`}
              alt=""
              width={960}
              height={preview ? 560 : 960}
              sizes="(max-width: 760px) 68vw, (max-width: 1400px) 40vw, 530px"
              loading="eager"
              fetchPriority="high"
              unoptimized={!preview}
            />
          </div>
        )}
      </div>
    </header>
  );
}
