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
  title: "Origin Agency | High-Impact Creator Discovery & Brand Partnerships",
  description: "Origin Agency connects pre-vetted YouTube and Instagram creators with Tier-1 brands for high-converting sponsorships and influencer campaigns. Powered by the ORIGIN AI ecosystem.",
  keywords: [
    "Origin Agency",
    "Origin AI",
    "Creator Discovery",
    "Influencer Marketing India",
    "Brand Partnerships",
    "YogaBar Sponsorship",
    "YouTube Creator Agency",
    "Gayatri Das",
    "Dishant Singh",
    "Bhardwaj Prasad Sutara"
  ],
  authors: [{ name: "Dishant Singh & Bhardwaj Prasad Sutara" }],
  openGraph: {
    title: "Origin Agency | High-Impact Creator Discovery & Brand Partnerships",
    description: "Curated, verified creator roster with >2K+ authentic subscribers ready for immediate brand collaborations.",
    url: "https://origin.dino.icu",
    siteName: "Origin Agency",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Origin Agency - Creator Partnerships",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#08090C] text-[#F3F4F6] antialiased selection:bg-indigo-500/30 selection:text-indigo-200 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
