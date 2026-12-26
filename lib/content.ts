// Prefilled message for the WhatsApp and email contact links.
const messageTemplate = "Hi Mardova,\n\nAbout me:\n- Name:\n- Email:\n- Based in:\n\nWhat I want to is:\n\n__\nThanks!";

export const site = {
  name: "Mardova",
  email: "mardovacs@gmail.com",
  whatsappDisplay: "+62 813 2366 0796",
  whatsappHref:
    "https://wa.me/6281323660796?text=" +
    encodeURIComponent(messageTemplate),
  emailHref: "mailto:mardovacs@gmail.com?body=" + encodeURIComponent(messageTemplate),
  linkedinHref: "https://www.linkedin.com/in/mardova",
  githubHref: "https://github.com/mardovva",
  timezone: "Bandung, Indonesia GMT+7",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Bandung%2040616",
};

export const hero = {
  // One line per row of the headline.
  title: "AI & Big Data\nand Technological\nLiteracy",
  paragraphs: [
    "Building AI platforms to solve real-world problems.\nManager of Research and Publication at IEEE Student Branch 2027.",
  ],
};

export type OutcomeMedia = string | { video: string; poster: string };

export type Project = {
  slug: string;
  name: string;
  /** Short text shown on the hover overlay of the card. */
  description: string;
  /** One-liner shown at the top of the detail page. */
  headline: string;
  /** Type of AI technology the project uses, shown before Role on the detail page. */
  ai: string;
  /** The AI part is a design (for example in a Figma prototype), not built yet: the label reads "AI Technology (concept)". */
  aiConcept?: boolean;
  role: string;
  timeline: string;
  /** Optional links shown at the end of "The outcome", as clickable text (never the raw address). */
  links?: { label: string; href: string }[];
  challenge?: string[];
  process?: string[];
  /** Tools used, shown under "The process" with their logos (files in public/images/logos, see lib/logos.ts). */
  tech?: string[];
  /** Optional picture under "The process" (file in public/images/projects). Without it a grey placeholder shows. */
  processImage?: string;
  outcome?: string[];
  /** Optional logo shown in place of the name text at the top of the detail page (public/images/projects/<slug>-logo.png). */
  logo?: { width: number; height: number };
  /**
   * Optional pictures or videos under "The outcome", one per slot; null or a missing slot shows a grey placeholder.
   * A picture is a file in public/images/projects (1200:880). A video is a phone-shaped clip in public/videos plus
   * a poster picture, shown centred in the same frame.
   */
  outcomeMedia?: (OutcomeMedia | null)[];
};

// Selected projects. Each one gets a card on the home page and a detail page at /<slug>.
// Texts come from Resume.pdf. Anything left out shows "Coming soon." on the detail page.
export const projects: Project[] = [
  {
    slug: "satwarta",
    ai: "Computer Vision & LLM",
    outcomeMedia: [
      "/images/projects/satwarta-outcome-1.jpg",
      "/images/projects/satwarta-outcome-2.jpg",
      "/images/projects/satwarta-outcome-3.jpg",
    ],
    logo: { width: 1528, height: 252 },
    name: "Satwarta",
    description: "AI-based wildlife identification and rescue platform for animals affected by wildfires.",
    headline:
      "An AI-based platform where citizens report wildlife affected by wildfires and the right officers receive the report.",
    role: "Full-Stack Developer",
    timeline: "2026",
    links: [{ label: "Live site", href: "https://satwarta.vercel.app" }],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MapLibre GL", "Supabase", "PostGIS", "Gemini API", "Cloudflare Turnstile", "Vercel"],
    challenge: [
      "Citizens who find wildlife affected by wildfires need a simple way to report it, and the responsible officers need to receive that report in their own region.",
    ],
    process: [
      "Built a platform where citizens report wildlife affected by wildfires, with Gemini-assisted animal detection on submitted photos, live statistics, MapLibre GL mapping with NASA FIRMS hotspot data, and region-based routing of reports to the responsible officers.",
      "Developed a Gemini chat assistant that gives citizens first-aid guidance for injured wildlife, and a donation system that links reports to pledges.",
      "Secured the backend on Supabase PostgreSQL (PostGIS) with row-level security, server-only API route handlers, rate limiting, and Cloudflare Turnstile bot protection; deployed on Vercel.",
    ],
    outcome: ["Deployed on Vercel and live online."],
  },
  {
    slug: "sunlitmap",
    ai: "LLM Recommendation",
    logo: { width: 1269, height: 247 },
    name: "SunlitMap",
    description: "AI-based solar energy feasibility platform with map drawing and PDF reports.",
    headline: "An AI-based solar energy feasibility platform: draw land or a rooftop on a map and get an estimate.",
    role: "Full-Stack Developer",
    timeline: "2026",
    links: [{ label: "Live site", href: "https://sunlitmap.vercel.app" }],
    tech: ["Next.js", "TypeScript", "Mapbox GL", "Leaflet.js", "Gemini API", "NASA POWER API", "Zustand", "Zod", "Recharts", "jsPDF", "Vitest"],
    challenge: ["Let users judge solar energy feasibility straight from a map, without calculating it by hand."],
    process: [
      "Built a platform where users draw land or rooftops on a map and get panel capacity, monthly production, investment, payback, and CO2 impact estimates, with PDF report export.",
      "Integrated Google Gemini through server-side API routes for panel type and brand recommendations, and NASA POWER climate data cached on the server for 30 days.",
      "Rebuilding the original Leaflet and vanilla JavaScript version as SunlitMap+ in Next.js and TypeScript, with Mapbox GL 3D terrain and buildings, Zustand state, Zod validation, Recharts, and Vitest tests.",
    ],
    outcome: [
      "Presented SunlitMap as a smart energy transition solution at the International Undergraduate Essay Competition UNLIMITED 2026 (BEM FT Universitas Diponegoro), and won Best Innovation and Best Presentation.",
    ],
  },
  {
    slug: "eyevoice",
    ai: "Computer Vision & Machine Learning",
    logo: { width: 1274, height: 203 },
    processImage: "/images/projects/eyevoice-process.jpg",
    name: "EyeVoice",
    description: "Eye-gaze and blink communication prototype, led by a team of five.",
    headline:
      "A web prototype that lets people with severe motor impairments communicate by gaze and blink using an ordinary webcam.",
    role: "Team Lead (5 members)",
    timeline: "2026",
    links: [{ label: "Watch the EyeVoice video on YouTube", href: "https://youtu.be/czr_jW7Db4I" }],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WebGazer", "MediaPipe", "Remotion"],
    challenge: [
      "Let people with severe motor impairments communicate with an ordinary webcam, with all camera processing in the browser and no image leaving the device.",
    ],
    process: [
      "Led a 5-member team for Hackvidia Arkavidia 11.0 and drove the project end to end: idea, research, team organization, tech stack architecture, business plan, Lean Canvas, and the structure and components of the presentation video.",
      "Implemented gaze-to-screen regression, One-Euro smoothing, calibration, blink detection, and a head-movement guard on top of WebGazer and MediaPipe Face Mesh, with unit tests for the blink and gaze logic.",
      "Designed a dwell-based two-level zone keyboard, quick phrases, word suggestions, and a caregiver companion panel; produced the pitch visuals as 1920x1080 motion-graphic clips with Remotion.",
    ],
  },
  {
    slug: "wmil",
    ai: "Natural Language Processing",
    aiConcept: true,
    outcomeMedia: [
      "/images/projects/wmil-outcome-1.jpg",
      "/images/projects/wmil-outcome-2.jpg",
      "/images/projects/wmil-outcome-3.jpg",
    ],
    logo: { width: 1926, height: 506 },
    processImage: "/images/projects/wmil-process.jpg",
    name: "W MIL!",
    description: "Figma prototype that flags hate speech and misinformation before a message is sent.",
    headline:
      "An interactive Figma prototype of a keyboard widget and learning app that flags hate speech and misinformation before a message is sent.",
    role: "Project Manager",
    timeline: "2026",
    links: [
      { label: "Project link", href: "https://www.figma.com/proto/WvjL1kTivnu4ISzNEffz1B/W-MIL--learning-app?node-id=335-1703&p=f&viewport=-285%2C-710%2C0.67&t=JE7AIRwSFLSgiwlg-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=335%3A1703&page-id=0%3A1" },
      { label: "Watch the W MIL! video on YouTube", href: "https://youtu.be/LknzLipFJk4" },
    ],
    challenge: ["Flag hate speech and misinformation before a message is sent."],
    process: [
      "Led a 3-member team in designing an interactive Figma prototype of a keyboard widget and learning app for the UNESCO Global Youth Hackathon 2026.",
      "Specified the planned architecture: BERT-based hate speech detection in 104+ languages and Google Fact Check Tools.",
    ],
    outcome: [
      "Surveyed 68 university students: 94.1% were willing to use the app. Submitted to the UNESCO Global Youth Hackathon 2026 under the theme “Play Your Path: Youth Designing the Future of Media and Information Literacy.”",
    ],
  },
  {
    slug: "skinning",
    ai: "Computer Vision & Recommendation",
    aiConcept: true,
    outcomeMedia: [
      { video: "/videos/skinning-outcome-1.mp4", poster: "/images/projects/skinning-outcome-1-poster.jpg" },
      "/images/projects/skinning-outcome-2.jpg",
      "/images/projects/skinning-outcome-3.jpg",
    ],
    logo: { width: 1241, height: 316 },
    processImage: "/images/projects/skinning-process.jpg",
    name: "Skinning",
    description: "Gamified dermatology health app, designed as a Figma concept.",
    headline: "A gamified mobile app concept for dermatology patients, designed in Figma.",
    role: "UI/UX Designer",
    timeline: "2025 – 2026",
    challenge: ["Support education, habit building, and behavior change for dermatology patients."],
    process: [
      "Designed a Figma prototype of a gamified mobile app for education, habit building, and behavior change for dermatology patients.",
    ],
    outcome: [
      "4th Place and Most Insightful Essay at the International Essay Competition & English Camp (Student Exchange Abroad, 2025 – 2026), among 84 teams from Indonesia, Malaysia, Pakistan, and Thailand.",
    ],
  },
];

export const about = {
  headline: "Building platforms with AI features, from idea to deployment.",
  paragraph:
    "I'm Mardova, a Computer Science student at Universitas Padjadjaran who works on AI, big data, and technological literacy and builds platforms with AI features. I currently serve as Manager of Research and Publication at the IEEE Student Branch of Universitas Padjadjaran. I have led teams of 3 and 5 members at the UNESCO Global Youth Hackathon 2026, IYREF Hackathon, and Hackvidia Arkavidia 11.0, won awards in international and national competitions, and work remotely for two companies. Based in Bandung, West Java, Indonesia (GMT +7), and available for remote contract work!",
};

// Courses listed under "Computer Science & Math" in the skills. Ordered by how important they are on the tech side: programming core, data and platforms,
// systems, then the math behind AI, then the rest.
const coursework = [
  "Algorithms and Programming",
  "Data Structures",
  "Object-Oriented Programming",
  "Database Systems I & II",
  "Web Programming",
  "Operating Systems",
  "Architecture and Computer Organization",
  "Linear Algebra",
  "Calculus I & II",
  "Statistics",
  "Numerical Methods",
  "Discrete Mathematics",
  "Logic in Computer Science",
  "Informatics Physics",
  "Entrepreneurship",
];

export type Row = {
  period: string;
  title: string;
  place?: string;
  description?: string;
  /** Logo of the organization, shown to the left of the title (a path under /public). */
  logo?: string;
  /** Optional scale (0-1) for a logo that looks larger than the others, e.g. one with no empty margin. */
  logoScale?: number;
};

type Group = { label: string; rows: Row[] };

export const groups: Group[] = [
  {
    label: "Experience",
    rows: [
      {
        period: "2026 – Present",
        title: "Metaforma Consultans, Web Developer.",
        logo: "/images/orgs/metaforma-consultans.png",
        logoScale: 0.7,
        place: "Remote, Bandung, Indonesia",
        description:
          "Build the company profile website for a multidisciplinary consulting firm. Set up the custom domain and hosting on Cloudflare Pages and optimize the site for Google Search.",
      },
      {
        period: "2025 – Present",
        title: "Mardova Cipta Optima, Social Media Manager.",
        logo: "/images/orgs/mardova-cipta-optima.png",
        place: "Remote, Bandung, Indonesia",
        description: "Plan, post, and manage content on the company's Instagram account since 2025.",
      },
    ],
  },
  {
    label: "Education",
    rows: [
      {
        period: "Aug 2025 – Present",
        title: "Universitas Padjadjaran, Undergraduate in Computer Science.",
        logo: "/images/orgs/universitas-padjadjaran.svg",
        place: "Sumedang, Indonesia",
        description:
          "2nd-year student.",
      },
      {
        period: "Jul 2022 – May 2025",
        title: "Madrasah Aliyah Swasta Zakaria, Math and Science.",
        logo: "/images/orgs/zakaria.png",
        place: "Bandung, Indonesia",
        description: "Graduated with a high score of 96.95/100.",
      },
    ],
  },
  {
    label: "Awards & Achievements",
    rows: [
      {
        period: "2026",
        title: "Best Innovation and Best Presentation.",
        logo: "/images/orgs/unlimited.png",
        place: "International Undergraduate Essay Competition UNLIMITED 2026",
        description:
          "Presented SunlitMap as a smart energy transition solution under the theme “The Industry 6.0 Nexus.” Organized by BEM FT Universitas Diponegoro.",
      },
      {
        period: "2026",
        title: "UNESCO Global Youth Hackathon 2026.",
        logo: "/images/orgs/unesco.svg",
        place: "UNESCO Media and Information Literacy",
        description:
          "Submitted W MIL! under the theme “Play Your Path: Youth Designing the Future of Media and Information Literacy.”",
      },
      {
        period: "2025 – 2026",
        title: "4th Place and Most Insightful Essay.",
        logo: "/images/orgs/icec.png",
        place: "International Essay Competition & English Camp, Student Exchange Abroad",
        description:
          "Submitted Skinning under the theme “Education, Language, and Technology: Empowering the Next Global Generation,” among 84 teams from Indonesia, Malaysia, Pakistan, and Thailand.",
      },
      {
        period: "2023",
        title: "2nd Place, National Mathematics Essay Competition.",
        logo: "/images/orgs/gmm-v2.png",
        place: "BEM Himatika “Identika”, Universitas Pendidikan Indonesia",
        description:
          "Under the theme “Optimizing the Role of Mathematics to Build a Mathematical Generation Z.”",
      },
    ],
  },
  {
    label: "Leadership & Organizations",
    rows: [
      {
        period: "2026 – Present",
        title: "IEEE Student Branch, Manager of Research and Publication.",
        logo: "/images/orgs/ieee-sb-unpad.png",
        place: "Universitas Padjadjaran",
      },
      {
        period: "2026",
        title: "Energy Village SRE, Vice Head of Events Division.",
        logo: "/images/orgs/energy-village.png",
        place: "Universitas Padjadjaran",
        description:
          "Planned three community programs in Babakan Village, Pangandaran: renewable energy classes for elementary school students, mangrove planting, and a solar power plant (PLTS) installation.",
      },
      {
        period: "2026",
        title: "Major Orientation, Staff, Media and Information Division.",
        logo: "/images/orgs/himatif.png",
        place: "Universitas Padjadjaran",
        description: "Designed Instagram feed posts to share information and announcements with participants.",
      },
      {
        period: "2023 – 2024",
        title: "MPK (Student Representative Council), OSIS Commissions Overseer.",
        description: "Supervised and monitored OSIS programs in the Religious Affairs and Student Health divisions.",
      },
    ],
  },
  {
    label: "Certifications & Training",
    rows: [
      {
        period: "Aug 2026 – Sep 2026",
        title: "Python Programming, Stage 1 (Batch 8).",
        logo: "/images/orgs/samsung-innovation-campus.png",
        place: "Samsung Innovation Campus, Samsung Electronics Indonesia",
        description: "Completed Stage 1: Python from the basics, including programming logic and problem solving.",
      },
    ],
  },
  {
    label: "Skills & Languages",
    rows: [
      {
        period: "Programming Languages",
        title: "",
        description: "C++, Java, Python, Swift, PHP, JavaScript, TypeScript, HTML, CSS, SQL, x86 Assembly",
      },
      {
        period: "Frameworks & Libraries",
        title: "",
        description:
          "Next.js, React, Laravel, Tailwind CSS, Java Swing (NetBeans GUI), MapLibre GL, Mapbox GL, Leaflet.js, Zustand, Zod, Recharts, Remotion, WebGazer, MediaPipe, Vitest",
      },
      {
        period: "Backend, APIs, & Security",
        title: "",
        description:
          "REST API Design, Next.js Route Handlers, Gemini API, NASA POWER API, NASA FIRMS, Session & Cookies, Authentication & Authorization (role-based), Row-Level Security, Rate Limiting, Cloudflare Turnstile",
      },
      {
        period: "Databases",
        title: "",
        description:
          "MySQL, phpMyAdmin, Oracle Database, Oracle APEX, Supabase (PostgreSQL, PostGIS), Database Design (ERD, Normalization), Indexes, Views, Transactions, Replication",
      },
      {
        period: "AI Tools & Prompting",
        title: "",
        description:
          "ChatGPT, Claude (including Claude Code), Gemini (including Gemini for Education), Gemini API, Prompt Engineering, AI-Assisted Development",
      },
      {
        period: "Hosting & Development Tools",
        title: "",
        description:
          "Vercel, Cloudflare Pages, Cloudflare, Squarespace Domains, Visual Studio Code, Xcode, NetBeans, MAMP, Laravel Herd, Git, GitHub, Composer, Maven, Postman, DBngin, Google Colab",
      },
      {
        period: "Design & Media",
        title: "",
        description:
          "Figma, Jitter, draw.io, Tinkercad, Motion Graphics (Remotion), CapCut, iMovie, Audacity, GarageBand",
      },
      {
        period: "Computer Science & Math",
        title: "",
        description:
          coursework.join(", "),
      },
      {
        period: "Languages",
        title: "",
        description:
          "Indonesian (Native), English (written and spoken), Thai (Elementary), Arabic (Elementary), Chinese (Elementary)",
      },
    ],
  },
];
