import InsightsBook from "./InsightsBook";
import ProjectGallery from "./ProjectGallery";
import ServiceHub from "./ServiceHub";
import CustomerJourney from "./CustomerJourney";
import PerspectiveLens from "./PerspectiveLens";
import StudioSculpture from "./StudioSculpture";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./StudioHero.module.css";

const actions = {
  perspective: "Explore our thinking",
  methodologies: "Compare the steps",
  solutions: "Explore services",
  transformations: "Browse case studies",
  insights: "Find my next step",
  lab: "Explore the lab",
  principles: "Read the principles",
  resources: "Browse resources",
  website: "Explore the projects",
  "website-plus-applications": "Explore Rongdhonu",
  "custom-applications": "Explore AgencyOS",
  automations: "See the quick reply",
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
  const interactive = page === "solutions" || page === "transformations" || page === "insights";
  const compact = page === "start";
  const preview = compact ? undefined : previews[page];
  const artwork = page === "perspective" ? "optical-lens" : compact ? "solutions" : page;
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
        <div className={styles.art} aria-hidden={!interactive}>
          {page === "insights" ? <InsightsBook /> :
            page === "transformations" ? <ProjectGallery /> :
            page === "solutions" ? <ServiceHub /> :
            page === "methodologies" ? <CustomerJourney /> : (
            <>
              <Image className={preview ? styles.preview : page === "perspective" ? styles.sculpture : `${styles.sculpture} ${styles.blended}`}
                src={preview ?? `/studio/${artwork}.webp`}
                alt="" width={960} height={preview ? 560 : 960}
                sizes="(max-width: 760px) 68vw, (max-width: 1400px) 40vw, 520px"
                loading="eager" unoptimized={!preview} />
              {page === "perspective" ? <PerspectiveLens /> : !preview && <StudioSculpture />}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
