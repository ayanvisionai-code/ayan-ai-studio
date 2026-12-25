import { pageMetadata } from "@/lib/search";
import { services } from "@/data/services";
import Link from "next/link";
import { ClipboardCheck, Network } from "lucide-react";
import StudioHero from "@/components/StudioHero";

export const metadata = pageMetadata(
  "/resources",
  "Business Impact Calculator and Tools | Ayan AI Studio",
  "Estimate the impact of a service and preview upcoming tools.",
);

export default function ResourcesPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="resources"
        label="Resources"
        title={<>Which change is <span>worth your time?</span></>}
      >
        Estimate the value of faster follow-up, fewer manual tasks or more enquiries using your own figures. Try them right here.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1000px" }}>
          
          <h2>Impact calculators</h2>
          <nav aria-label="Impact calculators" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", margin: "1.5rem 0 3rem" }}>
            {services.map(service => (
              <Link key={service.id} className="btn-secondary" href={`/solutions#estimate-${service.id}`}>{service.name} →</Link>
            ))}
          </nav>
          <div className="grid-auto-md" style={{ gap: "2.5rem" }}>

            <div className="growrev-card" style={{ padding: "clamp(1.5rem, 4vw, 3rem)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ padding: "0.4rem 0.9rem", background: "rgba(15, 182, 184, 0.12)", border: "1px solid rgba(15, 182, 184, 0.3)", borderRadius: "100px", alignSelf: "flex-start", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--growrev-cyan)", fontWeight: 600 }}>Figma Framework</div>
              <Network className="studio-icon" aria-hidden="true" />
              <h2 style={{ fontSize: "1.6rem", color: "#FFFFFF", fontWeight: 500 }}>Customer journey map</h2>
              <p style={{ fontSize: "1.05rem", color: "var(--growrev-text-muted)", flexGrow: 1, lineHeight: 1.6 }}>Follow a request and see where your team can save time.</p>
              <span className="btn-pill-arrow" style={{ alignSelf: "flex-start", opacity: 0.7 }}>Available Q4 · Pre-release</span>
            </div>

            <div className="growrev-card" style={{ padding: "clamp(1.5rem, 4vw, 3rem)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ padding: "0.4rem 0.9rem", background: "rgba(116, 102, 223, 0.12)", border: "1px solid rgba(116, 102, 223, 0.3)", borderRadius: "100px", alignSelf: "flex-start", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--growrev-iris)", fontWeight: 600 }}>Notion Architecture</div>
              <ClipboardCheck className="studio-icon" aria-hidden="true" />
              <h2 style={{ fontSize: "1.6rem", color: "#FFFFFF", fontWeight: 500 }}>AI Readiness Checklist</h2>
              <p style={{ fontSize: "1.05rem", color: "var(--growrev-text-muted)", flexGrow: 1, lineHeight: 1.6 }}>Pick a task for AI and check where a person helps.</p>
              <span className="btn-pill-arrow" style={{ alignSelf: "flex-start", opacity: 0.7 }}>Available Q4 · Pre-release</span>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}
