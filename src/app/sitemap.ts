import type { MetadataRoute } from "next";
import { origin, routes } from "@/lib/search";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(path => ({ url: origin + path }));
}
