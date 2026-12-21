import Link from "next/link";
import { AppWindow, Layers, PanelsTopLeft, Workflow } from "lucide-react";
import { Metadata } from "next";
import { transformationCategories } from "@/data/transformationPortfolio";
import StudioHero from "@/components/StudioHero";
import SectionEyebrow from "@/components/SectionEyebrow";
import styles from "./page.module.css";

const categoryIcons = {
  websites: PanelsTopLeft,
  "websites-apps": Layers,
  applications: AppWindow,
  automation: Workflow,
};

export const metadata: Metadata = {
  title: "Transformations | Ayan AI Studio",
  description:
    "Real websites, applications and systems, organized by the kind of business problem they solve. Choose a category to see the full case studies.",
};

export default function TransformationsPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="transformations"
        label="Case Studies &amp; Reports"
        title={<>Different businesses need <span>different systems.</span></>}
      >
        The work ranges from flagship digital experiences, to curatorial public portals, to dedicated operational applications, to autonomous workflow engines. Explore the case studies by discipline.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1200px" }}>
          <div className={styles.categoryGrid}>
            {transformationCategories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <Link
                  key={cat.id}
                  href={cat.route}
                  className={styles.categoryCard}
                >
                  <span className={styles.categoryNumber}>
                    <Icon className="studio-icon" aria-hidden="true" /> {cat.number}
                  </span>
                  <h2 className={styles.categoryTitle}>{cat.navLabel}</h2>
                  <p className={styles.categoryDesc}>{cat.description}</p>
                  <div className={styles.categoryLink}>
                    <span className="btn-pill-arrow">
                      View Case Studies <span>→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <p style={{ marginTop: "4rem", textAlign: "center", fontSize: "1rem", color: "var(--growrev-text-muted)", maxWidth: "760px", marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
            Each engagement is scoped around the exact problem — not every business needs all four disciplines. Some need a credible front door. Some need the connected operational core behind it.
          </p>
        </div>
      </section>

      <footer className="section" style={{ backgroundColor: "#030304", borderTop: "1px solid var(--growrev-border)", textAlign: "center", padding: "6rem 5vw" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <SectionEyebrow label="Start a Project" variant="teal" />
          <h2 style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)", color: "#FFFFFF", fontWeight: 500, lineHeight: 1.2, margin: "1rem 0 1.5rem" }}>
            Your business may not need more software. <br />
            <span className="title-gradient">It may need a connected system.</span>
          </h2>
          <Link href="/start" className="btn-growrev-primary" style={{ marginTop: "1rem", display: "inline-flex" }}>
            Discuss Your Business Operations →
          </Link>
        </div>
      </footer>
    </main>
  );
}
