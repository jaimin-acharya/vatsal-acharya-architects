import type { Metadata } from "next";
import { EB_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vatsalacharyaarchitects.com"),
  title: {
    default: "Vatsal Acharya Architects — Designing Timeless Spaces",
    template: "%s | Vatsal Acharya Architects",
  },
  description:
    "Designing timeless spaces with purpose and precision. An architecture practice rooted in essentialism, based in Ahmedabad, working globally. Residential, commercial, and institutional design.",
  keywords: [
    "Vatsal Acharya",
    "Architects",
    "Architecture",
    "Ahmedabad",
    "Gujarat",
    "Interior Design",
    "Residential Design",
    "Commercial Architecture",
    "Minimalist Architecture",
    "Indian Architecture",
  ],
  authors: [{ name: "Vatsal Acharya Architects" }],
  openGraph: {
    title: "Vatsal Acharya Architects — Designing Timeless Spaces",
    description:
      "An architecture practice rooted in essentialism. Based in Ahmedabad, working globally.",
    type: "website",
    locale: "en_US",
    siteName: "Vatsal Acharya Architects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vatsal Acharya Architects",
    description:
      "Designing timeless spaces with purpose and precision.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${manrope.variable} scroll-smooth`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
