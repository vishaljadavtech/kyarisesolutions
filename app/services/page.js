import Services from "@/components/sections/Services";
import Technologies from "@/components/sections/Technologies";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = {
  title: "Web, Mobile, UI/UX and Video Services",
  description:
    "Websites, mobile apps, UI/UX design, dashboards and video editing from Kyarise Solutions, designed around your product and goals.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Web, Mobile, UI/UX and Video Services | Kyarise Solutions" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <Services headingLevel="h1" />
      <Technologies />
    </>
  );
}
