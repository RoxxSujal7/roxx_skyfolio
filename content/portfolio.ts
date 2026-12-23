export type CaseStudy = {
  overview: string;
  problem: string;
  roleDetail: string;
  features: readonly string[];
  architecture: string;
  stack: readonly string[];
  keyDecisions: readonly string[];
  status: string;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  role?: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  features?: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
  caseStudy?: CaseStudy;
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://roxx-skyfolio.vercel.app";

export const profile = {
  name: "Sujal Kumar",
  email: "sujalsah9@gmail.com",
  github: "https://github.com/RoxxSujal7",
  linkedin: "https://www.linkedin.com/in/sujalroxx7/",
};

export const portrait = {
  src: "/images/character-seated.webp",
  alt: "Illustrated developer sitting in a black office chair, playing with a yo-yo",
  width: 1146,
  height: 1372,
};

export const projects: readonly Project[] = [
  {
    id: "ambedkar-archive",
    name: "Ambedkar Archive",
    category: "AI Web Platform",
    role: "Sole Developer: frontend, API, database, AI assistant and voice interface",
    color: "yellow",
    description: "A searchable archive of Ambedkar’s writings, with AI and voice.",
    features: [
      "Complete works, letters, Constituent Assembly debates and a timeline",
      "Search across the archive",
      "AI research assistant using Gemini",
      "Voice input and read-aloud in English, Hindi and Marathi",
      "Built with Node.js, Express and MongoDB",
    ],
    image: {
      src: "/images/projects/ambedkar-archive.webp",
      alt: "Dr. B. R. Ambedkar Digital Heritage Archive homepage featuring the archive search bar, volume actions, and an archival portrait of Dr. B. R. Ambedkar.",
      width: 940,
      height: 560,
    },
    links: [
      { label: "Live site", href: "https://ambedkar-archive.vercel.app/" },
      { label: "Source", href: "https://github.com/RoxxSujal7/brsih2026" },
    ],
    caseStudy: {
      overview:
        "A searchable digital archive of Dr. B. R. Ambedkar’s writings, letters, Constituent Assembly debates, and timeline, paired with a Google Gemini research assistant and voice input and read-aloud in English, Hindi, and Marathi.",
      problem:
        "Ambedkar’s writings, correspondence, and legislative debates are spread across separate publications and scans, which makes searching across sources and multilingual reading difficult.",
      roleDetail:
        "Sole Developer. I designed and built the frontend, Node.js/Express API, MongoDB storage, Google Gemini research assistant integration, and Web Speech voice interface.",
      features: [
        "Catalog of 20 English volumes alongside letters, Constituent Assembly debates, the 22 vows, memorials, OCR tools, and a historical timeline.",
        "Search across archive collections.",
        "Google Gemini research assistant with request rate limiting, input sanitization, and prompt-injection pattern checks.",
        "Voice input and read-aloud in English, Hindi, and Marathi using the Web Speech API.",
        "User bookmarks, reading progress, authentication, and admin endpoints.",
      ],
      architecture:
        "A static HTML, CSS, and JavaScript frontend calls an Express API structured into 16 route modules and 7 service modules, deployed behind a Vercel serverless entry point with MongoDB for persistence.",
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Google Gemini API",
        "Web Speech API",
      ],
      keyDecisions: [
        "Passed the Gemini API key in the x-goog-api-key header instead of a query parameter so the key does not appear in request URLs or logs.",
        "Added a rate limit (30 requests per minute per IP) and a 1,000-character input cap on the chat endpoint.",
      ],
      status: "Live.",
    },
  },
  {
    id: "udaan-2026",
    name: "UDAAN 2026",
    category: "Fest Website",
    role: "Sole Developer: frontend, React islands, API and database",
    color: "blue",
    description: "A sports and cultural fest website with registration and results, built solo.",
    features: [
      "12 sports and cultural events, plus 3 esports titles",
      "Six-step online registration",
      "Championship results with podiums and rankings",
      "Photo gallery and past-editions archive",
      "Password-protected admin dashboard for registrations, matches and announcements",
      "Built with JavaScript, React islands, Supabase and Cloudflare Pages",
    ],
    image: {
      src: "/images/projects/udaan-2026.webp",
      alt: "UDAAN 2026 homepage with the festival wordmark, three geometric athlete silhouettes under colored spotlights, and a registration button.",
      width: 954,
      height: 620,
    },
    links: [
      { label: "Live site", href: "https://roxx-udaan-bce.pages.dev/" },
      { label: "Source", href: "https://github.com/RoxxSujal7/roxx-udaan-bce" },
    ],
    caseStudy: {
      overview:
        "The official website, registration portal, and championship results platform for UDAAN 2026, Bhagalpur College of Engineering’s annual sports and cultural fest.",
      problem:
        "The fest needed one place for event details, multi-step student registration, championship podiums and rankings, photo galleries, and organizer management of registrations, matches, and announcements.",
      roleDetail:
        "Sole Developer. I designed and built the static pages, React 19 islands, Cloudflare Pages Functions API, Supabase database schema, and admin dashboard.",
      features: [
        "12 sports and cultural events plus 3 esports titles.",
        "Six-step online registration form backed by POST /api/registrations.",
        "Championship results view with podiums, rankings, and competition filters.",
        "Photo gallery and past-editions archive.",
        "Password-protected admin dashboard for registrations, matches, announcements, teams, podiums, and brackets.",
      ],
      architecture:
        "Static HTML pages mount prebuilt React 19 islands bundled with esbuild. Registration submissions and admin actions route through Cloudflare Pages Functions (/api/*) to Supabase PostgreSQL tables defined in versioned SQL migrations.",
      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React 19",
        "esbuild",
        "Tailwind CSS v4",
        "Supabase PostgreSQL",
        "Cloudflare Pages & Functions",
      ],
      keyDecisions: [
        "Kept outer pages as static HTML and mounted interactive workflows (events, registration, gallery, archive, results, admin) as separate React islands bundled with esbuild.",
      ],
      status: "Live.",
    },
  },
  {
    id: "technoriti-27",
    name: "TECHNORITI '27",
    category: "Tech Fest Portal",
    role: "Owner & Sole Developer (in progress): frontend, API and database",
    color: "accent",
    description: "A tech fest portal for registration, payments and event-day check-in.",
    features: [
      "26 competitions across 5 categories",
      "Four-step registration with saved drafts and team joining",
      "UPI payment submission for verification",
      "QR entry passes and attendance scanning for gate, events, mess and hostel",
      "Role-based admin access with MFA",
      "Built with React, TypeScript and Supabase (15 Edge Functions)",
    ],
    image: {
      src: "/images/projects/technoriti-27.webp",
      alt: "TECHNORITI '27 homepage showing the festival wordmark for Bhagalpur College of Engineering alongside a cosmic black-hole visual and top navigation.",
      width: 960,
      height: 600,
    },
    links: [
      { label: "Live site", href: "https://technoritibce.in/" },
      { label: "Source", href: "https://github.com/RoxxSujal7/roxx-bce-technoriti" },
    ],
    caseStudy: {
      overview:
        "The full-stack festival portal (in progress) for TECHNORITI '27, Bhagalpur College of Engineering’s February 2027 technical and cultural fest.",
      problem:
        "A multi-category tech fest needs structured team registration, UPI payment verification, scannable entry and attendance passes across multiple campus checkpoints, and role-separated access for admins, coordinators, gate staff, and participants.",
      roleDetail:
        "Owner & Sole Developer (in progress). I am independently designing and building the React and TypeScript frontend, Supabase PostgreSQL schema and Row-Level Security policies, and 15 Deno Edge Functions covering registration, payment verification, QR check-in, and administration.",
      features: [
        "26 competitions across 5 categories.",
        "Four-step delegate registration with saved drafts and team joining.",
        "UPI payment submission and admin verification workflow.",
        "QR entry passes and attendance scanning for gate, events, mess, and hostel checkpoints.",
        "Role-based admin access with MFA.",
        "Official downloads with in-page PDF viewing and tutorial video modals.",
      ],
      architecture:
        "A React 18 and TypeScript web app communicates with Supabase PostgreSQL (Row-Level Security and RPCs) and 15 Deno Edge Functions covering device initialization, email auth gating, registration lifecycle, UTR submission and payment verification, pass scanning, closing reminders, and role-based management endpoints.",
      stack: [
        "React 18",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL, Auth, 15 Deno Edge Functions)",
        "Vercel",
      ],
      keyDecisions: [
        "Routed privileged workflows (registration creation, UTR uniqueness checks, payment verification, and pass scanning) through Deno Edge Functions with origin-checked CORS, rate limiting, and fail-closed auth gates.",
      ],
      status: "In progress for the February 2027 festival.",
    },
  },
];

export const experience = [
  {
    period: "Nov 2026 – Present",
    title: "Owner & Sole Developer",
    place: "TECHNORITI '27, Bhagalpur College of Engineering",
    detail: "Independently designing and building registration, payment verification and QR check-in for the February 2027 fest",
    skills: ["React", "TypeScript", "Supabase"],
  },
  {
    period: "Nov 2026",
    title: "Sole Developer",
    place: "UDAAN 2026, Bhagalpur College of Engineering",
    detail: "Independently designed and built the fest website, registration form, API and admin dashboard",
    skills: ["JavaScript", "React", "Supabase", "Cloudflare"],
  },
  {
    period: "Dec 2025 – Jan 2026",
    title: "Intern",
    place: "Centre of Excellence, Government Women ITI (TATA Technologies)",
    detail: "Report on IoT architecture and microcontroller programming",
    skills: ["IoT", "Microcontrollers"],
  },
] as const;
