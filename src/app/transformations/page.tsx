import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { getService } from "@/data/services";
import { getEntriesByCategory } from "@/data/transformationPortfolio";
import StudioHero from "@/components/StudioHero";
import OutcomeStory from "@/components/OutcomeStory";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Transformations | Ayan AI Studio",
  description: "Explore four website projects, a sales automation demo and practical checks for local search and AI chat.",
};

const websites = getEntriesByCategory("websites");
const web = getService("websites");
const upcoming = [
  { service: getService("automation"), status: "Studio demo · Client stories coming soon",
    text: "Follow a quote request from the first message to the person who calls back. See where your team can save time.",
    href: "/transformations/automations", action: "See the studio demo" },
  { service: getService("local-seo"), status: "Results coming soon",
    text: "Check how people find your shop, call you and book a visit. Start with your own map listing.",
    href: "/solutions#local-seo", action: "Check my local visibility" },
  { service: getService("chat-assistants"), status: "Interactive demo coming soon",
    text: "See which questions chat can answer at night and when a person takes over.",
    href: "/solutions#chat-assistants", action: "Plan my chat assistant" },
];

export default function TransformationsPage() {
  return (
    <main className="studio-page">
      <StudioHero page="transformations" label="Transformations"
        title={<>See what <span>customers can do.</span></>}>
        Shop for a gift, plan a flight or ask about a room. Explore the websites and see what takes a visitor from a question to a request.
      </StudioHero>
      <div className={styles.wrap} id="explore">
        <section>
          <small>Website case studies</small>
          <h2>{web.name}</h2>
          <div className={styles.grid}>
            {websites.map(({ slug, title, images, value }) => (
              <Link key={slug} className={styles.project} href={`/transformations/website#${slug}`}>
                <Image src={images[0].src} width={images[0].width} height={images[0].height} alt={images[0].alt} sizes="(max-width: 720px) 90vw, (max-width: 1300px) 44vw, 560px" />
                <div><h3>{title}</h3><p>{value}</p><span>Read case study <ArrowUpRight size={17} /></span></div>
              </Link>
            ))}
          </div>
          <details>
            <summary>Compare the steps for a homestay guest <ChevronDown /></summary>
            <p>Compare a typical phone enquiry with the options on the Lakhey Lachen site.</p>
            <OutcomeStory service={web} />
          </details>
        </section>
        <section>
          <small>More services</small>
          <h2>From first contact to follow-up</h2>
          {upcoming.map(({ service, status, text, href, action }) => (
            <article key={service.id} style={{ "--tone": service.accent } as CSSProperties}>
              <div className={styles.row}>
                <div><small>{status}</small><h3>{service.name}</h3><p>{text}</p></div>
                <Link href={href}>{action} →</Link>
              </div>
              <details>
                <summary aria-label={`Compare before and after for ${service.name}`}>Compare before and after <ChevronDown /></summary>
                <OutcomeStory service={service} />
              </details>
            </article>
          ))}
        </section>
        <aside className={styles.row}>
          <h3>Custom applications</h3>
          <Link href="/transformations/custom-applications">AgencyOS · Team workspace ↗</Link>
          <Link href="/transformations/website-plus-applications">Rongdhonu · Art gallery ↗</Link>
        </aside>
        <footer><h2>Where do your customers pause?</h2>
          <Link className="btn-growrev-primary" href="/insights#explore">Find my next step →</Link>
          <Link href="/start">Request an email review →</Link>
        </footer>
      </div>
    </main>
  );
}
