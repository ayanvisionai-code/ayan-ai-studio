import { Metadata } from "next";
import { ClipboardCheck, Network } from "lucide-react";
import StudioHero from "@/components/StudioHero";

export const metadata: Metadata = {
  title: "Resources | Ayan AI Studio",
  description: "Downloadable templates, guides, and frameworks for operational design.",
};

export default function ResourcesPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="resources"
        label="Toolkits &amp; Frameworks"
        title={<>Open <span>Resources &amp; Toolkits.</span></>}
      >
        Transparent engineering assets. Access our internal frameworks, audit templates, and architectural blueprints.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1000px" }}>
          
          <div className="grid-auto-md" style={{ gap: "2.5rem" }}>

            <div className="growrev-card" style={{ padding: "clamp(1.5rem, 4vw, 3rem)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ padding: "0.4rem 0.9rem", background: "rgba(15, 182, 184, 0.12)", border: "1px solid rgba(15, 182, 184, 0.3)", borderRadius: "100px", alignSelf: "flex-start", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--growrev-cyan)", fontWeight: 600 }}>Figma Framework</div>
              <Network className="studio-icon" aria-hidden="true" />
              <h2 style={{ fontSize: "1.6rem", color: "#FFFFFF", fontWeight: 500 }}>The Data Decay Map</h2>
              <p style={{ fontSize: "1.05rem", color: "var(--growrev-text-muted)", flexGrow: 1, lineHeight: 1.6 }}>A visual system design map for auditing where customer data is delayed, duplicated, or manually re-entered across operations.</p>
              <span className="btn-pill-arrow" style={{ alignSelf: "flex-start", opacity: 0.7 }}>Available Q4 · Pre-release</span>
            </div>

            <div className="growrev-card" style={{ padding: "clamp(1.5rem, 4vw, 3rem)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ padding: "0.4rem 0.9rem", background: "rgba(116, 102, 223, 0.12)", border: "1px solid rgba(116, 102, 223, 0.3)", borderRadius: "100px", alignSelf: "flex-start", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--growrev-iris)", fontWeight: 600 }}>Notion Architecture</div>
              <ClipboardCheck className="studio-icon" aria-hidden="true" />
              <h2 style={{ fontSize: "1.6rem", color: "#FFFFFF", fontWeight: 500 }}>AI Readiness Checklist</h2>
              <p style={{ fontSize: "1.05rem", color: "var(--growrev-text-muted)", flexGrow: 1, lineHeight: 1.6 }}>Do not purchase new AI subscriptions blindly. Use this diagnostic matrix to verify if your underlying business workflows are sound enough to automate.</p>
              <span className="btn-pill-arrow" style={{ alignSelf: "flex-start", opacity: 0.7 }}>Available Q4 · Pre-release</span>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}
