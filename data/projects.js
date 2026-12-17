// Project data. Featured case studies have detail pages under /projects/[slug].
// Descriptions only state what each project contains.

export const featuredProjects = [
  {
    slug: "capitaledge",
    name: "Capital Edge",
    category: "Website / Trading Education",
    summary:
      "The website for Capital Edge School of Business, a trading and wealth education institute in India. It presents the learning paths, the method, the mentor and the elite programme.",
    liveUrl: "https://www.capitaledgeschool.com/",
    liveUrlLabel: "capitaledgeschool.com",
    stack: [],
    visual: {
      kind: "browser",
      image: "/images/capitaledge/capitaledgeschool-desktop.png",
      width: 1440,
      height: 900,
      alt: "Homepage of the Capital Edge School of Business website on a desktop browser",
    },
    photo: {
      src: "/images/external/rungta-students.jpg",
      alt: "Four students in smart uniforms standing in a college corridor in India",
      width: 1600,
      height: 1067,
    },
    objectives: [
      "Explain the learning paths clearly, from foundation to elite, so visitors know where to start.",
      "Present the teaching method and the mentor behind it in plain language.",
      "Give every visitor a direct way to book a call or ask a question.",
    ],
    solution:
      "A long, single-page website with clear sections for the learning paths, the five pillars of the method, the mentor, the flagship curriculum, the elite programme and the questions people ask before joining.",
    features: [
      "Four learning paths: foundation, advanced, professional and elite",
      "Five-pillar learning path covering market structure, volume profile, market profile (TPO), order flow and trade management",
      "Mentor profile and founder's note",
      "Flagship curriculum with separate tracks for financial markets, trading systems, options and financial modelling",
      "Elite programme page with limited seats and a call to apply",
      "Who-should-join section and an FAQ",
      "WhatsApp contact button and a back-to-top control",
    ],
    disclaimer:
      "Capital Edge is a trading education institute. The website presents courses and mentorship, not investment advice.",
  },
  {
    slug: "gravity-zone",
    name: "Gravity Zone",
    category: "Stock Market Scanner / Mobile Application",
    summary:
      "A mobile market scanner for Indian equity and index markets. It lets users search and run scanners such as day, weekly and monthly high-low and open-close conditions.",
    stack: ["React Native", "Expo", "JavaScript", "Axios"],
    visual: {
      kind: "phone",
      screens: [
        { src: "/images/gravity-zone/01-login.jpg", alt: "Gravity Zone sign-in screen" },
        { src: "/images/gravity-zone/02-dashboard-markets.jpg", alt: "Gravity Zone dashboard with market overview" },
        { src: "/images/gravity-zone/04-scanners.jpg", alt: "Gravity Zone list of scanners" },
        { src: "/images/gravity-zone/06-scanner-results.jpg", alt: "Gravity Zone scanner results" },
        { src: "/images/gravity-zone/07-columns-and-indices.jpg", alt: "Gravity Zone columns and index selection" },
      ],
    },
    photo: {
      src: "/images/external/bse-building.jpg",
      alt: "The Bombay Stock Exchange tower and building in Mumbai, seen from the street",
      width: 1944,
      height: 2592,
    },
    objectives: [
      "Make it quick to find stocks that meet a chosen market condition.",
      "Keep index and market views in one place on a phone.",
      "Present the app as a scanner, not a source of buy or sell advice.",
    ],
    solution:
      "A React Native app built with Expo. Scanners are grouped into categories, results update in a list, and the interface follows the user's light or dark appearance setting.",
    features: [
      "Search across scanners and filter them by category",
      "High-low scanners for day, yesterday, weekly, monthly and yearly ranges",
      "Open, high, low and close pattern scanners",
      "Rising and falling movement scanners",
      "Index views for NIFTY, BANKNIFTY, FINNIFTY, MIDCPNIFTY and SENSEX",
      "Light and dark appearance settings",
      "Sign-up, sign-in and terms screens",
    ],
    disclaimer:
      "Gravity Zone is a market scanning tool. It does not give buy or sell recommendations and does not promise any trading returns.",
  },
  {
    slug: "amar",
    name: "Amar",
    category: "Tailoring Shop Management / Mobile Application",
    summary:
      "A business app for tailoring shops. It keeps customers, measurements, orders, employee work, bills, payments and expenses in one place, and works offline with sync.",
    stack: ["React Native", "Expo", "PHP 8 REST API", "MySQL", "Offline sync"],
    visual: {
      kind: "phone",
      screens: [
        { src: "/images/external/amar-login-screen.jpg", alt: "Amar sign-in screen in Gujarati, with mobile number and PIN fields and a teal sign-in button" },
      ],
    },
    photo: {
      src: "/images/external/tailor-ooty.jpg",
      alt: "A tailor stitching at a sewing machine beside his shop in Ooty, India",
      width: 2400,
      height: 1800,
    },
    logo: { src: "/images/amar/amar-logo.png", alt: "AMAR application logo" },
    objectives: [
      "Replace paper registers for customers, measurements and orders.",
      "Track who is working on which garment and what each person has earned.",
      "Keep billing, payments and expenses visible for the shop owner.",
    ],
    solution:
      "A mobile app for shop staff, backed by a multi-tenant PHP API. Each shop gets its own database, and the app keeps working without a connection and syncs when the network returns.",
    features: [
      "Customer records with measurements and previous orders",
      "Measurement search and reuse of earlier measurements",
      "Orders with garment types, quantities, delivery dates and advance payments",
      "Order stages: cutting, stitching, pressing, ready and delivered",
      "Employee work lists and payment records for piece-rate and monthly staff",
      "Bills, payment recording and WhatsApp sharing",
      "Expense tracking and a reports view",
      "Reminders for due and overdue orders",
      "Offline mode with manual sync",
      "English, Hindi and Gujarati interface, with voice input for text fields",
    ],
  },
];

export const otherProjects = [
  {
    name: "Bite Heaven",
    category: "Food Ordering Platform",
    summary:
      "A food ordering web application with a seamless user experience, fast performance and a mobile-first design.",
    image: "/images/projects/biteheaven.png",
  },
  {
    name: "CodeSwear",
    category: "Fashion E-commerce Store",
    summary:
      "A clothing e-commerce platform with product filtering, a cart system and a checkout flow built for conversion.",
    image: "/images/projects/codeswear.png",
  },
  {
    name: "EyeCare Clinic",
    category: "Healthcare Website",
    summary:
      "A clinic website with appointment booking and a patient-focused layout, designed to build trust and make the clinic easy to reach.",
    image: "/images/projects/eyeclinic.png",
  },
  {
    name: "Urban Builder",
    category: "Real Estate Platform",
    summary:
      "A real estate platform with property listings, project showcases and lead generation forms.",
    image: "/images/projects/urbenbuilder.png",
  },
  {
    name: "Business Analytics Dashboard",
    category: "Dashboard & Data Visualisation",
    summary:
      "An interactive dashboard with real-time data visualisation to help businesses track KPIs.",
    image: "/images/projects/dashboard.png",
  },
  {
    name: "Trading Vidhyalay",
    category: "EdTech Platform",
    summary:
      "An online learning platform with course management, user dashboards and an architecture built for steady content delivery.",
    image: "/images/projects/tradingvidhyalay.png",
  },
];

export function getFeaturedProject(slug) {
  return featuredProjects.find((project) => project.slug === slug);
}
