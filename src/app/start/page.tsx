import { pageMetadata } from "@/lib/search";
import Inquiry from "./Inquiry";
import { enquiryEmail } from "@/lib/contact";

export const metadata = pageMetadata(
  "/start",
  "Talk to an AI Consultant | Ayan AI Studio",
  `Request a project review from Ayan AI Studio or email ${enquiryEmail} about automation, web development, local SEO or AI chat assistants.`,
);

export default async function StartPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const id = typeof service === "string" ? service : undefined;
  return <Inquiry key={id} serviceId={id} />;
}
