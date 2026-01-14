import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "AI Agent Builder | Build Powerful AI Agents with Claude Code",
  description: "A hands-on course that transforms non-technical professionals into AI agent builders. Ship real, production-grade agents that solve meaningful problems. By Shravan Tickoo (Swag Wala PM).",
  keywords: ["AI agents", "Claude Code", "no-code", "product management", "automation", "Swag Wala PM"],
  authors: [{ name: "Shravan Tickoo", url: "https://www.linkedin.com/in/shravantickoo/" }],
  openGraph: {
    title: "AI Agent Builder | Build Powerful AI Agents with Claude Code",
    description: "A hands-on course that transforms non-technical professionals into AI agent builders. No coding required.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agent Builder | Build Powerful AI Agents with Claude Code",
    description: "A hands-on course that transforms non-technical professionals into AI agent builders. No coding required.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@400;500;600;700&display=swap" 
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased bg-deep min-h-screen"
        style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}
      >
        {/* Noise texture overlay */}
        <div className="noise-overlay" />
        
        {/* Background gradients */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 radial-gradient-cyan" />
          <div className="absolute inset-0 radial-gradient-violet" />
        </div>
        
        {/* Header */}
        <Header />
        
        {/* Main content */}
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
