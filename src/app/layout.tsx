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
  title: "Origin Agency | Creator Discovery & Brand Partnerships",
  description:
    "Origin Agency connects pre-vetted YouTube and Instagram creators with brands for high-converting sponsorships and influencer campaigns. Part of the ORIGIN AI ecosystem.",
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
    title: "Origin Agency | Creator Discovery & Brand Partnerships",
    description:
      "Curated, verified creator roster with 2K+ to 312K+ authentic subscribers and followers ready for brand collaborations.",
    url: "https://origin.dino.icu",
    siteName: "Origin Agency",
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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-white text-slate-900 antialiased selection:bg-orange-100 selection:text-orange-900 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
