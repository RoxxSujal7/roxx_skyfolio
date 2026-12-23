import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "../content/portfolio";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/fall.css";
import "./styles/enhancements.css";

const description =
  "Portfolio of Sujal Kumar — an ECE student and Full-Stack & AI Developer building full-stack web apps, AI-enabled portals, and college fest websites.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sujal Kumar | Portfolio",
  description,
  authors: [{ name: "Sujal Kumar", url: "https://github.com/RoxxSujal7" }],
  openGraph: {
    type: "website",
    title: "Sujal Kumar | Portfolio",
    description,
    url: "/",
    siteName: "Sujal Kumar | Portfolio",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Sujal Kumar — Full-Stack & AI Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujal Kumar | Portfolio",
    description,
    images: ["/og.png"],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#e4f2ff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
