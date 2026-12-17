import "./globals.css";
import { site } from "@/data/site";
import Providers from "@/components/layout/Providers";
import Preloader from "@/components/layout/Preloader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/animations/SmoothScroll";
import ScrollProgress from "@/components/animations/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";
import PageTransition from "@/components/layout/PageTransition";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kyarise Solutions | Web, Mobile & Dashboard Development",
    template: "%s | Kyarise Solutions",
  },
  description:
    "Kyarise Solutions builds websites, mobile apps, UI/UX designs, dashboards and video content for businesses worldwide. Direct collaboration and long-term support.",
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    "web development company",
    "mobile app development",
    "UI/UX design",
    "dashboard development",
    "video editing services",
    "independent technology partner",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: "Kyarise Solutions | Web, Mobile & Dashboard Development",
    description:
      "Websites, mobile apps, UI/UX design, dashboards and video content from an independent technology partner.",
    images: [{ url: "/images/og/kyarise-share.jpg", width: 1200, height: 630, alt: "Kyarise Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyarise Solutions | Web, Mobile & Dashboard Development",
    description:
      "Websites, mobile apps, UI/UX design, dashboards and video content from an independent technology partner.",
    images: ["/images/og/kyarise-share.jpg"],
  },
  verification: {
    google: site.verification.google || undefined,
    other: site.verification.bing ? { "msvalidate.01": site.verification.bing } : undefined,
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  other: {
    "theme-color": "#f4f1ea",
  },
};

// Runs before first paint: if the intro already played this session, mark it so
// the preloader is never shown again.
const introScript = `(function(){try{if(sessionStorage.getItem('kyarise-intro-seen')){document.documentElement.dataset.intro='skip';}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd(), websiteJsonLd()]) }}
        />
      </head>
      <body>
        <Providers>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <PageTransition />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
