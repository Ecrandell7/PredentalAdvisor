import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "./globals.css";
import "./dental-theme.css";
import "./color-pop.css";
import "./logo-refinement.css";
import "./journey-tooth-refinement.css";
import "./hero-dental-motif.css";
import "./usability-refinements.css";
import "./advisor-enhancements.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Predental Advisor — Plan your path to dental school",
    template: "%s | Predental Advisor",
  },
  description:
    "Direct, source-backed guidance for exploring dentistry, preparing for the DAT, building an application, and comparing dental schools.",
  applicationName: "Predental Advisor",
  keywords: [
    "predental",
    "dental school",
    "DAT",
    "AADSAS",
    "dental school directory",
    "dental school application",
  ],
  openGraph: {
    title: "Predental Advisor — Plan your path to dental school",
    description:
      "Direct, practical guidance from first exploration through dental school interviews.",
    type: "website",
    siteName: "Predental Advisor",
    images: [
      {
        url: "/og.png",
        width: 1664,
        height: 960,
        alt: "Predental Advisor — Your next step to dental school, made clear.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Predental Advisor — Plan your path to dental school",
    description:
      "Direct, practical guidance from first exploration through dental school interviews.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#181c1b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
