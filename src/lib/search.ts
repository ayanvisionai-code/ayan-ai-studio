import type { Metadata } from "next";

export const origin = "https://ayanaistudio.online";
export const routes = [
  "/", "/solutions", "/ai-automation-west-bengal", "/insights", "/perspective",
  "/methodologies", "/principles", "/resources", "/lab", "/start", "/privacy",
  "/transformations", "/transformations/automations", "/transformations/website",
  "/transformations/custom-applications", "/transformations/website-plus-applications",
] as const;

export function pageMetadata(path: typeof routes[number], title: string, description: string): Metadata {
  const url = origin + path;
  const images = [{ url: origin + "/ayan-ai-studio-logo.png", alt: "Ayan AI Studio" }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, locale: "en_IN", type: "website", siteName: "Ayan AI Studio" },
    twitter: { card: "summary", title, description, images },
  };
}
