"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Users,
  Building2,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
  Globe2,
  Filter,
  Search,
  BarChart3,
  Award,
} from "lucide-react";

const InstagramIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);
import {
  VERIFIED_CREATORS,
  BRAND_CAMPAIGNS,
  ORIGIN_ECOSYSTEM,
} from "@/data/creators";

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

  // Already sorted by total_reach descending so highest reach is always on top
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
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Ecosystem Bar */}
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-600">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orange-600" />
            <span className="font-semibold text-slate-900">ORIGIN Ecosystem:</span>
            <span>Part of</span>
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2"
            >
              origin.dino.icu (ORIGIN AI)
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="flex items-center gap-4 font-medium text-slate-700">
            <a href="tel:+918588883189" className="hover:text-orange-600 transition">
              Direct Desk: +91 8588883189
            </a>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">New Delhi, India</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  ORIGIN
                </span>
                <span className="rounded bg-orange-50 border border-orange-200 px-1.5 py-0.5 text-[10px] font-bold text-orange-700">
                  AGENCY
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Creator Partnerships &amp; Talent Management
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 md:flex text-sm font-medium text-slate-600">
            <a href="#roster" className="hover:text-orange-600 transition">
              Creator Roster ({VERIFIED_CREATORS.length})
            </a>
            <a href="#analytics" className="hover:text-orange-600 transition">
              Reach &amp; Graph
            </a>
            <a href="#campaigns" className="hover:text-orange-600 transition">
              Campaigns
            </a>
            <a href="#ecosystem" className="hover:text-orange-600 transition">
              Other Projects
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
            >
              <span>ORIGIN AI</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
            <a
              href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Partnership%20Inquiry%20-%20Origin%20Agency"
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-orange-700 transition"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Book Talent</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section — Links & Action Buttons Right On Top */}
        <section className="pt-12 pb-12 md:pt-16 md:pb-14 border-b border-slate-200">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 mb-5">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange-600" />
              <span>Verified Creator Network &bull; 2,000+ to 312,000+ Followers</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Connecting Brands with{" "}
              <span className="text-orange-600">Pre-Vetted Creators</span>{" "}
              Across YouTube &amp; Instagram.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Origin Agency represents active, high-engagement creators who have
              explicitly opted in for paid brand collaborations. Direct links,
              instant booking, and transparent reach metrics.
            </p>

            {/* Primary Action Buttons & Links ON TOP */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#roster"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 text-sm font-semibold shadow-sm transition"
              >
                <Users className="h-4 w-4" />
                <span>View Creator Links</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="tel:+918588883189"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 text-sm font-semibold shadow-sm transition"
              >
                <Phone className="h-4 w-4 text-orange-400" />
                <span>Call +91 8588883189</span>
              </a>

              <a
                href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Campaign%20Inquiry%20-%20Origin%20Agency"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-5 py-3 text-sm font-semibold transition"
              >
                <Mail className="h-4 w-4 text-orange-600" />
                <span>Email Partnerships</span>
              </a>

              <a
                href="#analytics"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-800 px-5 py-3 text-sm font-semibold transition"
              >
                <BarChart3 className="h-4 w-4 text-orange-600" />
                <span>Jump to Reach Graph</span>
              </a>
            </div>
          </div>
        </section>

        {/* Creator Roster Section — Links & Buttons Prominently at the Top of Every Card */}
        <section id="roster" className="py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Verified Creator Roster (Sorted by Highest Reach)
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                Creators with the largest combined YouTube + Instagram audience appear first.
                Each creator&apos;s strongest platform is highlighted in orange.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search creator, @handle, niche..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 pr-1">
              <Filter className="h-3.5 w-3.5" /> Niche:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-orange-600 text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Creator Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCreators.map((creator, index) => {
              const isTopCreator = index === 0 && selectedCategory === "All" && !searchQuery;
              const isIgTop = creator.top_platform === "Instagram";

              return (
                <div
                  key={creator.id}
                  className={`rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between ${
                    isTopCreator ? "featured-card" : "clean-card"
                  }`}
                >
                  <div>
                    {/* Top Row: Rank/Badge + Category */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        {creator.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          isTopCreator
                            ? "bg-orange-600 text-white"
                            : "bg-orange-50 border border-orange-200 text-orange-700"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {creator.badge}
                      </span>
                    </div>

                    {/* Creator Title & Combined Reach */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900">
                          {creator.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">
                          {creator.top_platform === "Instagram"
                            ? creator.instagram_handle
                            : creator.handle}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-extrabold text-orange-600">
                          {creator.total_reach_label}
                        </span>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Total Reach
                        </p>
                      </div>
                    </div>

                    {/* HIGH-VISIBILITY ACTION BUTTONS & LINKS RIGHT AT THE TOP OF THE CARD */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <a
                        href={creator.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition shadow-xs ${
                          isIgTop
                            ? "bg-orange-600 hover:bg-orange-700 text-white"
                            : "border border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
                        }`}
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        <span>Instagram ({creator.instagram_label})</span>
                        <ExternalLink className="h-3 w-3 opacity-80" />
                      </a>

                      <a
                        href={creator.channel_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition shadow-xs ${
                          !isIgTop
                            ? "bg-orange-600 hover:bg-orange-700 text-white"
                            : "border border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
                        }`}
                      >
                        <YoutubeIcon className="h-3.5 w-3.5" />
                        <span>YouTube ({creator.youtube_label})</span>
                        <ExternalLink className="h-3 w-3 opacity-80" />
                      </a>
                    </div>

                    <a
                      href={`mailto:dishantsingh11223@gmail.com?subject=Book%20${encodeURIComponent(
                        creator.title
                      )}%20for%20Brand%20Campaign`}
                      className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-xs font-bold transition"
                    >
                      <span>Book {creator.title} for Campaign</span>
                      <ArrowRight className="h-3.5 w-3.5 text-orange-400" />
                    </a>

                    {/* Creator Bio & Details Below Buttons */}
                    <p className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                      {creator.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {creator.collabPitches.map((pitch, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-slate-50 border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700"
                        >
                          {pitch}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mini Data Footer inside Card */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      Strongest:{" "}
                      <strong className="text-orange-600">
                        {creator.top_platform}
                      </strong>
                    </span>
                    <span>
                      Est. Views:{" "}
                      <strong className="text-slate-800">{creator.avgViews}</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* DATA & REACH GRAPH SECTION — Placed BELOW the Links & Roster */}
        <section
          id="analytics"
          className="py-12 border-t border-slate-200 bg-slate-50/70 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 mb-3">
                <BarChart3 className="h-3.5 w-3.5 text-orange-600" />
                <span>Verified Audience Data &amp; Reach Graph</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Roster Reach &amp; Platform Breakdown
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Visual comparison of combined YouTube subscribers and Instagram followers across all active creators.
              </p>
            </div>

            {/* Summary KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Total Combined Reach
                </p>
                <p className="text-3xl font-extrabold text-orange-600 mt-1">
                  {(totalCombinedReach / 1000).toFixed(1)}K+
                </p>
                <p className="text-xs text-slate-500 mt-1">Across YT &amp; Instagram</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Instagram Followers
                </p>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">
                  {(totalInstagram / 1000).toFixed(1)}K+
                </p>
                <p className="text-xs text-slate-500 mt-1">Led by @geetsingh00 (312K)</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  YouTube Subscribers
                </p>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">
                  {(totalYouTube / 1000).toFixed(1)}K+
                </p>
                <p className="text-xs text-slate-500 mt-1">Led by Gayatridas (185K)</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Strict Quality Floor
                </p>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">
                  &gt;2,000
                </p>
                <p className="text-xs text-slate-500 mt-1">100% Opted-In Creators</p>
              </div>
            </div>

            {/* Horizontal Stacked Reach Graph */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h3 className="text-base font-bold text-slate-900">
                  Creator Reach Comparison Graph (Instagram vs. YouTube)
                </h3>
                <div className="flex items-center gap-5 text-xs font-semibold">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-3 w-3 rounded-sm bg-orange-600 inline-block" />
                    Instagram Followers
                  </span>
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-3 w-3 rounded-sm bg-slate-900 inline-block" />
                    YouTube Subscribers
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {sortedCreators.map((creator) => {
                  const igPct = (creator.instagram_followers / maxReach) * 100;
                  const ytPct = (creator.youtube_subs / maxReach) * 100;

                  return (
                    <div key={creator.id}>
                      <div className="flex flex-wrap items-center justify-between text-xs mb-1.5 gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {creator.title}
                          </span>
                          <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[10px] font-semibold text-orange-700">
                            Top: {creator.top_platform}
                          </span>
                        </div>
                        <div className="font-mono text-slate-600">
                          IG: <strong className="text-orange-600">{creator.instagram_label}</strong>{" "}
                          &bull; YT:{" "}
                          <strong className="text-slate-900">{creator.youtube_label}</strong>{" "}
                          &bull; Total:{" "}
                          <strong className="text-slate-900">{creator.total_reach_label}</strong>
                        </div>
                      </div>

                      <div className="h-5 w-full rounded-lg bg-slate-100 overflow-hidden flex">
                        {igPct > 0 && (
                          <div
                            style={{ width: `${Math.max(igPct, 1)}%` }}
                            className="h-full bg-orange-600 transition-all duration-500"
                            title={`Instagram: ${creator.instagram_followers.toLocaleString()}`}
                          />
                        )}
                        {ytPct > 0 && (
                          <div
                            style={{ width: `${Math.max(ytPct, 1)}%` }}
                            className="h-full bg-slate-900 transition-all duration-500"
                            title={`YouTube: ${creator.youtube_subs.toLocaleString()}`}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Brand Campaigns Section */}
        <section id="campaigns" className="py-14 border-t border-slate-200">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 mb-3">
              <Building2 className="h-3.5 w-3.5 text-orange-600" />
              <span>Brand Partnerships Desk</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Campaign Categories &amp; Deliverables
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Structured sponsorships, product seeding, and performance integrations tailored to each brand&apos;s target audience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAND_CAMPAIGNS.map((brand, idx) => (
              <div
                key={idx}
                className="clean-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      {brand.category}
                    </span>
                    <span className="text-[11px] font-bold text-orange-600">
                      {brand.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mt-4">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{brand.type}</p>

                  <div className="mt-5 space-y-2.5 text-xs text-slate-600">
                    <div className="flex justify-between py-1.5 border-b border-slate-100 gap-2">
                      <span className="text-slate-400">Deliverables:</span>
                      <span className="font-semibold text-slate-800 text-right">
                        {brand.deliverables}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-slate-100 gap-2">
                      <span className="text-slate-400">Matching Niches:</span>
                      <span className="font-semibold text-orange-600 text-right">
                        {brand.matchNiche}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 gap-2">
                      <span className="text-slate-400">Indicative Budget:</span>
                      <span className="font-bold text-slate-900 text-right">
                        {brand.budgetPerCreator}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Sponsorship%20Inquiry"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 py-2.5 text-xs font-bold text-white transition"
                  >
                    <span>Submit Brand Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ORIGIN AI Ecosystem (Connected Projects) */}
        <section id="ecosystem" className="py-14 border-t border-slate-200">
          <div className="rounded-3xl border border-orange-200 bg-orange-50/50 p-8 sm:p-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-bold text-orange-700 mb-4">
                <Globe2 className="h-3.5 w-3.5 text-orange-600" />
                <span>ORIGIN AI Ecosystem &bull; origin.dino.icu</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Our Other Projects Under ORIGIN
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Origin Agency operates alongside <strong>ORIGIN AI</strong> (
                <a
                  href="https://origin.dino.icu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 font-semibold hover:underline"
                >
                  origin.dino.icu
                </a>
                ), founded by Bhardwaj Prasad Sutara &amp; Dishant Singh—combining
                agentic AI automation with real-world creator distribution.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ORIGIN_ECOSYSTEM.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                      {item.badge}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-1">
                      {item.tagline}
                    </p>
                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    {item.url.startsWith("http") ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 px-3.5 py-2 text-xs font-bold text-white transition"
                      >
                        <span>Visit {item.name}</span>
                        <ExternalLink className="h-3 w-3 text-orange-400" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700">
                        Currently Viewing
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Direct Contact */}
        <section id="directors" className="py-14 border-t border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Direct Contact
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Partner With Origin Agency.
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Reach out directly for creator rate cards, custom brand campaign
                rosters, or sponsorship inquiries.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href="tel:+918588883189"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 hover:border-orange-300 transition"
                >
                  <div className="rounded-lg bg-orange-600 p-2 text-white">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Call / WhatsApp (Dishant Singh)
                    </p>
                    <p className="font-bold text-slate-900 text-base">
                      +91 8588883189
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:dishantsingh11223@gmail.com"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 hover:border-orange-300 transition"
                >
                  <div className="rounded-lg bg-slate-900 p-2 text-white">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Partnerships Email
                    </p>
                    <p className="font-bold text-slate-900">
                      dishantsingh11223@gmail.com
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="clean-card rounded-2xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                  Creator Outreach &amp; Brand Calls
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2">
                  Dishant Singh
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  Founder &amp; Creator Partnerships
                </p>
                <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                  Handles all brand calls, creator onboarding, campaign
                  negotiations, and deliverables coordination.
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs">
                  <p className="font-mono font-semibold text-slate-900">
                    +91 8588883189
                  </p>
                  <p className="text-slate-500 mt-0.5">
                    dishantsingh11223@gmail.com
                  </p>
                </div>
              </div>

              <div className="clean-card rounded-2xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                  Technology &amp; ORIGIN AI
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2">
                  Bhardwaj Prasad Sutara
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  Founder &amp; CEO, ORIGIN AI
                </p>
                <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                  Leads the ORIGIN AI ecosystem, multi-agent automation systems,
                  and creator matching infrastructure.
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs">
                  <a
                    href="https://origin.dino.icu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-semibold text-orange-600 hover:underline"
                  >
                    origin.dino.icu
                  </a>
                  <p className="text-slate-500 mt-0.5">
                    bhardwaj.14.mit@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10 text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-6 w-6 rounded-md bg-orange-600 flex items-center justify-center text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <span className="font-bold text-slate-900">ORIGIN AGENCY</span>
            <span>&bull;</span>
            <span>Part of ORIGIN AI</span>
          </div>

          <div className="flex items-center gap-5 font-medium text-slate-600">
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition"
            >
              origin.dino.icu
            </a>
            <a
              href="https://www.instagram.com/origin.agi/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/origin-ind/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition"
            >
              LinkedIn
            </a>
            <a
              href="https://www.youtube.com/@origin-agi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition"
            >
              YouTube
            </a>
          </div>

          <p className="text-slate-400">&copy; 2026 Origin Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
