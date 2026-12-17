import Process from "@/components/sections/Process";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = {
  title: "How We Work",
  description:
    "Our process runs from discovery and strategy through design and development to launch, with support as your product grows.",
  alternates: { canonical: "/process" },
  openGraph: { url: "/process", title: "How We Work | Kyarise Solutions" },
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Process", path: "/process" }])} />
      <Process headingLevel="h1" />
    </>
  );
}
