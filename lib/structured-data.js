import { site } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { services } from "@/data/services";

// JSON-LD builders. Only facts that appear on the site are used.

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/brand/kyarise-logo.png`,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    areaServed: "Worldwide",
    knowsAbout: site.knowsAbout,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: site.phone,
        availableLanguage: ["English"],
        areaServed: "Worldwide",
      },
    ],
    sameAs: site.social.map((item) => item.href),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "en",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function projectJsonLd(project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    genre: project.category,
    creator: { "@id": `${site.url}/#organization` },
    url: `${site.url}/projects/${project.slug}`,
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}

export function softwareJsonLd(project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.summary,
    applicationCategory: project.category,
    operatingSystem: project.stack.join(", "),
    featureList: project.features ?? project.objectives,
    author: { "@id": `${site.url}/#organization` },
  };
}

export function itemListJsonLd(name, items) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${site.url}${item.path}`,
      name: item.name,
    })),
  };
}

export function featuredProjectsList() {
  return featuredProjects.map((project) => ({ name: project.name, path: `/projects/${project.slug}` }));
}
