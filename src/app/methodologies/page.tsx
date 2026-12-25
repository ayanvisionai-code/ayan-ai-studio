import { pageMetadata } from "@/lib/search";
import Link from "next/link";
import { paths } from "@/data/customerPaths";
import { services } from "@/data/services";
import StudioHero from "@/components/StudioHero";
import OutcomeStory from "@/components/OutcomeStory";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/methodologies",
  "How AI Consulting Works | Ayan AI Studio",
  "See how a faster reply, a clear website and a local listing help more people book.",
);

export default function MethodologiesPage() {
  return (
    <main className="studio-page">
      <StudioHero page="methodologies" label="How we work"
        title={<>Make it easy to <span>become a customer.</span></>}>
        An AI consultant follows one customer request, finds where it slows down and tests a fix with your team. Then we compare replies, bookings and time spent.
      </StudioHero>
      <div id="explore" className={styles.wrap}>
        <p>Pick a goal. Compare a common way of working with the new steps. Use these guides to measure the change in your own business.</p>
        <nav aria-label="Choose a goal">
          {services.map(s => <a key={s.id} href={`#${s.id}`}>{s.problem} ↓</a>)}
        </nav>
        {services.map(s => (
          <section key={s.id} id={s.id}>
            <span className="section-eyebrow">{s.name}</span>
            <h2>{s.outcome}</h2>
            <p>{s.cause} {s.fix}</p>
            <OutcomeStory service={s} />
            <Link href={paths[s.id].source}>{paths[s.id].link} &rarr;</Link>
            <Link href={`/solutions#estimate-${s.id}`}>Try your own numbers →</Link>
          </section>
        ))}
        <Link className="btn-growrev-primary" href="/start">Request an email review →</Link>
      </div>
    </main>
  );
}
