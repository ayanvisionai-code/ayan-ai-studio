import { pageMetadata } from "@/lib/search";
import Inquiry from "./Inquiry";

export const metadata = pageMetadata(
  "/start",
  "Talk to an AI Consultant | Ayan AI Studio",
  "Tell Ayan AI Studio about your workflow, website, local SEO or customer support needs and request a review by email.",
);

export default async function StartPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const id = typeof service === "string" ? service : undefined;
  return <Inquiry key={id} serviceId={id} />;
}
