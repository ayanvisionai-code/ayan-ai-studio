import { pageMetadata } from "@/lib/search";
import StudioHero from "@/components/StudioHero";
import Link from "next/link";
import { getCategoryMeta, getEntriesByCategory } from "@/data/transformationPortfolio";
import ProjectStory from "@/components/transformations/ProjectStory";

const category = getCategoryMeta("websites");
const entries = getEntriesByCategory("websites");

export const metadata = pageMetadata(
  "/transformations/website",
  "Web Development Agency Portfolio | Ayan AI Studio",
  "Explore website projects from Ayan AI Studio and see how visitors compare offers, explore the work and make an enquiry.",
);

export default function WebsitesTransformationPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="website"
        label={<>{category.number} / {category.navLabel}</>}
        title={<>Help visitors <span>choose you.</span></>}
      >
        See how people explore a shop, plan a flight, choose a meal or book a stay.
      </StudioHero>

      {/* The business problem, before any project is shown */}
      <section id="explore" className="section" style={{ paddingBottom: "2rem" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <p style={{ fontSize: "1.2rem", lineHeight: 1.7, color: "var(--foreground)", marginBottom: "1.5rem" }}>
            What does a customer want to see first? A guest wants a look at the room. A shopper wants a close look at the product.
          </p>
          <p style={{ fontSize: "1.2rem", lineHeight: 1.7, color: "var(--muted-foreground)" }}>
            Each site puts that first choice within easy reach.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "9rem" }}>
            {entries.map((entry, i) => (
              <div key={entry.slug} style={{ borderTop: i > 0 ? "1px solid var(--border)" : "none", paddingTop: i > 0 ? "9rem" : 0 }}>
                <ProjectStory entry={entry} index={i + 1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="section" style={{ backgroundColor: "#020202", borderTop: "1px solid var(--border)", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "var(--foreground)", fontWeight: 400, lineHeight: 1.3, marginBottom: "1.5rem" }}>
            What do you want visitors to do first?
          </h2>
          <Link href="/start?service=websites" className="btn-primary" style={{ padding: "1.1rem 2.75rem", marginTop: "1rem", display: "inline-block" }}>
            Request a website review →
          </Link>
        </div>
      </footer>
    </main>
  );
}
