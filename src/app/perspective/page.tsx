import { pageMetadata } from "@/lib/search";
import { services, serviceUrl } from "@/data/services";
import Link from "next/link";
import Image from "next/image";
import StudioHero from "@/components/StudioHero";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/perspective",
  "Ayan Das | Founder of Ayan AI Studio",
  "Meet Ayan Das and see how he approaches AI consulting, from understanding a customer enquiry to choosing which steps to automate.",
);

export default function PerspectivePage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="perspective"
        label="How we think"
        title={<>See your business <span>through their eyes.</span></>}
      >
        Imagine you need a local service today. You want to find someone, see their work and get a quick reply. Here’s how each step helps.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1200px" }}>
          <ol aria-label="Customer journey" className={`glass-panel ${styles.heroDiagramPanel}`}>
            {([
              [services[2], "Find you", "Can a nearby customer confirm your hours and service area?"],
              [services[1], "Compare options", "Can they see relevant work and request a quote on mobile?"],
              [services[3], "Ask a question", "Can they get an answer after closing time?"],
              [services[0], "Get a reply", "Who owns the enquiry and what reminds them to follow up?"],
            ] as const).map(([service, title, question], i) => (
              <li key={service.id}>
                <Link href={serviceUrl(service)}>
                  <Image src={`/services/icon-${service.icon}.png`} alt="" width={64} height={64} />
                  <strong>0{i + 1} / {title}</strong>
                  <p>{question}</p>
                  <span>{service.name} →</span>
                </Link>
              </li>
            ))}
          </ol>


          {/* The Person Behind This Perspective */}
          <section className={styles.founderSection} aria-labelledby="founder-heading">
            <div className={styles.founderIntro}>
              <span className="section-eyebrow">The Person Behind This Perspective</span>
              <h2 id="founder-heading" className="section-title" style={{ marginBottom: 0 }}>I start with one customer story.</h2>
            </div>

            <div className={styles.founderGrid}>
              <div className={styles.founderContent}>
                <h3 className={styles.founderName}>Ayan Das</h3>
                <span className={styles.founderRole}>Founder &amp; Systems Builder, Ayan AI Studio</span>

                <p>
                  I help small teams turn calls and messages into bookings. I build websites and tools that help people find you and get a reply.
                </p>
                <p>
                  Show me a recent request. Together we follow it from the first hello to the sale. We look for a step we can make easier.
                </p>

                <span className={styles.approachLabel}>What I look for</span>
                <ul style={{ listStyleType: "none", padding: 0, color: "var(--foreground)", fontSize: "0.95rem", lineHeight: 2, margin: 0 }}>
                  <li style={{ display: "flex", gap: "1rem" }}><span style={{ color: "var(--muted-foreground)" }}>—</span> How does a customer find you?</li>
                  <li style={{ display: "flex", gap: "1rem" }}><span style={{ color: "var(--muted-foreground)" }}>—</span> Who replies to the first message?</li>
                  <li style={{ display: "flex", gap: "1rem" }}><span style={{ color: "var(--muted-foreground)" }}>—</span> What helps the customer say yes?</li>
                </ul>
              </div>

              <div className={styles.portraitWrap}>
                <Image
                  src="/1781421868452-q78na3.png"
                  alt="Ayan Das, founder and systems builder at Ayan AI Studio"
                  fill
                  sizes="(max-width: 1024px) 420px, 452px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>

            <div className={styles.founderClosing}>
              <span className={styles.shapedBy}>Shaped by systems, technology, business, psychology, art, and experimentation.</span>
              <p className={styles.closingLine}>
                We measure success in time saved and customers served.
              </p>
            </div>
          </section>

          <div className="grid-2col" style={{ gap: "2rem", borderTop: "1px solid var(--border)", paddingTop: "4rem", marginTop: "8rem" }}>
            <div className="glass-panel panel-pad-md">
              <span className="section-eyebrow">Next Chapter</span>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Our Operating Principles</h3>
              <p style={{ marginBottom: "2rem", fontSize: "1rem", color: "var(--muted-foreground)" }}>See how we make work easier for your team.</p>
              <Link href="/principles" className="link-hover">Read Principles →</Link>
            </div>
            <div className="glass-panel panel-pad-md">
              <span className="section-eyebrow">Ecosystem</span>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>How we work</h3>
              <p style={{ marginBottom: "2rem", fontSize: "1rem", color: "var(--muted-foreground)" }}>Follow four examples from the first call to a sale.</p>
              <Link href="/methodologies" className="link-hover">See examples →</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
