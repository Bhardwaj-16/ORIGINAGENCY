import type { Metadata } from "next";
import Link from "next/link";
import {
  ExternalLink,
  Mail,
  Phone,
  ArrowLeft,
  Globe2,
  MapPin,
  Cpu,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { DISHANT_PROJECTS } from "@/data/creators";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://origin-agency.vercel.app");

export const metadata: Metadata = {
  title: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
  description:
    "Official profile of Dishant Singh (DishantSingh-Inventor), Indian tech entrepreneur, AI & robotics builder, and Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency in New Delhi, India.",
  alternates: {
    canonical: "/dishant-singh",
  },
  keywords: [
    "Dishant Singh",
    "Dishant Singh Origin AI",
    "Dishant Singh InsightX Research",
    "Dishant Singh Origin Agency",
    "DishantSingh-Inventor",
    "Dishant Singh New Delhi",
    "Bhardwaj Prasad Sutara",
    "Origin AI founders",
    "InsightX Research founders",
  ],
  openGraph: {
    title: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
    description:
      "Entrepreneur, AI & EdgeAI developer, robotics builder, and Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency.",
    url: `${SITE_URL}/dishant-singh`,
    type: "profile",
    firstName: "Dishant",
    lastName: "Singh",
    username: "DishantSingh-Inventor",
    images: [
      {
        url: "/dishant-singh.jpg",
        width: 800,
        height: 800,
        alt: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research & Origin Agency",
      },
    ],
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateCreated: "2026-11-29T00:00:00+05:30",
  dateModified: "2026-11-29T23:25:00+05:30",
  mainEntity: {
    "@type": "Person",
    name: "Dishant Singh",
    alternateName: "DishantSingh-Inventor",
    description:
      "Dishant Singh is an Indian tech entrepreneur, hardware and AI inventor, and Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency.",
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/dishant-singh.jpg`,
      caption: "Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency",
    },
    jobTitle: "Co-Founder — ORIGIN AI, InsightX Research & Origin Agency",
    email: "mailto:dishantsingh11223@gmail.com",
    telephone: "+91-8588883189",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/in/dishant-singh-2b8090397/",
      "https://github.com/DishantSingh-Inventor",
      "https://www.instagram.com/dishugamersssssssz/",
      "https://origin.dino.icu",
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Dishant Singh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dishant Singh (DishantSingh-Inventor) is an Indian tech entrepreneur, AI & robotics hardware inventor, and Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency, based in New Delhi, India.",
      },
    },
    {
      "@type": "Question",
      name: "What companies did Dishant Singh co-found with Bhardwaj Prasad Sutara?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Together with Bhardwaj Prasad Sutara, Dishant Singh co-founded ORIGIN AI (agentic AI and multi-agent systems at origin.dino.icu) and InsightX Research (verified open research publishing), and runs Origin Agency alongside Vikas Singh.",
      },
    },
    {
      "@type": "Question",
      name: "What engineering and AI projects has Dishant Singh built?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dishant Singh built the ESP32-powered Iron-Man-Helmet with motorized visor and HUD, a 3D-printed AI-powered WALL-E robot, the BeastDeck Raspberry Pi cyberdeck, the AIEdge custom DevBoard, Talk-To-Shifu, and Origin Agency.",
      },
    },
  ],
};

export default function DishantSinghProfilePage() {
  return (
    <div className="min-h-screen bg-[#EAEDED] text-[#0F1111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <header className="bg-[#131921] text-white border-b border-[#232F3E]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-200 hover:text-[#FEBD69] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Origin Agency Marketplace</span>
          </Link>

          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="ORIGIN Logo"
              className="h-7 w-7 object-contain bg-white rounded-[2px] p-0.5"
            />
            <span className="text-sm font-extrabold tracking-tight">
              ORIGIN AGENCY
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-6 space-y-5">
        {/* Hero Profile Box */}
        <section className="market-box-featured p-6 sm:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="shrink-0">
              <img
                src="/dishant-singh.jpg"
                alt="Dishant Singh — Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency"
                className="w-40 h-40 sm:w-48 sm:h-48 object-cover border-2 border-[#C2410C] rounded-[3px] shadow-xs"
              />
            </div>

            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 bg-[#FFF7ED] border border-[#FDBA74] px-2.5 py-1 text-xs font-bold text-[#9A3412] rounded-[2px] mb-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#C2410C]" />
                <span>VERIFIED CO-FOUNDER &bull; TECH INVENTOR</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F1111] tracking-tight">
                Dishant Singh
              </h1>

              <p className="text-sm sm:text-base font-bold text-[#C2410C] mt-1">
                Co-Founder — ORIGIN AI, InsightX Research &amp; Origin Agency
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#565959]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#C2410C]" />
                  New Delhi, India
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[#007185]">
                  <Code2 className="h-3.5 w-3.5" />
                  @DishantSingh-Inventor
                </span>
              </div>

              <p className="mt-3 text-sm text-[#334155] leading-relaxed max-w-3xl">
                Dishant Singh is an Indian tech entrepreneur, AI &amp; EdgeAI hardware
                inventor, and co-founder alongside{" "}
                <strong>Bhardwaj Prasad Sutara</strong> of{" "}
                <strong>ORIGIN AI</strong> (hybrid agentic AI &amp; autonomous digital
                coworker systems) and <strong>InsightX Research</strong> (team-verified
                open research publishing). Alongside{" "}
                <strong>Vikas Singh</strong> and Bhardwaj, Dishant also leads{" "}
                <strong>Origin Agency</strong>, connecting pre-vetted creators
                (2K to 2M+ reach) with high-growth brands and delivering Next.js web,
                SaaS, and SEO solutions.
              </p>

              {/* Verified Social & Authority Links ON TOP */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href="https://www.linkedin.com/in/dishant-singh-2b8090397/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-orange px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href="https://github.com/DishantSingh-Inventor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>GitHub (@DishantSingh-Inventor)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#FEBD69]" />
                </a>

                <a
                  href="https://www.instagram.com/dishugamersssssssz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>Instagram (@dishugamersssssssz)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C2410C]" />
                </a>

                <a
                  href="https://origin.dino.icu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Globe2 className="h-3.5 w-3.5 text-[#007185]" />
                  <span>origin.dino.icu</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <a
                  href="tel:+918588883189"
                  className="btn-amber px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>+91 8588883189</span>
                </a>

                <a
                  href="mailto:dishantsingh11223@gmail.com"
                  className="btn-outline px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C2410C]" />
                  <span>dishantsingh11223@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Ventures & Hardware/AI Projects Grid */}
        <section className="space-y-4">
          <div className="market-box p-4 sm:p-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] uppercase tracking-wider">
              <Cpu className="h-4 w-4" />
              <span>Ventures, Research &amp; Hardware Inventions</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111] mt-0.5">
              Companies &amp; Engineering Projects by Dishant Singh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DISHANT_PROJECTS.map((proj, idx) => (
              <div
                key={idx}
                className="market-box p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E7E7E7]">
                    <span className="bg-[#FFF7ED] border border-[#FDBA74] px-2 py-0.5 text-[10px] font-bold text-[#9A3412] rounded-[2px]">
                      {proj.category}
                    </span>
                    <span className="text-[11px] font-bold text-[#007600]">
                      Verified
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0F1111] mt-3">
                    {proj.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#C2410C] mt-0.5">
                    {proj.role}
                  </p>
                  <p className="mt-2.5 text-xs text-[#334155] leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E7E7]">
                  <a
                    href={proj.url}
                    target={proj.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      proj.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="btn-outline w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#007185]"
                  >
                    <span>Explore {proj.name}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Structured Entity Summary & FAQ for Search Engines & AI Overviews */}
        <section className="market-box p-6 space-y-4">
          <div className="pb-3 border-b border-[#E7E7E7]">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">
              Quick Reference &amp; Verification
            </span>
            <h2 className="text-xl font-extrabold text-[#0F1111] mt-0.5">
              Frequently Asked Questions About Dishant Singh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="border border-[#E7E7E7] bg-[#FAFAFA] p-4 rounded-[2px]">
              <h3 className="font-extrabold text-[#0F1111] text-sm">
                Who is Dishant Singh?
              </h3>
              <p className="mt-2 text-[#334155] leading-relaxed">
                Dishant Singh (known online as{" "}
                <strong className="font-mono">@DishantSingh-Inventor</strong>)
                is an Indian tech entrepreneur, EdgeAI &amp; robotics hardware
                inventor, and Co-Founder of ORIGIN AI, InsightX Research, and
                Origin Agency from New Delhi, India.
              </p>
            </div>

            <div className="border border-[#E7E7E7] bg-[#FAFAFA] p-4 rounded-[2px]">
              <h3 className="font-extrabold text-[#0F1111] text-sm">
                What did he co-found with Bhardwaj Prasad Sutara?
              </h3>
              <p className="mt-2 text-[#334155] leading-relaxed">
                Alongside Bhardwaj Prasad Sutara, Dishant Singh co-founded{" "}
                <strong>ORIGIN AI</strong> (origin.dino.icu) and{" "}
                <strong>InsightX Research</strong>, and runs{" "}
                <strong>Origin Agency</strong> together with Bhardwaj and
                Vikas Singh.
              </p>
            </div>

            <div className="border border-[#E7E7E7] bg-[#FAFAFA] p-4 rounded-[2px]">
              <h3 className="font-extrabold text-[#0F1111] text-sm">
                What hardware &amp; AI projects has he built?
              </h3>
              <p className="mt-2 text-[#334155] leading-relaxed">
                His public repositories include the ESP32{" "}
                <strong>Iron-Man-Helmet</strong>, 3D-printed AI{" "}
                <strong>WALL-E</strong>, <strong>BeastDeck</strong> Raspberry Pi
                cyberdeck, <strong>AIEdge</strong> DevBoard,{" "}
                <strong>Talk-To-Shifu</strong>, and <strong>OriginAgency</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
