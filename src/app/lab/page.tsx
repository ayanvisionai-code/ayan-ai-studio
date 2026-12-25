import { pageMetadata } from "@/lib/search";
import Link from "next/link";
import Image from "next/image";
import StudioHero from "@/components/StudioHero";

export const metadata = pageMetadata(
  "/lab",
  "AI Workflow Testing Lab | Ayan AI Studio",
  "See how Ayan AI Studio tests workflows by observing real tasks, trying tools and measuring time, replies and bookings.",
);

interface LabProject {
  category: string;
  name: string;
  badge?: string;
  metadata?: { label: string; value: string }[];
  purpose: string;
  problem: string;
  focus: string;
  progress: string;
  evolution: string;
  relatedTransformation?: string;
  liveLink?: string;
  liveButtonLabel?: string;
  isInternal?: boolean;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

const evolutionSteps = ["Pick a task", "Try one change", "Measure the result"];
const principles = [
  { title: "Watch a real task", desc: "We follow one request from start to finish." },
  { title: "Try it ourselves", desc: "Our team uses the tool and checks each step." },
  { title: "Count what changes", desc: "We compare time, replies and bookings." },
];

const labProjects: LabProject[] = [
  {
    category: "Internal Operating Systems",
    name: "AgencyOS",
    badge: "Primary Operational Platform",
    metadata: [
      { label: "Current Status", value: "Production" },
      { label: "Research Phase", value: "Continuous Expansion" },
      { label: "Current Focus", value: "Workflow Intelligence Layer" }
    ],
    purpose: "Keep daily work in one place.",
    problem: "A team checks several tools for a project update.",
    focus: "We bring tasks, clients and invoices together.",
    progress: "Our studio uses it each day.",
    evolution: "We look for more ways to save time on updates.",
    relatedTransformation: "Digital Agencies (AgencyOS)",
    liveLink: "https://agency-application-fckg.vercel.app",
    liveButtonLabel: "Explore AgencyOS",
    isInternal: true,
    image: "/agencyos-dashboard.png",
    imageAlt: "AgencyOS unified dashboard showing leads, clients, active projects and outstanding invoices",
    imageWidth: 1906,
    imageHeight: 953
  },
  {
    category: "Internal Operating Systems",
    name: "Social post planner",
    metadata: [
      { label: "Current Status", value: "Production" },
      { label: "Research Phase", value: "Optimization" },
      { label: "Current Focus", value: "Cross-Platform Analytics" }
    ],
    purpose: "Share one idea on several sites.",
    problem: "Each site uses a different post size.",
    focus: "We prepare each version from one draft.",
    progress: "Our studio uses it for LinkedIn, Instagram and X.",
    evolution: "We test ways to make reviews quicker.",
    image: "/lab_publishing_workflow_1784544869366.png",
    imageAlt: "Digital publishing workflow pipeline architecture"
  },
  {
    category: "Research Prototypes",
    name: "Quick replies",
    metadata: [
      { label: "Current Status", value: "Internal Testing" },
      { label: "Research Phase", value: "Validation" },
      { label: "Current Focus", value: "Deterministic Parsing" }
    ],
    purpose: "Help buyers reach the right person.",
    problem: "The team reads each request to decide who can help.",
    focus: "We match requests to a team member.",
    progress: "Our team tests the match on incoming requests.",
    evolution: "We check how quickly buyers get a reply.",
    relatedTransformation: "Intelligent Lead Routing Systems",
    image: "/lab_lead_pipeline_1784544885964.png",
    imageAlt: "Lead intelligence data pipeline routing network"
  },
  {
    category: "Research Prototypes",
    name: "Welcome chat",
    metadata: [
      { label: "Current Status", value: "Prototype" },
      { label: "Research Phase", value: "Experimentation" },
      { label: "Current Focus", value: "Conversational Fluidity" }
    ],
    purpose: "Give people more time to talk about their goals.",
    problem: "The first part of a call covers basic details.",
    focus: "Chat asks a few short questions first.",
    progress: "We compare answers with notes from past calls.",
    evolution: "We test which questions help most.",
    relatedTransformation: "Intelligent Lead Routing Systems",
    image: "/lab_ai_reception_1784544895819.png",
    imageAlt: "AI interacting with human communication nodes"
  },
  {
    category: "Experimental AI Systems",
    name: "Task tracker",
    metadata: [
      { label: "Current Status", value: "Research" },
      { label: "Research Phase", value: "Data Aggregation" },
      { label: "Current Focus", value: "Predictive Modeling" }
    ],
    purpose: "See which jobs need help today.",
    problem: "A manager checks several lists to find the next job.",
    focus: "We look for steps that take extra time.",
    progress: "This idea is in early research.",
    evolution: "We explore ways to flag work that needs a hand.",
    image: "/lab_workflow_engine_1784544909517.png",
    imageAlt: "Automated machine learning workflow system blueprint"
  }
];

export default function LabPage() {
  const categories = ["Internal Operating Systems", "Research Prototypes", "Experimental AI Systems"];

  return (
    <main className="studio-page">
      {/* Hero Section */}
      <StudioHero
        page="lab"
        label="Innovation lab"
        title={<>See an idea <span>in action.</span></>}
      >
        See how we test ways to give customers a quick reply and help teams save time.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1200px" }}>
          
          {/* Research Philosophy */}
          <div className="grid-2col lab-philosophy" style={{ alignItems: "center" }}>
            <div>
              <h2 className="heading-lg" style={{ color: "var(--foreground)", marginBottom: "1.5rem" }}>How we test an idea</h2>
              <p style={{ fontSize: "1.15rem", color: "var(--muted-foreground)", lineHeight: 1.7 }}>
                We time a task, try a change and time it again. A faster reply gives your customer a chance to book sooner.
              </p>
            </div>

            {/* Visual Evolution Model */}
            <div className="glass-panel lab-evolution-panel" style={{ overflowX: "auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {evolutionSteps.map((step, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                    <div style={{ 
                      width: "30px", 
                      height: "30px", 
                      borderRadius: "50%", 
                      background: idx === evolutionSteps.length - 1 ? "var(--foreground)" : "rgba(255,255,255,0.05)",
                      border: idx === evolutionSteps.length - 1 ? "none" : "1px solid var(--border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: idx === evolutionSteps.length - 1 ? "var(--background)" : "var(--muted-foreground)",
                      fontSize: "0.8rem",
                      fontWeight: 600
                    }}>
                      {idx + 1}
                    </div>
                    <span style={{ fontSize: "1.05rem", color: idx === evolutionSteps.length - 1 ? "var(--foreground)" : "var(--muted-foreground)", fontWeight: idx === evolutionSteps.length - 1 ? 500 : 400 }}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Research Principles */}
          <div className="lab-principles">
            <span className="section-eyebrow">Operating Standard</span>
            <h2 className="heading-md" style={{ color: "var(--foreground)", marginBottom: "3rem" }}>Research Principles</h2>
            <div className="grid-auto-md lab-principles-grid">
              {principles.map((p, i) => (
                <div key={i} className="glass-panel panel-pad-sm">
                  <h4 style={{ fontSize: "1.2rem", color: "var(--foreground)", marginBottom: "1rem" }}>{p.title}</h4>
                  <p style={{ fontSize: "1rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Projects by Category */}
          <div className="lab-categories-stack" style={{ display: "flex", flexDirection: "column" }}>
            {categories.map((category) => (
              <div key={category}>
                <div className="lab-category-header" style={{ borderBottom: "1px solid var(--border)" }}>
                  <h2 className="lab-category-title" style={{ color: "var(--foreground)", margin: 0 }}>{category}</h2>
                </div>

                <div className="lab-projects-stack" style={{ display: "flex", flexDirection: "column" }}>
                  {labProjects.filter(p => p.category === category).map((project, idx) => (
                    <article key={idx} className="glass-panel panel-pad-lg">

                      {/* Header */}
                      <div className="lab-project-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "2rem" }}>
                        <div>
                          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                            <h3 className="heading-md" style={{ color: "var(--foreground)", margin: 0 }}>{project.name}</h3>
                            {project.badge && (
                              <span style={{ padding: "0.4rem 1rem", background: "var(--foreground)", color: "var(--background)", borderRadius: "100px", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
                                {project.badge}
                              </span>
                            )}
                          </div>

                          {/* Metadata Grid */}
                          {project.metadata && (
                            <div className="lab-project-meta" style={{ display: "flex", flexWrap: "wrap", marginTop: "1.5rem" }}>
                              {project.metadata.map((meta, mIdx) => (
                                <div key={mIdx} className="lab-meta-item">
                                  <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted-foreground)" }}>{meta.label}:</span>
                                  <span style={{ fontSize: "0.85rem", color: "var(--foreground)", fontWeight: 500 }}>{meta.value}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {project.liveLink && (
                          <Link href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: "1rem 2rem", fontSize: "0.95rem" }}>
                            {project.liveButtonLabel}
                          </Link>
                        )}
                      </div>

                      {/* Body Grid */}
                      <div className="grid-2col lab-project-body">
                        
                        <div>
                          <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted-foreground)", marginBottom: "1rem" }}>Purpose</h5>
                          <p style={{ fontSize: "1.15rem", color: "var(--foreground)", lineHeight: 1.6 }}>{project.purpose}</p>
                        </div>
                        
                        <div>
                          <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted-foreground)", marginBottom: "1rem" }}>Today</h5>
                          <p style={{ fontSize: "1.1rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>{project.problem}</p>
                        </div>
                        
                        <div>
                          <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted-foreground)", marginBottom: "1rem" }}>What we try</h5>
                          <p style={{ fontSize: "1.1rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>{project.focus}</p>
                        </div>
                        
                        <div>
                          <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted-foreground)", marginBottom: "1rem" }}>Where we use it</h5>
                          <p style={{ fontSize: "1.1rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>{project.progress}</p>
                        </div>
                        
                      </div>

                      {/* Visual Architecture Section */}
                      {project.image && (
                        <div className="lab-project-visual">
                          <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted-foreground)", marginBottom: "1.5rem" }}>See it in action</h5>

                          {project.imageWidth ? (
                            // Real product screenshot (e.g. AgencyOS dashboard) — sized to its
                            // true aspect ratio with object-fit: contain so no interface chrome
                            // is ever cropped, matching the same shot's treatment on the
                            // Transformations → Custom Applications page.
                            <div className="lab-evidence-shot" style={{ position: "relative", width: "100%", aspectRatio: `${project.imageWidth} / ${project.imageHeight}`, borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border)", background: "#050505" }}>
                              <Image
                                src={project.image}
                                alt={project.imageAlt ?? ""}
                                fill
                                sizes="(max-width: 768px) 100vw, 700px"
                                style={{ objectFit: "contain" }}
                              />
                            </div>
                          ) : (
                            // Illustrative architecture diagram — square source asset.
                            <div className="lab-visual-image" style={{ position: "relative", width: "100%", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border)", background: "#050505" }}>
                              <Image
                                src={project.image}
                                alt={project.imageAlt ?? ""}
                                fill
                                style={{ objectFit: "cover", opacity: 0.8 }}
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Footer Grid */}
                      <div className="panel-pad-md lab-project-footer" style={{ background: "rgba(255,255,255,0.01)", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
                        <div>
                          <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--foreground)", marginBottom: "0.5rem" }}>Next step</h5>
                          <p style={{ fontSize: "1.1rem", color: "var(--foreground)", lineHeight: 1.6, margin: 0 }}>{project.evolution}</p>
                        </div>
                        
                        {project.relatedTransformation && (
                          <div style={{ marginTop: "1rem" }}>
                            <span style={{ display: "block", fontSize: "0.8rem", color: "var(--muted-foreground)", textTransform: "uppercase", marginBottom: "0.5rem" }}>Informs Transformation</span>
                            <Link href="/transformations" className="link-hover" style={{ color: "var(--foreground)", fontWeight: 500 }}>{project.relatedTransformation} →</Link>
                          </div>
                        )}
                      </div>

                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Closing Reflection */}
          <div className="panel-pad-callout lab-reflection" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "24px", textAlign: "center" }}>
            <span className="section-eyebrow">Why This Laboratory Exists</span>
            <h2 className="heading-md" style={{ color: "var(--foreground)", margin: "2rem auto", maxWidth: "800px" }}>We start in our own studio.</h2>
            <p style={{ fontSize: "1.15rem", color: "var(--muted-foreground)", lineHeight: 1.7, maxWidth: "700px", margin: "0 auto 3rem" }}>
              We share what works and help you test it with your team.
            </p>
          </div>

          {/* Global CTA */}
          <div className="lab-cta" style={{ textAlign: "center" }}>
             <h3 className="lab-cta-title">What would you like to test in your business?</h3>
             <Link href="/start" className="btn-primary lab-cta-button">Request a review by email →</Link>
          </div>

        </div>
      </section>
    </main>
  );
}
