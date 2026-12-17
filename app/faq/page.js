import FAQ from "@/components/sections/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import { faqs } from "@/data/content";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about working with Kyarise Solutions on websites, mobile apps, dashboards and video content.",
  alternates: { canonical: "/faq" },
  openGraph: { url: "/faq", title: "Frequently Asked Questions | Kyarise Solutions" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]),
          faqJsonLd(faqs),
        ]}
      />
      <FAQ headingLevel="h1" />
    </>
  );
}
