import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Texas Therapy Guide (Demo)",
  description:
    "An SEO-first therapy decision guide for Texas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
