import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AIShare — Discover How Real People Use AI",
    template: "%s | AIShare",
  },
  description:
    "A community for sharing practical AI use cases. Guides, tips, and workflows from everyday people — no jargon, no hype, just what works.",
  openGraph: {
    title: "AIShare — Discover How Real People Use AI",
    description:
      "Practical AI guides, tips, and workflows shared by a community of everyday users.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
