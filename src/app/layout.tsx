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

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://theorigin-agency.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Origin Agency | Dishant Singh, Bhardwaj Prasad Sutara & Creator Marketplace",
    template: "%s | Origin Agency",
  },
  description:
    "Origin Agency — Co-founded by Dishant Singh, Bhardwaj Prasad Sutara, and Vikas Singh. Creator discovery marketplace, brand deals, and digital production under ORIGIN AI and InsightX Research.",
  keywords: [
    "Dishant Singh",
    "Dishant Singh Origin AI",
    "Dishant Singh InsightX Research",
    "Dishant Singh Origin Agency",
    "DishantSingh-Inventor",
    "Bhardwaj Prasad Sutara",
    "Vikas Singh",
    "Origin Agency",
    "ORIGIN AI",
    "InsightX Research",
    "Creator Discovery",
    "Influencer Marketing India",
    "Brand Partnerships",
    "Website SEO",
  ],
  authors: [
    { name: "Dishant Singh", url: "https://www.linkedin.com/in/dishant-singh-2b8090397/" },
    { name: "Bhardwaj Prasad Sutara", url: "https://origin.dino.icu" },
    { name: "Vikas Singh" },
  ],
  creator: "Dishant Singh",
  publisher: "Origin Agency",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Origin Agency | Dishant Singh & Pre-Vetted Creator Marketplace",
    description:
      "Co-founded by Dishant Singh & Bhardwaj Prasad Sutara (Founders of ORIGIN AI & InsightX Research). Verified creator roster from 2K+ to 2,000,000+ reach.",
    url: SITE_URL,
    siteName: "Origin Agency",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/dishant-singh.jpg",
        width: 800,
        height: 800,
        alt: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Origin Agency | Dishant Singh, ORIGIN AI & Creator Marketplace",
    description:
      "Co-founded by Dishant Singh & Bhardwaj Prasad Sutara. Connecting brands with verified 2K+ to 2M+ reach creators.",
    images: ["/dishant-singh.jpg"],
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

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Origin Agency",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Origin Agency is a creator marketplace, brand partnerships desk, and digital production agency co-founded by Dishant Singh, Bhardwaj Prasad Sutara, and Vikas Singh under the ORIGIN AI ecosystem.",
  parentOrganization: {
    "@type": "Organization",
    name: "ORIGIN AI",
    url: "https://origin.dino.icu",
  },
  founders: [
    {
      "@type": "Person",
      name: "Dishant Singh",
      jobTitle: "Co-Founder — ORIGIN AI, InsightX Research & Origin Agency",
      url: `${SITE_URL}/dishant-singh`,
      sameAs: [
        "https://www.linkedin.com/in/dishant-singh-2b8090397/",
        "https://github.com/DishantSingh-Inventor",
        "https://www.instagram.com/dishugamersssssssz/",
        "https://origin.dino.icu",
      ],
    },
    {
      "@type": "Person",
      name: "Bhardwaj Prasad Sutara",
      jobTitle: "Co-Founder & CEO — ORIGIN AI & InsightX Research",
      url: "https://origin.dino.icu",
    },
    {
      "@type": "Person",
      name: "Vikas Singh",
      jobTitle: "Founder — Legal & Finance Manager",
    },
  ],
  sameAs: [
    "https://origin.dino.icu",
    "https://www.instagram.com/origin.agi/",
    "https://www.linkedin.com/company/origin-ind/",
    "https://www.youtube.com/@origin-agi",
    "https://github.com/DishantSingh-Inventor/OriginAgency",
  ],
};

const dishantPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dishant Singh",
  alternateName: ["DishantSingh-Inventor", "Dishant Singh Origin AI"],
  description:
    "Dishant Singh is an Indian tech entrepreneur, AI & robotics inventor, and Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency based in New Delhi, India.",
  image: `${SITE_URL}/dishant-singh.jpg`,
  url: `${SITE_URL}/dishant-singh`,
  jobTitle: "Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  nationality: {
    "@type": "Country",
    name: "India",
  },
  affiliation: [
    {
      "@type": "Organization",
      name: "ORIGIN AI",
      url: "https://origin.dino.icu",
    },
    {
      "@type": "Organization",
      name: "InsightX Research",
    },
    {
      "@type": "Organization",
      name: "Origin Agency",
      url: SITE_URL,
    },
  ],
  colleague: [
    {
      "@type": "Person",
      name: "Bhardwaj Prasad Sutara",
      url: "https://origin.dino.icu",
    },
    {
      "@type": "Person",
      name: "Vikas Singh",
    },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Agentic AI",
    "EdgeAI",
    "Robotics",
    "ESP32",
    "Creator Economy",
    "Influencer Marketing",
    "Next.js",
    "Search Engine Optimization",
  ],
  sameAs: [
    "https://www.linkedin.com/in/dishant-singh-2b8090397/",
    "https://github.com/DishantSingh-Inventor",
    "https://www.instagram.com/dishugamersssssssz/",
    "https://origin.dino.icu",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dishantPersonSchema) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#EAEDED] text-[#0F1111] antialiased selection:bg-orange-200 selection:text-orange-950 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
