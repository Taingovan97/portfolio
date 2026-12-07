import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tai Ngo | Go Backend Engineer",
  description: "Tai Ngo is a Go Backend Engineer in Hanoi building real-time systems, event-driven services, and data-intensive backends.",
  openGraph: {
    title: "Tai Ngo | Go Backend Engineer",
    description: "Go backend engineering, real-time systems, and thoughtful software design.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
