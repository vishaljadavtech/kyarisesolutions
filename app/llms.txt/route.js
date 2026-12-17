import { site, nav } from "@/data/site";
import { featuredProjects, otherProjects } from "@/data/projects";
import { services } from "@/data/services";
import { faqs } from "@/data/content";

export const dynamic = "force-static";

// Plain-text summary for AI assistants (llmstxt.org format), built from the same data as the site.
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Location: ${site.location}`,
    `Email: ${site.email}`,
    `Phone: ${site.phone}`,
    `Response time: ${site.responseTime}`,
    "",
    "## Services",
    ...services.map((service) => `- ${service.title}: ${service.description}`),
    "- Data dashboards and analytics: real-time insights and custom dashboards.",
    "- Cloud and DevOps: secure, scalable cloud infrastructure with automated deployments.",
    "",
    "## Featured projects",
    ...featuredProjects.map(
      (project) => `- [${project.name}](${site.url}/projects/${project.slug}): ${project.category}. ${project.summary}`
    ),
    "",
    "## Other client work",
    ...otherProjects.map((project) => `- ${project.name}: ${project.category}. ${project.summary}`),
    "",
    "## Pages",
    ...nav.map((item) => `- [${item.label}](${site.url}${item.href})`),
    "",
    "## Frequently asked questions",
    ...faqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
    "## Contact",
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    ...site.social.map((item) => `- ${item.label}: ${item.href}`),
  ];

  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
