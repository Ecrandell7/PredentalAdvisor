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
    default: "Predental Advisor - Make Each Step Toward Dental School Clear",
    template: "%s | Predental Advisor",
  },
  description:
    "A source-conscious predental guide built from a current D2 student's perspective to help you understand the process, prepare with purpose, and choose your next step.",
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
    title: "Predental Advisor - Make Each Step Toward Dental School Clear",
    description:
      "Personable, source-conscious guidance from first exploration through application, interviews, and acceptance.",
    type: "website",
    siteName: "Predental Advisor",
    images: [
      {
        url: "/og.png",
        width: 1664,
        height: 960,
        alt: "Predental Advisor - Your next steps to dental school, made clear.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Predental Advisor - Make Each Step Toward Dental School Clear",
    description:
      "Personable, source-conscious guidance from first exploration through application, interviews, and acceptance.",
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
