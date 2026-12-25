import { pageMetadata } from "@/lib/search";
import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown, Globe, MessagesSquare, Workflow } from "lucide-react";
import { getService } from "@/data/services";
import { getEntriesByCategory } from "@/data/transformationPortfolio";
import StudioHero from "@/components/StudioHero";
import OutcomeStory from "@/components/OutcomeStory";
import AutomationStories from "./AutomationStories";
import FurnitureDemo from "./FurnitureDemo";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/transformations",
  "AI Chat Assistant & Automation Demos | Ayan AI Studio",
  "See restaurant reservations, fashion videos and furniture shopping conversations alongside website projects and a local SEO example.",
);

const websites = getEntriesByCategory("websites");
const web = getService("websites");
const stories: Record<string, [string, string]> = {
  "paper-museum": [
    "A birthday is tomorrow. A shopper wants a gift for someone who draws, but browsing every pen and notebook takes time.",
    "They compare photos in Popular Picks and ask about one item on WhatsApp. The shop can discuss the sale straight away."
  ],
  "privet-jets": [
    "An assistant needs a flight for a team trip. Asking for cabin photos by email adds another round of messages before the team can choose.",
    "They compare three aircraft, look inside the cabins and send their trip details. The team can start on a quote sooner."
  ],
  "sweet-dishes": [
    "A family is picking a place for dinner. If they have to call to find out what’s on the menu, they may choose another spot.",
    "They browse dishes together, see the dining room and request a table. Staff spend less time reading out the menu."
  ],
  blueice: [
    "A family comparing stays wants to see the rooms and nearby walks. The host spends evenings sending the same photos to each guest.",
    "The family explores rooms and local trips online. Their first message to the host can be about available dates."
  ],
};
const seo = getService("local-seo");

export default function TransformationsPage() {
  return (
    <main className="studio-page">
      <StudioHero page="transformations" label="Transformations"
        title={<>What makes a customer <span>say yes?</span></>}>
        A diner needs a menu. A shopper needs advice. See how a clear answer can turn a question into a booking or a sale.
      </StudioHero>
      <div className={styles.wrap} id="explore">
        <nav className={styles.jump} aria-label="Browse projects">
          <a href="#websites"><Globe aria-hidden />Websites<ArrowDown aria-hidden /></a>
          <a href="#automations"><Workflow aria-hidden />Automations<ArrowDown aria-hidden /></a>
          <a href="#chat-assistants"><MessagesSquare aria-hidden />AI Chat Assistant<ArrowDown aria-hidden /></a>
        </nav>
        <section id="websites">
          <small>Website projects · Example customer journeys</small>
          <h2>{web.name}</h2>
          <div className={styles.grid}>
            {websites.map(({ slug, title, images }) => (
              <Link key={slug} className={styles.project} href={`/transformations/website#${slug}`}>
                <Image src={images[0].src} width={images[0].width} height={images[0].height} alt={images[0].alt} sizes="(max-width: 720px) 90vw, (max-width: 1300px) 44vw, 560px" />
                <div>
                  <h3>{title}</h3>
                  <p>{stories[slug][0]}</p>
                  <p>{stories[slug][1]}</p>
                  <span>Explore {title} <ArrowUpRight size={17} /></span>
                </div>
              </Link>
            ))}
          </div>
          <details>
            <summary>Compare the steps for a homestay guest <ChevronDown /></summary>
            <p>Compare a typical phone enquiry with the options on the Lakhey Lachen site.</p>
            <OutcomeStory service={web} />
          </details>
        </section>
        <section id="automations" aria-labelledby="automation-title">
          <div className={styles.demoHeading}>
            <h2 id="automation-title">Automations</h2>
            <nav aria-label="Automation demos">
              <a href="#restaurant">Restaurant assistant <ArrowDown aria-hidden /></a>
              <a href="#fashion">Fashion videos <ArrowDown aria-hidden /></a>
            </nav>
          </div>
          <AutomationStories />
        </section>
        <FurnitureDemo />
        <section>
          <small>Local SEO</small>
          <h2>How nearby customers find you</h2>
          <article id={seo.id} style={{ "--tone": seo.accent } as CSSProperties}>
            <div className={styles.row}>
              <div>
                <small>Example only · Results coming soon</small>
                <h3>Is the shop open on Sunday?</h3>
                <p>A neighbour searches for a shop open on Sunday. Unclear hours can send them down the street. With current hours, directions and a phone number on Google, they can call or visit. Track calls and visits to see what changes.</p>
              </div>
              <Link href="/solutions#local-seo">Check my local visibility →</Link>
            </div>
            <details>
              <summary aria-label="Compare before and after for Local SEO">Compare before and after <ChevronDown /></summary>
              <OutcomeStory service={seo} />
            </details>
          </article>
        </section>
        <aside className={styles.row}>
          <h3>Custom applications</h3>
          <div><Link href="/transformations/custom-applications">AgencyOS · Team workspace ↗</Link><p>A client calls about a bill. The team can check tasks and invoices together and answer on the call.</p></div>
          <div><Link href="/transformations/website-plus-applications">Rongdhonu · Art gallery ↗</Link><p>A show opens tomorrow. Staff add each artwork once so visitors can browse online while the team prepares the room.</p></div>
        </aside>
        <footer><h2>Where do your customers pause?</h2>
          <Link className="btn-growrev-primary" href="/insights#explore">Find my next step →</Link>
          <Link href="/start">Request an email review →</Link>
        </footer>
      </div>
    </main>
  );
}
