import { pageMetadata } from "@/lib/search";
import type { CSSProperties } from "react";
import Image from "next/image";
import StudioHero from "@/components/StudioHero";
import { services } from "@/data/services";
import { guides } from "@/data/guides";
import Guide from "./Guide";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/insights",
  "Local SEO, AI Chat & Automation Guides | Ayan AI Studio",
  "Test your local search listing, website, chat assistant and sales follow-up with practical checks for business owners.",
);

export default function InsightsPage() {
  return (
    <main className="studio-page">
      <StudioHero page="insights" label="Insights" title={<>How do you <span>win more customers?</span></>}>
        Start with one customer. Find where they pause, try a small change and check whether more people get in touch.
      </StudioHero>
      <div id="explore" className={styles.wrap}>
        <h2>What do you want to improve?</h2>
        <nav aria-label="Choose a customer guide">
          {services.map(s => <a href={`#${s.id}`} key={s.id}>
            <Image src={`/services/icon-${s.icon}.png`} alt="" width={60} height={60} />
            <span>{s.problem}</span><span aria-hidden>↓</span>
          </a>)}
        </nav>
        {services.map(s => (
          <article id={s.id} key={s.id} style={{ "--tone": s.accent } as CSSProperties}>
            <div>
              <small>{s.name}</small>
              <h2>{guides[s.id].title}</h2>
              <p>{guides[s.id].test}</p>
            </div>
            <Guide id={s.id} />
          </article>
        ))}
      </div>
    </main>
  );
}
