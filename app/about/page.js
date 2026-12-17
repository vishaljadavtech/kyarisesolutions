import Intro from "@/components/sections/Intro";
import WhyKyarise from "@/components/sections/WhyKyarise";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = {
  title: "About Kyarise Solutions",
  description:
    "Kyarise Solutions is an independent technology partner building websites, mobile apps, dashboards and video content for businesses.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Kyarise Solutions" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <Intro headingLevel="h1" />
      <WhyKyarise />
    </>
  );
}
