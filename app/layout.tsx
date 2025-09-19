import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import Navigation from "../src/components/Navigation";
import FloatingFeedback from "../src/components/FloatingFeedback";
import ScrollToTop from "../src/components/ScrollToTop";
import "./globals.css";
import "../src/index.css";

export const metadata: Metadata = {
  title: "SearchGlass - AI-Powered Search",
  description: "Beautiful glassmorphism search application",
  generator: "Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          <Navigation />
          {children}
          <FloatingFeedback />
          <ScrollToTop />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
