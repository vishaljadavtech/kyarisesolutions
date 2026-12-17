import { site } from "@/data/site";

const isProduction = process.env.NODE_ENV === "production" && !site.url.includes("localhost");

// AI and search crawlers named explicitly so they are allowed deliberately.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "DuckAssistBot",
  "meta-externalagent",
  "Amazonbot",
];

export default function robots() {
  // Development and staging stay out of search results.
  if (!isProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  const allow = { allow: "/", disallow: ["/api/"] };
  return {
    rules: [
      { userAgent: "*", ...allow },
      ...aiCrawlers.map((userAgent) => ({ userAgent, ...allow })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
