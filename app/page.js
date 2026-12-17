import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Technologies from "@/components/sections/Technologies";
import WhyKyarise from "@/components/sections/WhyKyarise";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/ui/JsonLd";
import PhotoBand from "@/components/ui/PhotoBand";
import { faqs } from "@/data/content";
import { faqJsonLd, itemListJsonLd, featuredProjectsList } from "@/lib/structured-data";

export const metadata = {
  title: "Web, Mobile & Dashboard Development",
  description:
    "Kyarise Solutions designs and builds websites, mobile apps, UI/UX, dashboards and video content. Work directly with the people building your product.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[faqJsonLd(faqs), itemListJsonLd("Selected projects", featuredProjectsList())]} />
      <Hero />
      <Intro />
      <Services />
      <Process />
      <Projects />
      <Technologies />
      <PhotoBand
        src="/images/external/tech-server-racks.jpg"
        alt="Rows of black server racks with network cabling in a data centre"
        width={2400}
        height={1600}
      />
      <WhyKyarise />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
