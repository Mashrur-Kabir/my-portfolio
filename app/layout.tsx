import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, Fragment_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});
const fragment = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment",
  display: "swap",
});

const title = "Md. Mashrur Kabir — Full-Stack Developer";
const description =
  "Full-stack developer from Dhaka building production web apps with Next.js, Node.js and AI. B.Sc. in Computing & Information Systems (AI in IoT), CGPA 3.97.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · Mashrur Kabir" },
  description,
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "Node.js",
    "TypeScript",
    "React",
    "AI",
    "RAG",
    "Bangladesh",
  ],
  authors: [{ name: "Md. Mashrur Kabir", url: SITE_URL }],
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Mashrur Kabir",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0c" },
  ],
};

// Runs before paint so the saved palette never flashes.
const paletteScript = `(function(){try{var p=localStorage.getItem("palette");if(["ember","moss","iris","tide"].indexOf(p)>-1){document.documentElement.setAttribute("data-palette",p)}}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable} ${fragment.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
