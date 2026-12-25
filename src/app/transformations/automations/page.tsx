import { pageMetadata } from "@/lib/search";
import AutomationStories from "../AutomationStories";
import StudioHero from "@/components/StudioHero";
import Link from "next/link";
import { getCategoryMeta, getEntriesByCategory } from "@/data/transformationPortfolio";
import { StatusBadge } from "@/components/transformations/ProjectStory";
import OutcomeStory from "@/components/OutcomeStory";
import { getService } from "@/data/services";

const category = getCategoryMeta("automation");
const leadRouting = getEntriesByCategory("automation")[0];

export const metadata = pageMetadata(
  "/transformations/automations",
  "AI Automation Demos for Businesses | Ayan AI Studio",
  "Explore restaurant bookings, product videos and sales follow-up with three automation demos.",
);

export default function AutomationsPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="automations"
        label="AI Automation / Studio demo"
        title={<><span>{category.title}</span></>}
      >
        See how a restaurant handles bookings, a fashion shop creates videos and a sales team follows up on requests.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1100px" }}>

          <AutomationStories />
          <div id="sales" style={{ marginBottom: "5rem", scrollMarginTop: "7rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
              <span className="section-eyebrow" style={{ margin: 0 }}>{leadRouting.type}</span>
              <StatusBadge status={leadRouting.status} label={leadRouting.statusLabel} />
            </div>
            <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "var(--foreground)", fontWeight: 400, lineHeight: 1.1, marginBottom: "1.25rem" }}>
              {leadRouting.title}
            </h2>
            <p style={{ fontSize: "1.4rem", color: "var(--foreground)", fontStyle: "italic", maxWidth: "760px", lineHeight: 1.5, marginBottom: "1rem" }}>
              {leadRouting.oneLiner}
            </p>
            <p style={{ fontSize: "1.15rem", color: "var(--muted-foreground)", maxWidth: "760px", lineHeight: 1.7 }}>{leadRouting.businessContext}</p>
          </div>

          <OutcomeStory service={getService("automation")} />
          {/* Capabilities */}
          <div style={{ marginBottom: "5rem", display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {leadRouting.capabilities.map((cap) => (
              <span key={cap} style={{ padding: "0.5rem 1rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "100px", fontSize: "0.85rem", color: "var(--foreground)" }}>
                {cap}
              </span>
            ))}
          </div>

          {/* Business value */}
          <div style={{ marginBottom: "3rem" }}>
            <h3 className="section-eyebrow">Business Value</h3>
            <div className="glass-panel panel-pad-md" style={{ maxWidth: "800px", borderLeft: "4px solid var(--foreground)", background: "rgba(255,255,255,0.01)" }}>
              <p style={{ fontSize: "1.15rem", lineHeight: 1.7, color: "var(--muted-foreground)" }}>{leadRouting.value}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="section" style={{ backgroundColor: "#020202", borderTop: "1px solid var(--border)", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "var(--foreground)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.5rem" }}>
            Which messages can your team answer faster?
          </h2>
          <Link href="/start?service=automation" className="btn-primary" style={{ padding: "1.1rem 2.75rem", marginTop: "1rem", display: "inline-block" }}>
            Request a workflow review →
          </Link>
        </div>
      </footer>
    </main>
  );
}
