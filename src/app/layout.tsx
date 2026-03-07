import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseShift — Employee Performance & Engagement",
  description:
    "A modern, lightweight SaaS platform for hybrid and remote teams to track goals, run 1-on-1s, and share peer recognition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
