import { services } from "@/data/services";
import { origin } from "@/lib/search";
import { enquiryEmail } from "@/lib/contact";

const studio = { "@id": origin + "/#studio" };
const founder = { "@id": origin + "/perspective#ayan-das" };
const website = { "@id": origin + "/#website" };

export default function StudioSchema({ catalog = false }: { catalog?: boolean }) {
  const graph = [
    {
      "@type": "Organization", ...studio, name: "Ayan AI Studio", url: origin + "/",
      logo: origin + "/ayan-ai-studio-logo.png", founder, email: enquiryEmail,
      sameAs: ["https://x.com/ayanaistudio", "https://www.instagram.com/ayanaistudio/"],
    },
    {
      "@type": "Person", ...founder, name: "Ayan Das", worksFor: studio,
      url: origin + "/perspective", jobTitle: "Founder and systems builder",
      sameAs: ["https://www.linkedin.com/in/ayan-das-39773734b/"],
    },
    { "@type": "WebSite", ...website, name: "Ayan AI Studio", url: origin + "/", publisher: studio },
    ...(catalog ? services.map(service => ({
      "@type": "Service", name: service.name, provider: studio,
      url: origin + "/solutions#" + service.id, description: service.fix,
    })) : []),
  ];
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
