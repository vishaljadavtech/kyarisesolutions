import { site } from "@/data/site";
import { featuredProjects } from "@/data/projects";

// Dynamic sitemap with lastmod per URL. Only real, indexable pages are listed.
export default function sitemap() {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...featuredProjects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
