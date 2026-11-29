"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  Users,
  Building2,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
  Flame,
  Globe2,
  Filter,
  BarChart3,
  Layers,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  VERIFIED_CREATORS,
  BRAND_CAMPAIGNS,
  ORIGIN_ECOSYSTEM,
  Creator,
} from "@/data/creators";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);

  const categories = [
    "All",
    "Lifestyle & Wellness",
    "Entertainment & Podcast",
    "Travel & Lifestyle",
    "Skin Care & Beauty",
    "Finance & Web Tools",
  ];

  const filteredCreators = VERIFIED_CREATORS.filter((creator) => {
    const matchesCategory =
      selectedCategory === "All" || creator.category === selectedCategory;
    const matchesSearch =
      creator.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalReach = VERIFIED_CREATORS.reduce(
    (acc, curr) => acc + curr.subscribers,
    0
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background radial blurs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-indigo-600/15 blur-[140px] animate-pulse-glow" />
        <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[150px] animate-pulse-glow" />
        <div className="absolute -bottom-20 left-1/3 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Top Banner: Ecosystem Connection */}
      <div className="border-b border-white/5 bg-[#0D1017]/80 backdrop-blur-md px-4 py-2.5 text-xs text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-zinc-300">ORIGIN Ecosystem:</span>
            <span>Agency division connected with</span>
            <a
              href="https://origin.dino.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
            >
              origin.dino.icu (ORIGIN AI)
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>Direct Desk: +91 8588883189</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Delhi NCR, India</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#08090C]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20">
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#08090C]">
                <Sparkles className="h-5 w-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-white">ORIGIN</span>
                <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-300">
                  AGENCY
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 tracking-wide">
                Creator Partnerships & Sponsorship Management
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex text-sm text-zinc-300">
            <a href="#roster" className="transition hover:text-white">
              Creator Roster ({VERIFIED_CREATORS.length})
            </a>
            <a href="#campaigns" className="transition hover:text-white">
              Active Campaigns
            </a>
            <a href="#ecosystem" className="transition hover:text-white">
              ORIGIN AI Ecosystem
            </a>
            <a href="#directors" className="transition hover:text-white">
              Leadership
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Partnership%20Inquiry%20-%20Origin%20Agency"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 active:scale-95 shadow-md shadow-white/5"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact Desk</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1.5 text-xs font-medium text-indigo-300 mb-8 backdrop-blur-md">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>High-Intent Roster Verified (&gt;2,000+ Subs / Followers Only)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                Where Tier-1 Brands Meet <br className="hidden sm:inline" />
                <span className="text-gradient-accent">Pre-Vetted Creators.</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl leading-relaxed">
                Origin Agency curates authentic, high-converting creator partnerships across Lifestyle,
                Wellness, FinTech, Entertainment, and Beauty. No inflated bot followings—only verified creators ready to post.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#roster"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3.5 text-sm font-semibold transition shadow-lg shadow-indigo-600/30 active:scale-95"
                >
                  <Users className="h-4 w-4" />
                  <span>Explore Creator Roster</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="tel:+918588883189"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white px-6 py-3.5 text-sm font-semibold transition active:scale-95"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>Call +91 8588883189</span>
                </a>
              </div>

              {/* High-Level Stats */}
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-8">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">
                    {(totalReach / 1000).toFixed(1)}K+
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">Combined Audience</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">100%</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Agreement Confirmed</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-indigo-400">&gt;2K</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Strict Subscriber Floor</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-purple-400">10</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Specialized Niches</p>
                </div>
              </div>
            </div>

            {/* Quick Live Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-1 bg-gradient-to-b from-indigo-500/30 via-white/5 to-transparent">
                <div className="glass-panel rounded-[22px] p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-6 border-b border-white/10">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                        Live Brand Pipeline
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1">YogaBar x Origin Agency</h3>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
                      Active
                    </span>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-4">
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Campaign Focus</span>
                        <span className="text-zinc-200 font-medium">Clean Nutrition &amp; Bars</span>
                      </div>
                      <p className="text-xs text-zinc-300 mt-2">
                        Currently structuring creator slots with high-reach wellness leaders like{" "}
                        <strong className="text-indigo-300">Gayatri Das (185K+)</strong>.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-4">
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Deliverables</span>
                        <span className="text-zinc-200 font-medium">Shorts / Reels + Vlog Ads</span>
                      </div>
                      <p className="text-xs text-zinc-300 mt-2">
                        Turnkey campaign execution: brief alignment, talent booking, review &amp; metrics.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-indigo-400" />
                      Legally Compliant Briefs
                    </span>
                    <span className="text-zinc-300 font-medium">Dishant Singh &amp; Bhardwaj</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creator Roster Section */}
        <section id="roster" className="py-16 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1 text-xs font-medium text-indigo-300 mb-3">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Roster Accepted Creators (&gt;2,000+ Subs)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Verified Representation Roster
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl">
                Every creator listed below has directly connected with Origin Agency, agreed to paid brand campaigns,
                and passed our minimum 2,000+ subscriber &amp; high-engagement benchmark.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search creator or niche..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none transition"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1 pl-1 pr-2">
              <Filter className="h-3 w-3" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "border border-white/5 bg-white/[0.02] text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Creator Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCreators.map((creator) => (
              <div
                key={creator.id}
                className="group relative glass-panel rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 mb-2">
                      {creator.category}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-200 transition">
                      {creator.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-mono mt-0.5">{creator.handle}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-400">
                      {creator.subscriberLabel}
                    </span>
                    <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider">Subscribers</p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-zinc-300 leading-relaxed line-clamp-3">
                  {creator.description}
                </p>

                {/* Key Metrics */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-y border-white/5 py-3 text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase">Avg Engagement</span>
                    <p className="font-semibold text-zinc-200 mt-0.5 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-emerald-400" />
                      {creator.engagementRate}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase">Avg Views / Video</span>
                    <p className="font-semibold text-zinc-200 mt-0.5">{creator.avgViews}</p>
                  </div>
                </div>

                {/* Collab Pitch Highlights */}
                <div className="mt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Ready Collab Formats:
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {creator.collabPitches.map((pitch, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-white/[0.04] border border-white/5 px-2 py-1 text-[11px] text-zinc-300"
                      >
                        {pitch}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <a
                    href={creator.channel_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition"
                  >
                    <span>View Channel</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <a
                    href={`mailto:dishantsingh11223@gmail.com?subject=Book%20${encodeURIComponent(
                      creator.title
                    )}%20for%20Brand%20Campaign`}
                    className="inline-flex items-center gap-1 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 px-3 py-1.5 text-xs font-semibold text-indigo-300 transition"
                  >
                    <span>Book Creator</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Brand Campaigns & Sponsoring Section */}
        <section id="campaigns" className="py-16 border-t border-white/5">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-3 py-1 text-xs font-medium text-purple-300 mb-3">
              <Building2 className="h-3.5 w-3.5" />
              <span>Brand Partnerships Desk</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Active Campaigns &amp; Sponsoring Brands
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2">
              We structure custom sponsorships, product seeding, and performance campaigns matching each brand with exact audience demographics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAND_CAMPAIGNS.map((brand, idx) => (
              <div key={idx} className="glass-panel rounded-3xl p-6 relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
                      {brand.category}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {brand.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-4">{brand.name}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{brand.type}</p>

                  <div className="mt-5 space-y-2 text-xs text-zinc-300">
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <span className="text-zinc-500">Deliverables:</span>
                      <span className="font-medium text-right">{brand.deliverables}</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <span className="text-zinc-500">Matching Creators:</span>
                      <span className="font-medium text-right text-indigo-300">{brand.matchNiche}</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-zinc-500">Indicative Budget:</span>
                      <span className="font-semibold text-white text-right">{brand.budgetPerCreator}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5">
                  <a
                    href="mailto:dishantsingh11223@gmail.com?subject=Brand%20Sponsorship%20Inquiry"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 py-2.5 text-xs font-semibold text-white transition"
                  >
                    <span>Submit Brand Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ORIGIN AI Ecosystem Section (Connecting origin.dino.icu) */}
        <section id="ecosystem" className="py-16 border-t border-white/5">
          <div className="rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/40 via-[#0B0D14] to-[#08090C] p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute right-0 top-0 -mt-10 -mr-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-4">
                <Globe2 className="h-3.5 w-3.5" />
                <span>ORIGIN AI Corporation Ecosystem</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Connected Under The ORIGIN AI Umbrella
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                Origin Agency is part of the broader <strong>ORIGIN AI</strong> technology organization
                founded by Indian creators and technologists (led by Bhardwaj Prasad Sutara &amp; Dishant Singh).
                We combine bleeding-edge AI multi-agent workflows with real-world creator media distribution.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ORIGIN_ECOSYSTEM.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-indigo-500/40 transition flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                      {item.badge}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{item.name}</h3>
                    <p className="text-xs font-medium text-zinc-400 mt-1">{item.tagline}</p>
                    <p className="text-xs text-zinc-300 mt-3 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5">
                    {item.url !== "#" ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition"
                      >
                        <span>Visit {item.name}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-zinc-500">Currently Viewing</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Brand Inquiries Contact */}
        <section id="directors" className="py-16 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Direct Contact
              </span>
              <h2 className="text-3xl font-extrabold text-white mt-2">
                Let&apos;s Build Your Next High-Impact Campaign.
              </h2>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Whether you are a creator wanting brand representation or a marketing lead looking for vetted
                Indian/global talent, get in touch directly with our team.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-indigo-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase font-semibold">Direct Partnerships Phone</p>
                    <a
                      href="tel:+918588883189"
                      className="font-medium text-white hover:text-indigo-300 transition text-base"
                    >
                      +91 8588883189
                    </a>
                    <p className="text-[11px] text-zinc-400">Calls &amp; WhatsApp: Dishant Singh</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-indigo-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase font-semibold">Official Email Desks</p>
                    <a
                      href="mailto:dishantsingh11223@gmail.com"
                      className="block font-medium text-white hover:text-indigo-300 transition"
                    >
                      dishantsingh11223@gmail.com
                    </a>
                    <a
                      href="mailto:bhardwaj.14.mit@gmail.com"
                      className="block font-medium text-zinc-400 hover:text-indigo-300 transition text-xs mt-0.5"
                    >
                      bhardwaj.14.mit@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Leadership Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-panel rounded-3xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  Creator Outreach &amp; Brand Inquiries
                </span>
                <h3 className="text-xl font-bold text-white mt-2">Dishant Singh</h3>
                <p className="text-xs text-zinc-400">Founder &amp; Creator Partnerships</p>

                <p className="mt-4 text-xs text-zinc-300 leading-relaxed">
                  Leads all creator talent discovery, brand calls, terms negotiation, brief coordination, and campaign delivery.
                </p>

                <div className="mt-6 pt-4 border-t border-white/5 text-xs text-zinc-400">
                  <span className="block font-mono text-zinc-300">+91 8588883189</span>
                  <span className="block text-[11px] text-zinc-500 mt-0.5">dishantsingh11223@gmail.com</span>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                  Technology &amp; Platform Architecture
                </span>
                <h3 className="text-xl font-bold text-white mt-2">Bhardwaj Prasad Sutara</h3>
                <p className="text-xs text-zinc-400">Founder &amp; Chief Executive Officer, ORIGIN AI</p>

                <p className="mt-4 text-xs text-zinc-300 leading-relaxed">
                  Architect of the ORIGIN AI multi-agent platform, automated creator matching engine, and ecosystem infrastructure.
                </p>

                <div className="mt-6 pt-4 border-t border-white/5 text-xs text-zinc-400">
                  <span className="block font-mono text-zinc-300">origin.dino.icu</span>
                  <span className="block text-[11px] text-zinc-500 mt-0.5">bhardwaj.14.mit@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#060709] py-12 text-xs text-zinc-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            </div>
            <span className="font-bold text-zinc-300">ORIGIN AGENCY</span>
            <span>&bull;</span>
            <span>Division of ORIGIN AI Corporation</span>
          </div>

          <div className="flex items-center gap-6 text-zinc-400">
            <a href="https://origin.dino.icu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              ORIGIN AI
            </a>
            <a href="https://www.instagram.com/origin.agi/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              Instagram
            </a>
            <a href="https://www.linkedin.com/company/origin-ind/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              LinkedIn
            </a>
            <a href="https://www.youtube.com/@origin-agi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              YouTube
            </a>
          </div>

          <p className="text-zinc-600">&copy; 2026 Origin Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
