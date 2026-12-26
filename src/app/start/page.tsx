import { origin, pageMetadata } from "@/lib/search";
import Inquiry from "./Inquiry";
import { enquiryEmail } from "@/lib/contact";

export const metadata = pageMetadata(
  "/start",
  "Contact Ayan AI Studio | AI & Web Project Consultation",
  `Request a project review from Ayan AI Studio or email ${enquiryEmail} about automation, web development, local SEO or AI chat assistants.`,
);

export default async function StartPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const id = typeof service === "string" ? service : undefined;
  const contactPage = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Ayan AI Studio",
    url: origin + "/start",
    mainEntity: {
      "@type": "Organization", "@id": origin + "/#studio", name: "Ayan AI Studio",
      email: enquiryEmail, url: origin + "/",
      contactPoint: { "@type": "ContactPoint", contactType: "Project enquiries", email: enquiryEmail },
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPage) }} />
      <Inquiry key={id} serviceId={id} />
    </>
  );
}
