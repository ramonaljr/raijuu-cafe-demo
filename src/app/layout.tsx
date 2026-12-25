import type { Metadata } from "next";
import { Geist, Merriweather } from "next/font/google";
import { DemoSwitcher } from "@/components/demo-switcher";
import { SiteChatbot } from "@/components/site-chatbot";
import { PageMotion } from "@/components/page-motion";
import { BRAND } from "@/lib/hearth-data";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name} — Coffee & Quiet Coworking in Dallas (Concept Demo)`,
  description: BRAND.description,
  robots: {
    index: false,
    follow: false,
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
      className={`${geist.variable} ${merriweather.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
        <PageMotion />
        <DemoSwitcher />
        <SiteChatbot />
      </body>
    </html>
  );
}
