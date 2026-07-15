import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md. Mashrur Kabir — Full-Stack Developer",
  description:
    "Full-Stack Web Developer specializing in Next.js, Node.js, and AI-powered applications.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "Node.js",
    "AI",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Md. Mashrur Kabir" }],
  openGraph: {
    title: "Md. Mashrur Kabir — Full-Stack Developer",
    description:
      "Building premium web products with AI and modern engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-transparent text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
