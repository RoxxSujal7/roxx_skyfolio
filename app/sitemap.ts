import type { MetadataRoute } from "next";
import { projects, siteUrl } from "../content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/resume`,
      lastModified: new Date(),
    },
    ...projects
      .filter((p) => p.caseStudy)
      .map((p) => ({
        url: `${siteUrl}/work/${p.id}`,
        lastModified: new Date(),
      })),
  ];
}
