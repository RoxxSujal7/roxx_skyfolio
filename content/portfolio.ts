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
