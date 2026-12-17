import Projects from "@/components/sections/Projects";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = {
  title: "Projects",
  description:
    "Website, mobile app and dashboard projects by Kyarise Solutions, with a case study for each featured project.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Projects | Kyarise Solutions" },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />
      <Projects headingLevel="h1" />
    </>
  );
}
