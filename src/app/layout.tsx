import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://origin.dino.icu"),
  title: "Origin Agency | Creator Marketplace & Brand Partnerships",
  description:
    "Origin Agency connects pre-vetted YouTube and Instagram creators with brands for paid sponsorships and influencer campaigns. Part of the ORIGIN AI ecosystem.",
  keywords: [
    "Origin Agency",
    "Origin AI",
    "Creator Discovery",
    "Influencer Marketing India",
    "Brand Partnerships",
    "YouTube Creator Agency",
    "Instagram Creator Agency",
    "Dishant Singh",
    "Bhardwaj Prasad Sutara",
  ],
  authors: [{ name: "Dishant Singh & Bhardwaj Prasad Sutara" }],
  openGraph: {
    title: "Origin Agency | Creator Marketplace & Brand Partnerships",
    description:
      "Curated, verified creator roster with 2K+ to 2,000,000+ (2 Million) authentic subscribers and followers ready for brand collaborations.",
    url: "https://origin.dino.icu",
    siteName: "Origin Agency",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#EAEDED] text-[#0F1111] antialiased selection:bg-orange-200 selection:text-orange-950 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
