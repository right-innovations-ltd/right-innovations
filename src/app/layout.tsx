import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Right Innovations | AI Automation & Consulting Agency",
  description: "Transform your business with intelligent AI automation. We help companies automate workflows, build AI agents, and scale operations efficiently.",
  keywords: ["AI automation", "AI consulting", "chatbots", "workflow automation", "AI agents", "business automation"],
  authors: [{ name: "Right Innovations" }],
  openGraph: {
    title: "Right Innovations | AI Automation & Consulting Agency",
    description: "Transform your business with intelligent AI automation.",
    type: "website",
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
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-navy-950 text-white"
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
