"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Building2,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
  Globe2,
  Search,
  BarChart3,
  Award,
  ShieldCheck,
} from "lucide-react";
import {
  VERIFIED_CREATORS,
  BRAND_CAMPAIGNS,
  AGENCY_SERVICES,
  TEAM_FOUNDERS,
  TEAM_MEMBERS,
  ORIGIN_ECOSYSTEM,
} from "@/data/creators";

const InstagramIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    "All",
    "Travel & Lifestyle",
    "Lifestyle & Wellness",
    "Entertainment & Podcast",
    "Skin Care & Beauty",
    "Finance & Web Tools",
  ];

  const sortedCreators = [...VERIFIED_CREATORS].sort(
    (a, b) => b.total_reach - a.total_reach
  );

  const filteredCreators = sortedCreators.filter((creator) => {
    const matchesCategory =
      selectedCategory === "All" || creator.category === selectedCategory;
    const matchesSearch =
      creator.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.instagram_handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalYouTube = VERIFIED_CREATORS.reduce(
    (acc, c) => acc + c.youtube_subs,
    0
  );
  const totalInstagram = VERIFIED_CREATORS.reduce(
    (acc, c) => acc + c.instagram_followers,
    0
  );
  const totalCombinedReach = totalYouTube + totalInstagram;
  const maxReach = Math.max(...VERIFIED_CREATORS.map((c) => c.total_reach));

  return (
    <div className="min-h-screen bg-[#EAEDED] text-[#0F1111]">
      {/* Primary Amazon-Style Dark Header */}
      <header className="bg-[#131921] text-white sticky top-0 z-50 border-b border-[#232F3E]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          {/* Brand Logo Box — Official Logo from origin.dino.icu */}
          <a href="#" className="flex items-center gap-2.5 border border-transparent hover:border-white/40 px-2 py-1 rounded-[2px]">
            <img
              src="/logo.png"
              alt="ORIGIN Logo"
              className="h-9 w-9 object-contain bg-white rounded-[2px] p-0.5"
            />
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-lg font-extrabold tracking-tight text-white">
                  ORIGIN
                </span>
                <span className="bg-[#C2410C] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white rounded-[2px]">
                  AGENCY
                </span>
              </div>
              <p className="text-[11px] text-gray-300 mt-0.5">
                Creator Marketplace
              </p>
            </div>
          </a>

          {/* Center Search Bar (Amazon-style sharp input) */}
          <div className="flex flex-1 max-w-2xl min-w-[240px]">
            <select
              aria-label="Filter Niche"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="hidden sm:block bg-[#E6E6E6] text-[#0F1111] text-xs font-medium px-2.5 py-2.5 border-r border-gray-300 rounded-l-[3px] focus:outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Search verified creators, @handles, niches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white px-3.5 py-2 text-sm text-[#0F1111] placeholder-gray-500 rounded-l-[3px] sm:rounded-l-none focus:outline-none"
            />
            <a
              href="#roster"
              className="flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] px-4 text-white rounded-r-[3px] transition"
              title="Search Roster"
            >
              <Search className="h-4 w-4" />
            </a>
          </div>

          {/* Right Header Quick Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+918588883189"
              className="hidden lg:flex flex-col border border-transparent hover:border-white/40 px-2 py-1 rounded-[2px]"
            >
              <span className="text-[11px] text-gray-300 leading-none">
                Call Partnerships
              </span>
              <span className="text-xs font-bold text-white mt-0.5">
                +91 8588883189
              </span>
            </a>

            <a
              href="#contact"
              className="btn-orange px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact Us</span>
            </a>
          </div>
        </div>

        {/* Secondary Sub-Nav Bar */}
        <div className="bg-[#232F3E] text-white text-xs">
          <div className="mx-auto flex max-w-[1400px] items-center gap-5 overflow-x-auto px-4 py-2 whitespace-nowrap">
            <a href="#roster" className="font-bold text-white hover:text-[#FEBD69] transition">
              All Creators ({VERIFIED_CREATORS.length})
            </a>
            <a href="#services" className="text-gray-200 hover:text-[#FEBD69] transition">
              Brand Deals &amp; Services
            </a>
            <a href="#analytics" className="text-gray-200 hover:text-[#FEBD69] transition">
              Reach &amp; Data Graph
            </a>
            <a href="#campaigns" className="text-gray-200 hover:text-[#FEBD69] transition">
              Brand Campaigns
            </a>
            <a href="#ecosystem" className="text-gray-200 hover:text-[#FEBD69] transition">
              Other Projects
            </a>
            <a href="#contact" className="text-gray-200 hover:text-[#FEBD69] transition">
              Team
            </a>
            <Link
              href="/dishant-singh"
              className="text-[#FEBD69] font-bold hover:underline transition"
            >
              Dishant Singh (Founder)
            </Link>
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#FEBD69] hover:underline"
            >
              <span>ORIGIN AI (origin.dino.icu)</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a href="#contact" className="text-gray-200 hover:text-[#FEBD69] transition ml-auto">
              Contact Desk: Dishant Singh
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Container with Separate Distinct Boxes */}
      <main className="mx-auto max-w-[1400px] px-4 py-5 space-y-5">
        {/* BOX 1: Hero & Primary Action Links Box */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Main Left Box */}
          <div className="lg:col-span-8 market-box p-6">
            <div className="inline-flex items-center gap-1.5 bg-[#FFF7ED] border border-[#FDBA74] px-2.5 py-1 text-xs font-bold text-[#9A3412] rounded-[2px] mb-3">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#C2410C]" />
              <span>VERIFIED CREATOR DIRECTORY &bull; 2,000+ TO 2,000,000+ (2 MILLION) REACH</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F1111] tracking-tight leading-tight">
              Origin Agency — Verified YouTube &amp; Instagram Creator Marketplace
            </h1>

            <p className="mt-2.5 text-sm sm:text-base text-[#334155] max-w-3xl">
              Direct access to creators who have explicitly opted in for paid brand
              sponsorships. Sorted by highest combined reach, with direct channel
              links and instant booking buttons on top.
            </p>

            {/* Primary Links & Buttons ON TOP */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#roster"
                className="btn-orange px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                <span>Browse Creator Links</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="tel:+918588883189"
                className="btn-dark px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <Phone className="h-4 w-4 text-[#FEBD69]" />
                <span>Call +91 8588883189</span>
              </a>

              <a
                href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Sponsorship%20Brief"
                className="btn-amber px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <Mail className="h-4 w-4" />
                <span>Send Brand Brief</span>
              </a>

              <a
                href="https://origin.dino.icu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
              >
                <Globe2 className="h-4 w-4 text-[#007185]" />
                <span>origin.dino.icu</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#007185]" />
              </a>
            </div>
          </div>

          {/* Right Quick Summary Box */}
          <div className="lg:col-span-4 market-box p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#E7E7E7] pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F1111]">
                  Marketplace Snapshot
                </span>
                <span className="text-xs font-bold text-[#007600]">
                  ● Active Roster
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="border border-[#E7E7E7] bg-[#F8FAFC] p-3 rounded-[2px]">
                  <p className="text-[11px] font-semibold text-[#565959]">
                    Combined Reach
                  </p>
                  <p className="text-xl font-extrabold text-[#C2410C]">
                    {(totalCombinedReach / 1000).toFixed(1)}K+
                  </p>
                </div>
                <div className="border border-[#E7E7E7] bg-[#F8FAFC] p-3 rounded-[2px]">
                  <p className="text-[11px] font-semibold text-[#565959]">
                    Opted-In Talent
                  </p>
                  <p className="text-xl font-extrabold text-[#0F1111]">
                    {VERIFIED_CREATORS.length} Creators
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E7E7E7] flex items-center justify-between text-xs">
              <span className="text-[#565959]">
                Strict Floor: <strong className="text-[#0F1111]">&gt;2,000 Subs</strong>
              </span>
              <a
                href="#analytics"
                className="font-bold text-[#007185] hover:text-[#C2410C] hover:underline"
              >
                View Reach Graph ↓
              </a>
            </div>
          </div>
        </section>

        {/* BOX 2: Creator Roster Section — Each Creator in Their Own Separate Box */}
        <section id="roster" className="space-y-4">
          <div className="market-box p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111]">
                Verified Creators (Sorted by Highest Total Reach)
              </h2>
              <p className="text-xs sm:text-sm text-[#565959] mt-0.5">
                Each creator&apos;s strongest platform is highlighted in{" "}
                <strong className="text-[#C2410C]">Dark Orange</strong>. Action links
                and booking buttons are placed at the top of every box.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-[2px] border transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#232F3E] text-white border-[#131921]"
                      : "bg-[#F0F2F2] text-[#0F1111] border-[#D5D9D9] hover:bg-[#E3E6E6]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product-Style Creator Grid — Distinct White Boxes on #EAEDED */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCreators.map((creator, index) => {
              const isTopCreator =
                index === 0 && selectedCategory === "All" && !searchQuery;
              const isIgTop = creator.top_platform === "Instagram";

              return (
                <div
                  key={creator.id}
                  className={`flex flex-col justify-between p-4 ${
                    isTopCreator ? "market-box-featured" : "market-box"
                  }`}
                >
                  <div>
                    {/* Top Ribbon & Category */}
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E7E7E7]">
                      <span className="bg-[#F0F2F2] border border-[#D5D9D9] px-2 py-0.5 text-[11px] font-bold text-[#0F1111] rounded-[2px]">
                        {creator.category}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded-[2px] ${
                          isTopCreator
                            ? "bg-[#C2410C] text-white"
                            : "bg-[#FFF7ED] border border-[#FDBA74] text-[#9A3412]"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {creator.badge}
                      </span>
                    </div>

                    {/* Title + Total Reach */}
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-extrabold text-[#0F1111] leading-snug">
                          {creator.title}
                        </h3>
                        <p className="text-xs font-mono text-[#007185] font-semibold mt-0.5">
                          {isIgTop ? creator.instagram_handle : creator.handle}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-black text-[#C2410C]">
                          {creator.total_reach_label}
                        </span>
                        <p className="text-[10px] font-bold uppercase text-[#565959]">
                          Total Reach
                        </p>
                      </div>
                    </div>

                    <p className="text-[11px] font-bold text-[#007600] mt-1.5 flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Verified Opted-In &bull; Ready for Paid Deals</span>
                    </p>

                    {/* HIGH-VISIBILITY BUTTONS & LINKS RIGHT AT THE TOP OF THE BOX */}
                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <a
                        href={creator.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-bold transition ${
                          isIgTop ? "btn-orange" : "btn-outline"
                        }`}
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        <span>IG ({creator.instagram_label})</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>

                      <a
                        href={creator.channel_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-bold transition ${
                          !isIgTop ? "btn-orange" : "btn-outline"
                        }`}
                      >
                        <YoutubeIcon className="h-3.5 w-3.5" />
                        <span>YT ({creator.youtube_label})</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    {/* Description & Collab Tags BELOW Links */}
                    <p className="mt-3.5 pt-3 border-t border-[#E7E7E7] text-xs text-[#334155] leading-relaxed">
                      {creator.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {creator.collabPitches.map((pitch, idx) => (
                        <span
                          key={idx}
                          className="bg-[#F8FAFC] border border-[#D5D9D9] px-2 py-0.5 text-[11px] font-medium text-[#0F1111] rounded-[2px]"
                        >
                          {pitch}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-2.5 border-t border-[#E7E7E7] flex items-center justify-between text-[11px] text-[#565959]">
                    <span>
                      Top Platform:{" "}
                      <strong className="text-[#C2410C]">
                        {creator.top_platform}
                      </strong>
                    </span>
                    <span>
                      Avg Views:{" "}
                      <strong className="text-[#0F1111]">{creator.avgViews}</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* BOX 3: Data & Reach Graph Box (Placed BELOW the Links & Creator Boxes) */}
        <section id="analytics" className="market-box p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7E7E7]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] uppercase tracking-wider">
                <BarChart3 className="h-4 w-4" />
                <span>Audience Data &amp; Reach Comparison</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111] mt-0.5">
                Creator Reach Graph (Instagram vs. YouTube)
              </h2>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-[#0F1111]">
                <span className="h-3 w-3 bg-[#C2410C] inline-block rounded-[1px]" />
                Instagram Followers
              </span>
              <span className="flex items-center gap-1.5 text-[#0F1111]">
                <span className="h-3 w-3 bg-[#232F3E] inline-block rounded-[1px]" />
                YouTube Subscribers
              </span>
            </div>
          </div>

          {/* KPI Strip inside Analytics Box */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-5">
            <div className="border border-[#D5D9D9] bg-[#FFF7ED] p-4 rounded-[2px]">
              <p className="text-[11px] font-bold uppercase text-[#9A3412]">
                Combined Reach
              </p>
              <p className="text-2xl font-black text-[#C2410C] mt-1">
                {(totalCombinedReach / 1000).toFixed(1)}K+
              </p>
            </div>
            <div className="border border-[#D5D9D9] bg-[#F8FAFC] p-4 rounded-[2px]">
              <p className="text-[11px] font-bold uppercase text-[#565959]">
                Instagram Total
              </p>
              <p className="text-2xl font-black text-[#0F1111] mt-1">
                {(totalInstagram / 1000).toFixed(1)}K+
              </p>
            </div>
            <div className="border border-[#D5D9D9] bg-[#F8FAFC] p-4 rounded-[2px]">
              <p className="text-[11px] font-bold uppercase text-[#565959]">
                YouTube Total
              </p>
              <p className="text-2xl font-black text-[#0F1111] mt-1">
                {(totalYouTube / 1000).toFixed(1)}K+
              </p>
            </div>
            <div className="border border-[#D5D9D9] bg-[#F0FDF4] p-4 rounded-[2px]">
              <p className="text-[11px] font-bold uppercase text-[#007600]">
                Minimum Floor
              </p>
              <p className="text-2xl font-black text-[#007600] mt-1">
                &gt;2,000
              </p>
            </div>
          </div>

          {/* Horizontal Bar Graph */}
          <div className="space-y-4 pt-2">
            {sortedCreators.map((creator) => {
              const igPct = (creator.instagram_followers / maxReach) * 100;
              const ytPct = (creator.youtube_subs / maxReach) * 100;

              return (
                <div
                  key={creator.id}
                  className="border border-[#E7E7E7] bg-[#FAFAFA] p-3.5 rounded-[2px]"
                >
                  <div className="flex flex-wrap items-center justify-between text-xs mb-2 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-[#0F1111]">
                        {creator.title}
                      </span>
                      <span className="bg-[#FFF7ED] border border-[#FDBA74] px-1.5 py-0.5 text-[10px] font-bold text-[#C2410C] rounded-[2px]">
                        Top: {creator.top_platform}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-[#334155]">
                      IG:{" "}
                      <strong className="text-[#C2410C]">
                        {creator.instagram_label}
                      </strong>{" "}
                      | YT:{" "}
                      <strong className="text-[#232F3E]">
                        {creator.youtube_label}
                      </strong>{" "}
                      | Total:{" "}
                      <strong className="text-[#0F1111]">
                        {creator.total_reach_label}
                      </strong>
                    </div>
                  </div>

                  <div className="h-5 w-full bg-[#E5E7EB] border border-[#D5D9D9] flex overflow-hidden rounded-[2px]">
                    {igPct > 0 && (
                      <div
                        style={{ width: `${Math.max(igPct, 1)}%` }}
                        className="h-full bg-[#C2410C]"
                        title={`Instagram: ${creator.instagram_label}`}
                      />
                    )}
                    {ytPct > 0 && (
                      <div
                        style={{ width: `${Math.max(ytPct, 1)}%` }}
                        className="h-full bg-[#232F3E]"
                        title={`YouTube: ${creator.youtube_label}`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* BOX 4: Brand Deals & Services We Provide */}
        <section id="services" className="space-y-4">
          <div className="market-box p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">
                What We Do &amp; Services Provided
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111] mt-0.5">
                Brand Deals (Main Focus) &amp; Digital Production Services
              </h2>
            </div>
            <a
              href="#contact"
              className="btn-orange px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>Contact for Deals or Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AGENCY_SERVICES.map((svc, idx) => (
              <div
                key={idx}
                className={`p-5 flex flex-col justify-between ${
                  svc.isPrimary ? "market-box-featured" : "market-box"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E7E7E7]">
                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold rounded-[2px] ${
                        svc.isPrimary
                          ? "bg-[#C2410C] text-white"
                          : "bg-[#F0F2F2] border border-[#D5D9D9] text-[#0F1111]"
                      }`}
                    >
                      {svc.tag}
                    </span>
                    {svc.isPrimary && (
                      <span className="text-[11px] font-extrabold text-[#007600]">
                        ★ Core Specialty
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0F1111] mt-3">
                    {svc.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#334155] leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E7E7]">
                  <a
                    href={`mailto:dishantsingh11223@gmail.com?subject=${encodeURIComponent(
                      `Inquiry: ${svc.name} - Origin Agency`
                    )}`}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold ${
                      svc.isPrimary ? "btn-orange" : "btn-outline"
                    }`}
                  >
                    <span>Contact for {svc.name}</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOX 5: Brand Campaigns & Deliverables */}
        <section id="campaigns" className="market-box p-5 sm:p-6">
          <div className="pb-4 border-b border-[#E7E7E7] mb-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007185] uppercase tracking-wider">
              <Building2 className="h-4 w-4" />
              <span>Brand Partnerships Desk</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111] mt-0.5">
              Active Campaign Categories &amp; Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BRAND_CAMPAIGNS.map((brand, idx) => (
              <div
                key={idx}
                className="border border-[#D5D9D9] bg-[#FAFAFA] p-5 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E7E7E7]">
                    <span className="bg-white border border-[#D5D9D9] px-2 py-0.5 text-[11px] font-bold text-[#0F1111] rounded-[2px]">
                      {brand.category}
                    </span>
                    <span className="text-[11px] font-bold text-[#007600]">
                      {brand.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0F1111] mt-3">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-[#565959]">{brand.type}</p>

                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#E7E7E7] gap-2">
                      <span className="text-[#565959]">Deliverables:</span>
                      <span className="font-semibold text-[#0F1111] text-right">
                        {brand.deliverables}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E7E7E7] gap-2">
                      <span className="text-[#565959]">Niches:</span>
                      <span className="font-semibold text-[#C2410C] text-right">
                        {brand.matchNiche}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 gap-2">
                      <span className="text-[#565959]">Budget:</span>
                      <span className="font-extrabold text-[#0F1111] text-right">
                        {brand.budgetPerCreator}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Sponsorship%20Inquiry"
                  className="btn-orange mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold"
                >
                  <span>Submit Brand Brief</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* BOX 5: Other Projects (ORIGIN AI Ecosystem - origin.dino.icu) */}
        <section id="ecosystem" className="market-box p-5 sm:p-6">
          <div className="pb-4 border-b border-[#E7E7E7] mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] uppercase tracking-wider">
                <Globe2 className="h-4 w-4" />
                <span>ORIGIN AI Ecosystem</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111] mt-0.5">
                Our Other Projects — Connected with origin.dino.icu
              </h2>
            </div>

            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>Visit origin.dino.icu</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#FEBD69]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ORIGIN_ECOSYSTEM.map((item, idx) => (
              <div
                key={idx}
                className="border border-[#D5D9D9] bg-white p-5 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0F1111] mt-1">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#565959] mt-0.5">
                    {item.tagline}
                  </p>
                  <p className="text-xs text-[#334155] mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E7E7]">
                  {item.url.startsWith("http") ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#007185]"
                    >
                      <span>Open {item.name}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="block text-center bg-[#FFF7ED] border border-[#FDBA74] py-2 text-xs font-bold text-[#9A3412] rounded-[2px]">
                      Currently Viewing
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOX 6: Team & Direct Contact for Brand Deals, Collaborations & Services */}
        <section id="contact" className="space-y-4">
          <div className="market-box p-4 sm:p-5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">
              Leadership, Team &amp; Direct Contact Desk
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1111] mt-0.5">
              Our Team — Contact for Brand Deals, Collaborations &amp; Services
            </h2>
            <p className="text-xs sm:text-sm text-[#565959] mt-1">
              Reach out for creator sponsorships, brand deals (our main focus), website making, SaaS products, website SEO, video editing, or video shooting.
            </p>
          </div>

          {/* Main Founders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEAM_FOUNDERS.map((founder, idx) => (
              <div key={idx} className="market-box-featured p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E7E7E7]">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-wider ${
                        founder.accent === "orange"
                          ? "text-[#C2410C]"
                          : "text-[#007185]"
                      }`}
                    >
                      {founder.role}
                    </span>
                    <span className="bg-[#C2410C] text-white px-2 py-0.5 text-[10px] font-bold uppercase rounded-[2px] shrink-0">
                      {founder.badge}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-3.5">
                    {founder.image && (
                      <img
                        src={founder.image}
                        alt={`${founder.name} — ${founder.role}`}
                        className="h-16 w-16 object-cover border border-[#C2410C] rounded-[2px] shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0F1111]">
                        {founder.name}
                      </h3>
                      {founder.name === "Dishant Singh" && (
                        <p className="text-[11px] font-mono text-[#007185] font-semibold">
                          @DishantSingh-Inventor
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-[#334155] leading-relaxed">
                    {founder.bio}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E7E7] flex flex-wrap gap-2">
                  {founder.phone && (
                    <a
                      href={`tel:${founder.phone.replace(/\s+/g, "")}`}
                      className="btn-orange px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{founder.phone}</span>
                    </a>
                  )}
                  {founder.linkUrl && (
                    founder.linkUrl.startsWith("/") ? (
                      <Link
                        href={founder.linkUrl}
                        className="btn-dark px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>{founder.linkLabel}</span>
                        <ArrowRight className="h-3 w-3 text-[#FEBD69]" />
                      </Link>
                    ) : (
                      <a
                        href={founder.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-dark px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Globe2 className="h-3.5 w-3.5 text-[#FEBD69]" />
                        <span>{founder.linkLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )
                  )}
                  {founder.linkedinUrl && (
                    <a
                      href={founder.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline px-3 py-2 text-xs font-bold inline-flex items-center gap-1 text-[#007185]"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {founder.githubUrl && (
                    <a
                      href={founder.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline px-3 py-2 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {founder.instagramUrl && (
                    <a
                      href={founder.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline px-3 py-2 text-xs font-bold inline-flex items-center gap-1 text-[#C2410C]"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={`mailto:${founder.email}`}
                    className="btn-outline px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Mail
                      className={`h-3.5 w-3.5 ${
                        founder.accent === "orange"
                          ? "text-[#C2410C]"
                          : "text-[#007185]"
                      }`}
                    />
                    <span>{founder.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Core Team Members */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <div key={idx} className="market-box p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E7E7E7]">
                    <span className="bg-[#F0F2F2] border border-[#D5D9D9] px-2 py-0.5 text-[11px] font-bold text-[#0F1111] rounded-[2px]">
                      {member.role}
                    </span>
                    <span className="text-[11px] font-bold text-[#007600]">
                      Core Team
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0F1111] mt-3">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#C2410C] mt-0.5">
                    {member.specialty}
                  </p>
                  <p className="mt-2.5 text-xs text-[#334155] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Amazon-Style Dark Footer */}
      <footer className="mt-8 bg-[#131921] text-gray-300 text-xs">
        <a
          href="#"
          className="block bg-[#37475A] hover:bg-[#485769] text-center py-3 font-bold text-white transition"
        >
          Back to top
        </a>
        <div className="mx-auto max-w-[1400px] px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="ORIGIN Logo"
              className="h-6 w-6 object-contain bg-white rounded-[2px] p-0.5"
            />
            <span className="font-extrabold text-white">ORIGIN AGENCY</span>
            <span>&bull;</span>
            <span>Part of ORIGIN AI</span>
          </div>

          <div className="flex items-center gap-5 font-semibold">
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FEBD69] transition"
            >
              origin.dino.icu
            </a>
            <a
              href="https://www.instagram.com/origin.agi/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FEBD69] transition"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/origin-ind/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FEBD69] transition"
            >
              LinkedIn
            </a>
            <a
              href="https://www.youtube.com/@origin-agi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FEBD69] transition"
            >
              YouTube
            </a>
          </div>

          <p className="text-gray-400">&copy; 2026 Origin Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
