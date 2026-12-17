import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = {
  title: "Contact",
  description:
    "Tell Kyarise Solutions about your website, mobile app, dashboard or video project by form, email or phone.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | Kyarise Solutions" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <Contact headingLevel="h1" />
    </>
  );
}
