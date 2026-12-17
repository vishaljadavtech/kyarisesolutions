// Services as listed on the existing Kyarise website.

export const services = [
  {
    id: "web",
    number: "01",
    title: "Enterprise Web Development",
    short: "Websites and web applications",
    description:
      "Custom full-stack web applications, e-commerce platforms with secure payments, CMS integration, API development and Progressive Web Apps.",
    points: [
      "Custom full-stack web applications",
      "E-commerce platforms with secure payments",
      "CMS integration and API development",
      "Progressive Web Apps",
    ],
    visual: "web",
    photo: { src: "/images/external/coder-screen.webp", alt: "A developer's code editor filled with source code", width: 1920, height: 996 },
    tools: ["React", "Next.js", "Node.js", "PHP", "MySQL"],
  },
  {
    id: "mobile",
    number: "02",
    title: "Mobile Application Development",
    short: "iOS and Android apps",
    description:
      "Native and cross-platform apps for iOS and Android, with App Store deployment, real-time features and push notifications.",
    points: [
      "Native iOS and Android development",
      "Cross-platform apps with Flutter and React Native",
      "App Store optimisation and deployment",
      "Real-time features and push notifications",
    ],
    visual: "mobile",
    photo: { src: "/images/external/trading-apps-iphone.jpg", alt: "A hand holding a smartphone with app icons", width: 1920, height: 1280 },
    tools: ["React Native", "Expo", "Flutter"],
  },
  {
    id: "design",
    number: "03",
    title: "UI/UX Design",
    short: "Interfaces people can use",
    description:
      "User research, usability testing, wireframes, interactive prototypes, visual design systems, accessibility and responsive layouts.",
    points: [
      "User research and usability testing",
      "Wireframing and interactive prototypes",
      "Visual design and design systems",
      "Accessibility and responsive design",
    ],
    visual: "design",
    photo: { src: "/images/external/ui-wireframe-form.jpg", alt: "Interface wireframes for a form, showing empty and filled states with field options", width: 1320, height: 1262 },
    tools: ["Prototyping", "Design systems"],
  },
  {
    id: "video",
    number: "04",
    title: "Video Editing & Motion",
    short: "Post-production and motion graphics",
    description:
      "Multi-camera editing, colour grading, motion graphics and visual effects, sound design and content cut for social media and ads.",
    points: [
      "Multi-camera editing and colour grading",
      "Motion graphics and visual effects",
      "Sound design and audio mixing",
      "Social media and ad content",
    ],
    visual: "video",
    photo: { src: "/images/external/editing-suite.jpg", alt: "A digital editing suite with monitors and edit controls", width: 2400, height: 1597 },
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  },
];

export const moreServices = [
  {
    title: "Data Dashboards & Analytics",
    description:
      "Real-time insights and custom dashboards that show performance and KPIs in one place.",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Secure, scalable cloud infrastructure with automated deployments, cloud migration and ongoing maintenance.",
  },
];
