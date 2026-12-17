// Company facts. Everything here is taken from the existing Kyarise website
// or supplied by the owner. Add new facts only when they are confirmed.

export const site = {
  name: "Kyarise Solutions",
  shortName: "Kyarise",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Kyarise Solutions is an independent technology partner building websites, mobile apps, UI/UX designs, dashboards and video content for businesses worldwide.",
  tagline: "Small enough to care. Capable enough to build big.",
  location: "Remote, serving clients worldwide",
  email: "kyarisesolutions@gmail.com",
  phone: "+91 9664757686",
  phoneHref: "tel:+919664757686",
  whatsappHref: "https://wa.me/919664757686",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/kyarisesolutions" },
    { label: "GitHub", href: "https://github.com/vishaljadavtech" },
    { label: "WhatsApp", href: "https://wa.me/919664757686" },
  ],
  responseTime: "Within a few hours on business days",
  // Set these in the environment once the Search Console / Bing accounts exist.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
  },
  knowsAbout: [
    "Web development",
    "Mobile app development",
    "UI/UX design",
    "Video editing",
    "Data dashboards",
    "Cloud deployment",
  ],
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];
