import type { Metadata } from "next";
import DriftSpace404 from "../components/not-found/drift-space-404";
import "./styles/not-found.css";

export const metadata: Metadata = {
  title: "404 — Lost in Space | Sujal Kumar",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <DriftSpace404 />;
}
