import { pageMetadata } from "@/lib/search";
import Link from "next/link";
import StudioHero from "@/components/StudioHero";
import SectionEyebrow from "@/components/SectionEyebrow";

export const metadata = pageMetadata(
  "/principles",
  "How We Plan AI and Website Projects | Ayan AI Studio",
  "Five ways we help your team serve customers.",
);

const principles = [
  {
    "num": "01",
    "title": "Pick one goal",
    "desc": "We ask what you want to grow and choose a number to track.",
    "boundary": "More people book a visit."
  },
  {
    "num": "02",
    "title": "Keep each step simple",
    "desc": "A customer can see your work and ask for a quote on the same page.",
    "boundary": "One tap opens a short form."
  },
  {
    "num": "03",
    "title": "Give people a choice",
    "desc": "Chat handles common questions. A person helps with special requests.",
    "boundary": "Your team sees the whole chat."
  },
  {
    "num": "04",
    "title": "Make room for growth",
    "desc": "We set up your tools so you can add a location or grow your team.",
    "boundary": "A new branch gets its own calls."
  },
  {
    "num": "05",
    "title": "Keep one customer record",
    "desc": "Your team sees the same phone number, notes and booking details.",
    "boundary": "Everyone knows who calls next."
  }
];

export default function PrinciplesPage() {
  return (
    <main className="studio-page">
      <StudioHero
        page="principles"
        label="Operating principles"
        title={<>Systems your team <span>can rely on.</span></>}
      >
        How we decide what to automate, where a person should stay involved and how to keep customer information consistent.
      </StudioHero>

      <section id="explore" className="section">
        <div className="container" style={{ maxWidth: "1000px" }}>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {principles.map((p) => (
              <div key={p.num} className="grid-num-col" style={{ alignItems: "flex-start" }}>
                <div className="studio-number">{p.num}</div>
                <div>
                  <h2 style={{ fontSize: "2rem", color: "var(--foreground)", marginBottom: "1.5rem" }}>{p.title}</h2>
                  <p style={{ fontSize: "1.25rem", color: "var(--muted-foreground)", marginBottom: "1.5rem" }}>{p.desc}</p>
                  <div style={{ display: "inline-block", padding: "0.5rem 1rem", borderLeft: "2px solid var(--border)", color: "var(--foreground)", fontSize: "0.9rem", letterSpacing: "0.02em" }}>
                    <span style={{ color: "var(--muted-foreground)", marginRight: "0.5rem" }}>Example</span>
                    {p.boundary}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="growrev-card" style={{ marginTop: "8rem", padding: "4rem 2rem", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <SectionEyebrow label="Get Started" variant="teal" />
            <h3 style={{ fontSize: "2rem", color: "#FFFFFF", margin: "1rem 0" }}>Which goal matters most to you?</h3>
            <p style={{ marginBottom: "2.5rem", maxWidth: "600px", color: "var(--growrev-text-muted)" }}>See how each service helps you reach that goal.</p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.25rem 2rem" }}>
              <Link href="/solutions" className="btn-growrev-primary">Choose a service →</Link>
              <Link href="/transformations" className="btn-growrev-secondary">See our work</Link>
            </div>
          </div>
          
        </div>
      </section>
    </main>
  );
}
