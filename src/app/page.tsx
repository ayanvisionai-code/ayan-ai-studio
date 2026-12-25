import StudioSchema from "@/components/StudioSchema";
import { pageMetadata } from "@/lib/search";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/hero/HeroSection";
import ServiceNetworkSection from "@/components/services/ServiceNetworkSection";
import ServicesShowcaseSection from "@/components/services/ServicesShowcaseSection";
import AnalyticsResultsSection from "@/components/home/AnalyticsResultsSection";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import ClosingTestimonialsSection from "@/components/home/ClosingTestimonialsSection";
import WorkWithUsSection from "@/components/home/WorkWithUsSection";

export const metadata = pageMetadata(
  "/",
  "AI Automation Agency & AI Consulting | Ayan AI Studio",
  "Work with an AI consultant to automate follow-ups, build AI chat assistants and turn website visits into enquiries with web development and local SEO.",
);

const insights = [
  {
    category: "AI Automation",
    id: "automation",
    title: "Who replies to a new lead?",
    blurb: "Check five requests and see where a buyer waits for a reply.",
    image: "/insight_fragmented_logic_1784545029766.png",
    alt: "Diagram illustrating fragmented software tools consolidating into a unified system",
  },
  {
    category: "AI Chat Assistants",
    id: "chat-assistants",
    title: "Which questions can chat answer?",
    blurb: "Use real messages to decide what chat handles and when staff step in.",
    image: "/insight_agents_automation_1784545044780.png",
    alt: "Comparative architectural diagram of deterministic workflows versus intelligent AI agents",
  },
  {
    category: "Websites",
    id: "websites",
    title: "Why do visits end before a quote?",
    blurb: "Try your site on a phone and find the step that gives people pause.",
    image: "/insight_invisible_tech_1784545056312.png",
    alt: "Minimal visual representation of frictionless invisible technology",
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <StudioSchema />
      {/* 01 — HERO SECTION (Interactive 3D Globe) */}
      <HeroSection />

      {/* 02 — TECHNOLOGY CAPABILITY STRIP */}
      <div className={styles.techStrip}>
        <span className={styles.techStripLabel}>What you gain</span>
        <div className={styles.techStripBadges}>
          <span className={styles.techBadge}>✦ Faster pages</span>
          <span className={styles.techBadge}>✦ Easy booking</span>
          <span className={styles.techBadge}>✦ Quick replies</span>
          <span className={styles.techBadge}>✦ Timely reminders</span>
          <span className={styles.techBadge}>✦ One customer list</span>
          <span className={styles.techBadge}>✦ Email updates</span>
        </div>
      </div>

      {/* 03 — CONNECTED SERVICE NETWORK (GrowRev Microprocessor & Circuit Architecture) */}
      <ServiceNetworkSection />

      {/* 04 — SERVICES EDITORIAL SHOWCASE (Spline 3D Automation & Core Disciplines) */}
      <ServicesShowcaseSection />

      {/* 05 — OUR RESULTS (GrowRev Style 3D Analytics Cards with Coloring Lights & Dotted Pattern) */}
      <AnalyticsResultsSection />

      {/* 06 — CASE STUDIES (GrowRev Style Staggered Industry Results Cards) */}
      <CaseStudiesSection />

      {/* 07 — INTERACTIVE TESTIMONIALS (Scroll-Closing "TESTIM | ONIALS" Animation) */}
      <ClosingTestimonialsSection />

      {/* 08 — PROCESS METHODOLOGY (GrowRev Process Navigator Style) */}
      <section className={`${styles.section} ${styles.sectionDarker}`} id="methodology">
        <div className={styles.sectionHeader}>
          <div className={styles.laserSubtitle}>
            <div className={styles.laserLineLeft} />
            <span>Our Process</span>
            <div className={styles.laserLineRight} />
          </div>
          <h2 className={styles.sectionTitle}>
            From first hello <br />
            <span className="title-gradient">to a sale.</span>
          </h2>
          <p className={styles.sectionDescription}>
            We follow a customer from their first question to their booking. Together, we pick one step to make easier.
          </p>
        </div>

        <div className={styles.processGrid}>
          <div className={styles.processCard}>
            <div className={styles.processTopNeon} />
            <span className={styles.processNumber}>01</span>
            <h3 className={styles.processTitle}>Pick a goal</h3>
            <p className={styles.processDesc}>
              Tell us what matters most. Do you want more calls, faster replies or more time with customers?
            </p>
          </div>

          <div className={styles.processCard}>
            <div className={styles.processTopNeon} style={{ background: "#00F2FE" }} />
            <span className={styles.processNumber}>02</span>
            <h3 className={styles.processTitle}>Try one change</h3>
            <p className={styles.processDesc}>
              We try one small change, like a quote button that customers can tap on their phone.
            </p>
          </div>

          <div className={styles.processCard}>
            <div className={styles.processTopNeon} style={{ background: "#7DFF32" }} />
            <span className={styles.processNumber}>03</span>
            <h3 className={styles.processTitle}>See what works</h3>
            <p className={styles.processDesc}>
              We count how many people ask for a quote and how many buy. You see what helps.
            </p>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "4rem" }}>
          <Link href="/methodologies" className="btn-growrev-secondary">
            See four examples →
          </Link>
        </div>
      </section>

      {/* 09 — OPERATING PRINCIPLES (Why Us / The Philosophy) */}
      <section className={styles.section} id="principles">
        <div className={styles.sectionHeader}>
          <div className={styles.laserSubtitle}>
            <div className={styles.laserLineLeft} />
            <span>The Philosophy</span>
            <div className={styles.laserLineRight} />
          </div>
          <h2 className={styles.sectionTitle}>
            Business First. <br />
            <span className="title-gradient">Technology Second.</span>
          </h2>
          <p className={styles.sectionDescription}>
            Your goals guide what we build. Your team helps us test it.
          </p>
        </div>

        <div className={styles.principlesGrid}>
          <div className={styles.principleCard}>
            <div className={styles.principleTopNeon} />
            <h3 className={styles.principleTitle}>Clear goals</h3>
            <p className={styles.principleDesc}>
              We agree on what a good result looks like, such as a faster reply to each new customer.
            </p>
          </div>

          <div className={styles.principleCard}>
            <div className={styles.principleTopNeon} style={{ background: "#FD6BC4" }} />
            <h3 className={styles.principleTitle}>Easy daily tasks</h3>
            <p className={styles.principleDesc}>
              Your tools save names, send reminders and show who needs a call.
            </p>
          </div>

          <div className={styles.principleCard}>
            <div className={styles.principleTopNeon} style={{ background: "#FB9C55" }} />
            <h3 className={styles.principleTitle}>Room to grow</h3>
            <p className={styles.principleDesc}>
              As you add people and locations, we help your tools grow with you.
            </p>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <Link href="/principles" style={{ color: "var(--growrev-cyan)", textDecoration: "underline", textUnderlineOffset: "4px", fontSize: "0.95rem" }}>
            Read All Operating Principles →
          </Link>
        </div>
      </section>

      {/* 10 — INSIGHTS & RESEARCH */}
      <section className={`${styles.section} ${styles.sectionDarker}`} id="insights">
        <div className={styles.sectionHeader}>
          <div className={styles.laserSubtitle}>
            <div className={styles.laserLineLeft} />
            <span>Customer guides</span>
            <div className={styles.laserLineRight} />
          </div>
          <h2 className={styles.sectionTitle}>
            Better ideas <br />
            <span className="title-gradient">start with a test.</span>
          </h2>
          <p className={styles.sectionDescription}>
            Pick a question and try a quick check with your own team.
          </p>
        </div>

        <div className={styles.transformationsGrid}>
          {insights.map((item) => (
            <Link key={item.title} href={`/insights#${item.id}`} className={styles.transformationCard}>
              <div className={styles.transformationImageWrapper}>
                <span className={styles.transformationCategoryBadge}>{item.category}</span>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 420px"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div className={styles.transformationBody}>
                <h3 className={styles.transformationTitle}>{item.title}</h3>
                <p className={styles.transformationProblem}>{item.blurb}</p>
                <div style={{ marginTop: "auto", paddingTop: "1rem" }}>
                  <span style={{ color: "var(--growrev-cyan)", fontSize: "0.88rem", fontWeight: 500 }}>
                    Open the guide →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "4rem" }}>
          <Link href="/insights" className="btn-growrev-secondary">
            See all four guides →
          </Link>
        </div>
      </section>

      {/* 11 — WORK WITH US (GrowRev Style with Neon Lights moving Left to Right) */}
      <WorkWithUsSection />
    </main>
  );
}
