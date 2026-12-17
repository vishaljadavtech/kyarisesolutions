import { notFound } from "next/navigation";
import CaseStudy from "@/components/projects/CaseStudy";
import JsonLd from "@/components/ui/JsonLd";
import { featuredProjects, getFeaturedProject } from "@/data/projects";
import { breadcrumbJsonLd, projectJsonLd, softwareJsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getFeaturedProject(slug);
  if (!project) return {};
  const title = `${project.name}: ${project.category}`;
  return {
    title,
    description: project.summary.slice(0, 160),
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.name} | Kyarise Solutions`,
      description: project.summary.slice(0, 160),
      images: [{ url: "/images/og/kyarise-share.jpg", width: 1200, height: 630, alt: project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Kyarise Solutions`,
      description: project.summary.slice(0, 160),
      images: ["/images/og/kyarise-share.jpg"],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getFeaturedProject(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/#projects" },
            { name: project.name, path: `/projects/${project.slug}` },
          ]),
          projectJsonLd(project),
          softwareJsonLd(project),
        ]}
      />
      <CaseStudy project={project} />
    </>
  );
}
