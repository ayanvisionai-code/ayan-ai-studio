import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import StudioHero from "@/components/StudioHero";
import { services } from "@/data/services";
import { ServiceVisual } from "@/components/services/ServicesShowcaseSection";
import { ImpactEstimate, RoutingExample } from "./ServiceTools";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AI Automation, Web Development, Local SEO & AI Chat Assistants | Ayan AI Studio",
  description: "Trace where time and enquiries slip away. Compare four ways to fix the problem and estimate the impact using your own numbers.",
};

import OutcomeStory from "@/components/OutcomeStory";

export default function SolutionsPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="solutions"
        label="Services"
        title={<>More customers. <span>More time for them.</span></>}
      >
        Choose what you want to grow. See how a small change can give you more time, calls or sales.
      </StudioHero>

      <nav id="explore" aria-label="Find a service by problem" className={styles.choices}>
        {services.map(service => (
          <a key={service.id} href={`#${service.id}`} style={{ "--tone": service.accent } as CSSProperties}>
            <Image src={`/services/icon-${service.icon}.png`} width={76} height={76} alt="" />
            <ArrowDownRight size={21} aria-hidden="true" />
            <strong>{service.name}</strong>
            <span>{service.problem}</span>
          </a>
        ))}
      </nav>

      {services.map((service, index) => (
        <section key={service.id} id={service.id} className={styles.service}
          style={{ "--tone": service.accent } as CSSProperties} aria-labelledby={`title-${service.id}`}>
          <div className={styles.lead}>
            <div>
              <h2 id={`title-${service.id}`}>0{index + 1} / {service.name}</h2>
              <h3>{service.outcome}</h3>
              <p>{service.cause}</p>
              <p>{service.fix}</p>
              <Link className={styles.inquiry} href={`/start?service=${service.id}`}>
                Request an email review <ArrowRight size={17} />
              </Link>
            </div>
            <div className={styles.scene}>
              <ServiceVisual id={service.id} />
              {(service.id === "websites" || service.id === "local-seo") && (
                <small>Illustrative dashboard · Example data</small>
              )}
            </div>
          </div>
          <OutcomeStory service={service} />
          {service.id === "automation" && <RoutingExample />}
          <details className={styles.example}>
            <summary>Three checks you can run today</summary>
            <ol>{service.checks.map(check => <li key={check}>{check}</li>)}</ol>
          </details>
          <ImpactEstimate service={service} />
          <p className={styles.measure}><strong>What to count</strong> {service.measure}</p>
        </section>
      ))}
    </main>
  );
}
