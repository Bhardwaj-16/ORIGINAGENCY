"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  Phone,
  Plus,
  Download,
  Trash2,
  LogOut,
  Users,
  BarChart3,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { VERIFIED_CREATORS, Creator } from "@/data/creators";
import { BRAND_OUTREACH_RECORDS, REPLIED_INTERESTED_CONTACTS, TOTAL_SAVED_BRANDS } from "@/data/brandOutreach";

const STORAGE_KEY = "origin_agency_custom_creators";

function formatCompact(n: number): string {
  if (n <= 0) return "—";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2).replace(/\.00$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [customCreators, setCustomCreators] = useState<Creator[]>([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [brandFilter, setBrandFilter] = useState<"All" | "Replied" | "Sent" | "Skipped">("All");
  const [brandSearch, setBrandSearch] = useState("");
  const [creatorSearch, setCreatorSearch] = useState("");
  const [repliedSearch, setRepliedSearch] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [handle, setHandle] = useState("");
  const [channelUrl, setChannelUrl] = useState("");
  const [instagramHandle, setInstagramHandle] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [category, setCategory] = useState("Tech & Gadgets");
  const [youtubeSubs, setYoutubeSubs] = useState("");
  const [instagramFollowers, setInstagramFollowers] = useState("");
  const [topPlatform, setTopPlatform] = useState<"YouTube" | "Instagram">("YouTube");
  const [badge, setBadge] = useState("Verified Creator");
  const [avgViews, setAvgViews] = useState("10K - 50K");
  const [description, setDescription] = useState("");
  const [collabPitches, setCollabPitches] = useState(
    "Dedicated Integrations, Instagram Reels, Product Reviews"
  );

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => {
        setAuthenticated(r.ok);
        setChecking(false);
      })
      .catch(() => setChecking(false));

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCustomCreators(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const allCreators = [...VERIFIED_CREATORS, ...customCreators].sort(
    (a, b) => b.total_reach - a.total_reach
  );

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      if (res.ok) {
        setAuthenticated(true);
        setPassword("");
      } else {
        const data = await res.json();
        setLoginError(data.error || "Invalid phone number or password.");
      }
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  function handleAddCreator(e: React.FormEvent) {
    e.preventDefault();
    const yt = Math.max(0, parseInt(youtubeSubs || "0", 10) || 0);
    const ig = Math.max(0, parseInt(instagramFollowers || "0", 10) || 0);
    const total = yt + ig;

    const newCreator: Creator = {
      id: Date.now(),
      title: title.trim(),
      handle: handle.trim(),
      channel_url: channelUrl.trim(),
      instagram_handle: instagramHandle.trim(),
      instagram_url: instagramUrl.trim(),
      category: category.trim(),
      youtube_subs: yt,
      youtube_label: formatCompact(yt),
      instagram_followers: ig,
      instagram_label: formatCompact(ig),
      total_reach: total,
      total_reach_label: `${formatCompact(total)}+`,
      top_platform: topPlatform,
      status: "Accepted",
      badge: badge.trim() || "Verified Creator",
      description:
        description.trim() ||
        `${title.trim()} — Verified ${category} creator on Origin Agency.`,
      collabPitches: collabPitches
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      avgViews: avgViews.trim() || "5K - 25K",
    };

    const updated = [...customCreators, newCreator];
    setCustomCreators(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setTitle("");
    setHandle("");
    setChannelUrl("");
    setInstagramHandle("");
    setInstagramUrl("");
    setYoutubeSubs("");
    setInstagramFollowers("");
    setDescription("");
    setStatusMsg(`Added ${newCreator.title} (${newCreator.total_reach_label} reach). Live on site & graphs.`);
    setTimeout(() => setStatusMsg(""), 4000);
  }

  function handleDeleteCustom(id: number) {
    const updated = customCreators.filter((c) => c.id !== id);
    setCustomCreators(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function handleExportJson() {
    const payload = {
      exported_at: new Date().toISOString(),
      total_creators: allCreators.length,
      creators: allCreators,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "origin-agency-creators.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportAllBrandsJson() {
    const payload = {
      exported_at: new Date().toISOString(),
      total_saved_brands: TOTAL_SAVED_BRANDS,
      total_replied_and_interested: REPLIED_INTERESTED_CONTACTS.length,
      total_outreach_records: BRAND_OUTREACH_RECORDS.length,
      replied_and_interested: REPLIED_INTERESTED_CONTACTS,
      brand_outreach_records: BRAND_OUTREACH_RECORDS,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "origin-agency-brands-data.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  const mailedCount = BRAND_OUTREACH_RECORDS.filter((b) => b.outreach_status === "Sent").length;
  const repliedCount = BRAND_OUTREACH_RECORDS.filter((b) => b.reply_status !== "No Reply Yet").length;
  const skippedCount = BRAND_OUTREACH_RECORDS.filter((b) => b.outreach_status !== "Sent").length;

  const filteredCreators = allCreators.filter((c) => {
    const q = creatorSearch.toLowerCase();
    return (
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.handle.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  });

  const filteredReplied = REPLIED_INTERESTED_CONTACTS.filter((c) => {
    const q = repliedSearch.toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.handle_or_category.toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    );
  });

  const filteredBrands = BRAND_OUTREACH_RECORDS.filter((b) => {
    const matchesTab =
      brandFilter === "All" ||
      (brandFilter === "Replied" && b.reply_status !== "No Reply Yet") ||
      (brandFilter === "Sent" && b.outreach_status === "Sent") ||
      (brandFilter === "Skipped" && b.outreach_status !== "Sent");
    const q = brandSearch.toLowerCase();
    const matchesSearch =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.reply_status.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  if (checking) {
    return (
      <div className="min-h-screen bg-[#131921] text-white flex items-center justify-center font-mono text-sm">
        Verifying access...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#131921] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white border-2 border-[#232F3E] p-8 shadow-2xl">
          <div className="flex items-center gap-2 text-[#C2410C] font-mono text-xs uppercase tracking-widest mb-2">
            <Lock className="h-4 w-4" />
            Origin Agency Admin
          </div>
          <h1 className="text-2xl font-bold text-[#131921] mb-1">
            Restricted Access
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Enter your authorized admin phone number and password.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit phone number"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 text-sm text-[#131921] focus:outline-none focus:border-[#C2410C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3 py-2.5 border border-slate-300 text-sm text-[#131921] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            {loginError && (
              <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold py-2.5 text-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Unlock Admin Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#131921]">
      <header className="bg-[#131921] text-white border-b border-[#232F3E] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View Live Site
          </Link>
          <span className="text-slate-600">|</span>
          <h1 className="text-lg font-bold tracking-tight">
            Origin Agency — Creator Admin
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 bg-[#232F3E] hover:bg-slate-700 text-white text-xs px-3 py-2 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {statusMsg && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 text-sm font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {statusMsg}
          </div>
        )}

        <section className="bg-white border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Plus className="h-4 w-4 text-[#C2410C]" />
            <h2 className="text-base font-bold uppercase tracking-wide">
              Add New Creator (Auto-Updates Graphs & Roster)
            </h2>
          </div>

          <form onSubmit={handleAddCreator} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Creator Name *"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              required
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="YouTube Handle (e.g. @handle) *"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={channelUrl}
              onChange={(e) => setChannelUrl(e.target.value)}
              placeholder="YouTube Channel URL"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={instagramHandle}
              onChange={(e) => setInstagramHandle(e.target.value)}
              placeholder="Instagram Handle (e.g. @insta)"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              placeholder="Instagram Profile URL"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option>Tech & Gadgets</option>
              <option>Entertainment & Podcast</option>
              <option>Travel & Lifestyle</option>
              <option>Lifestyle & Wellness</option>
              <option>Skin Care & Beauty</option>
              <option>Fitness & Nutrition</option>
              <option>Finance & Web Tools</option>
              <option>Gaming</option>
              <option>Fashion</option>
              <option>Food & Cooking</option>
            </select>
            <input
              type="number"
              min="0"
              value={youtubeSubs}
              onChange={(e) => setYoutubeSubs(e.target.value)}
              placeholder="YouTube Subscribers (number)"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              min="0"
              value={instagramFollowers}
              onChange={(e) => setInstagramFollowers(e.target.value)}
              placeholder="Instagram Followers (number)"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={topPlatform}
              onChange={(e) => setTopPlatform(e.target.value as "YouTube" | "Instagram")}
              className="border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="YouTube">Top Platform: YouTube</option>
              <option value="Instagram">Top Platform: Instagram</option>
            </select>
            <input
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="Badge (e.g. #1 Tech Reach)"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={avgViews}
              onChange={(e) => setAvgViews(e.target.value)}
              placeholder="Avg Views (e.g. 15K - 60K)"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              value={collabPitches}
              onChange={(e) => setCollabPitches(e.target.value)}
              placeholder="Collab Pitches (comma separated)"
              className="border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Creator bio / audience description"
              rows={2}
              className="md:col-span-3 border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="md:col-span-3">
              <button
                type="submit"
                className="bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm px-6 py-2.5 cursor-pointer"
              >
                Add Creator to Roster
              </button>
            </div>
          </form>
        </section>

        <section className="bg-white border border-slate-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#C2410C]" />
              <h2 className="text-base font-bold uppercase tracking-wide">
                All Roster Creators ({allCreators.length})
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> Sorted by Total Reach
              </span>
              <input
                value={creatorSearch}
                onChange={(e) => setCreatorSearch(e.target.value)}
                placeholder="Search creator, handle, category..."
                className="border border-slate-300 px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2 pr-4">Creator</th>
                  <th className="py-2 pr-4">Category</th>
                  <th className="py-2 pr-4">YouTube</th>
                  <th className="py-2 pr-4">Instagram</th>
                  <th className="py-2 pr-4">Total Reach</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCreators.map((c) => {
                  const isCustom = customCreators.some((x) => x.id === c.id);
                  return (
                    <tr key={c.id} className="border-b border-slate-100">
                      <td className="py-2.5 pr-4 font-semibold">
                        {c.title}{" "}
                        <span className="text-xs font-normal text-slate-500">
                          {c.handle}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 text-slate-600">{c.category}</td>
                      <td className="py-2.5 pr-4 font-mono">{c.youtube_label}</td>
                      <td className="py-2.5 pr-4 font-mono">{c.instagram_label}</td>
                      <td className="py-2.5 pr-4 font-mono font-bold text-[#C2410C]">
                        {c.total_reach_label}
                      </td>
                      <td className="py-2.5">
                        {isCustom ? (
                          <button
                            onClick={() => handleDeleteCustom(c.id)}
                            className="inline-flex items-center gap-1 text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Remove
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">Built-in</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 bg-[#FFD814] hover:bg-[#F7CA00] text-[#131921] font-semibold text-xs px-4 py-2 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download All Creators JSON ({allCreators.length})
            </button>
          </div>
        </section>

        <section className="bg-white border border-slate-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-bold uppercase tracking-wide text-[#C2410C]">
                Already Said Interested / Yes — Do Not Re-Mail ({REPLIED_INTERESTED_CONTACTS.length})
              </h2>
              <p className="text-xs text-slate-500">
                Teammates should check this list before sending outreach so we never double-email creators or brands who already replied.
              </p>
            </div>
            <input
              value={repliedSearch}
              onChange={(e) => setRepliedSearch(e.target.value)}
              placeholder="Search name, email, status..."
              className="border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 uppercase text-slate-500">
                  <th className="py-2 pr-3">Type</th>
                  <th className="py-2 pr-3">Name</th>
                  <th className="py-2 pr-3">Email</th>
                  <th className="py-2 pr-3">Handle / Category</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Note</th>
                </tr>
              </thead>
              <tbody>
                {filteredReplied.map((c) => (
                  <tr key={c.email} className="border-b border-slate-100">
                    <td className="py-2 pr-3 font-semibold">{c.type}</td>
                    <td className="py-2 pr-3 font-semibold">{c.name}</td>
                    <td className="py-2 pr-3 font-mono text-slate-700">{c.email}</td>
                    <td className="py-2 pr-3 text-slate-600">{c.handle_or_category}</td>
                    <td className="py-2 pr-3 font-semibold text-emerald-700">{c.status}</td>
                    <td className="py-2 text-slate-600">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleExportAllBrandsJson}
              className="inline-flex items-center gap-2 bg-[#131921] hover:bg-[#232F3E] text-white font-semibold text-xs px-4 py-2 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download Brands & Replies JSON ({BRAND_OUTREACH_RECORDS.length})
            </button>
          </div>
        </section>

        <section className="bg-white border border-slate-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-bold uppercase tracking-wide">
                Brand Outreach & Replies Reference ({BRAND_OUTREACH_RECORDS.length})
              </h2>
              <p className="text-xs text-slate-500">
                Saved Brands: {TOTAL_SAVED_BRANDS} | Mailed: {mailedCount} | Replied / Interested: {repliedCount} | Skipped (Invalid MX): {skippedCount}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(["All", "Replied", "Sent", "Skipped"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setBrandFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    brandFilter === tab
                      ? "bg-[#131921] text-white border-[#131921]"
                      : "bg-white text-slate-700 border-slate-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
              <input
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="Search brand, email, status..."
                className="border border-slate-300 px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="sticky top-0 bg-slate-50">
                <tr className="border-b border-slate-200 uppercase text-slate-500">
                  <th className="py-2 pr-3">Brand</th>
                  <th className="py-2 pr-3">Email</th>
                  <th className="py-2 pr-3">Outreach</th>
                  <th className="py-2 pr-3">Reply Status</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody>
                {filteredBrands.map((b) => (
                  <tr key={b.email} className="border-b border-slate-100">
                    <td className="py-2 pr-3 font-semibold">{b.name}</td>
                    <td className="py-2 pr-3 font-mono text-slate-600">{b.email}</td>
                    <td className="py-2 pr-3">
                      <span
                        className={`px-2 py-0.5 font-semibold ${
                          b.outreach_status === "Sent"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {b.outreach_status}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-medium">
                      {b.reply_status !== "No Reply Yet" ? (
                        <span className="text-[#C2410C] font-semibold">{b.reply_status}</span>
                      ) : (
                        <span className="text-slate-400">No Reply Yet</span>
                      )}
                    </td>
                    <td className="py-2 text-slate-600">{b.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleExportAllBrandsJson}
              className="inline-flex items-center gap-2 bg-[#131921] hover:bg-[#232F3E] text-white font-semibold text-xs px-4 py-2 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download Brands & Replies JSON ({BRAND_OUTREACH_RECORDS.length})
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
